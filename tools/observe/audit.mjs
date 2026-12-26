#!/usr/bin/env node
// Read-only responsive audit of the built site over CDP.
// Usage: node tools/observe/audit.mjs http://127.0.0.1:4321
import { spawn } from "node:child_process";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";

const base = process.argv[2] ?? "http://127.0.0.1:4321";
const outDir = path.resolve("docs/site-captures");
const chromePath = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const port = 9333;
const pages = [
  "/",
  "/rooms/",
  "/rooms/beachfront-room/",
  "/day-pass/",
  "/book/overnight/",
  "/book/day-pass/",
  "/experiences/",
  "/menu/",
  "/events/",
  "/offers/",
  "/gallery/",
  "/blog/",
  "/blog/packing-for-a-lagoon-weekend/",
  "/about/",
  "/about/house-rules/",
  "/contact/",
  "/privacy/",
];
const viewports = [
  { width: 390, height: 844, label: "390" },
  { width: 768, height: 1024, label: "768" },
  { width: 1440, height: 900, label: "1440" },
];

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const waitForChrome = async () => {
  for (let attempt = 0; attempt < 60; attempt += 1) {
    try {
      const response = await fetch(`http://127.0.0.1:${port}/json/version`);
      if (response.ok) return;
    } catch {
      // not ready yet
    }
    await sleep(250);
  }
  throw new Error("Chrome did not start");
};

const profile = await mkdtemp(path.join(os.tmpdir(), "hillsview-audit-"));
const chrome = spawn(
  chromePath,
  [
    "--headless=new",
    `--remote-debugging-port=${port}`,
    `--user-data-dir=${profile}`,
    "--no-first-run",
    "--no-default-browser-check",
    "--hide-scrollbars",
    "--disable-extensions",
    "about:blank",
  ],
  { stdio: "ignore" },
);

class Cdp {
  constructor(socket) {
    this.socket = socket;
    this.id = 0;
    this.pending = new Map();
    this.listeners = new Map();
    socket.addEventListener("message", (event) => {
      const message = JSON.parse(event.data);
      if (message.id && this.pending.has(message.id)) {
        const { resolve, reject } = this.pending.get(message.id);
        this.pending.delete(message.id);
        if (message.error) reject(new Error(message.error.message));
        else resolve(message.result);
      } else if (message.method) {
        const handlers = this.listeners.get(message.method) ?? [];
        handlers.forEach((handler) => handler(message.params));
      }
    });
  }

  send(method, params = {}) {
    const id = (this.id += 1);
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.socket.send(JSON.stringify({ id, method, params }));
    });
  }

  once(method) {
    return new Promise((resolve) => {
      const handler = (params) => {
        const handlers = this.listeners.get(method) ?? [];
        this.listeners.set(
          method,
          handlers.filter((item) => item !== handler),
        );
        resolve(params);
      };
      this.listeners.set(method, [...(this.listeners.get(method) ?? []), handler]);
    });
  }
}

const connect = async () => {
  const created = await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, {
    method: "PUT",
  }).then((response) => response.json());
  const socket = new WebSocket(created.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    socket.addEventListener("open", resolve, { once: true });
    socket.addEventListener("error", reject, { once: true });
  });
  return new Cdp(socket);
};

const results = [];
try {
  await waitForChrome();
  const cdp = await connect();
  await cdp.send("Page.enable");
  await cdp.send("Runtime.enable");

  for (const page of pages) {
    for (const viewport of viewports) {
      await cdp.send("Emulation.setDeviceMetricsOverride", {
        width: viewport.width,
        height: viewport.height,
        deviceScaleFactor: 1,
        mobile: viewport.width < 600,
      });
      const loaded = cdp.once("Page.loadEventFired");
      await cdp.send("Page.navigate", { url: base + page });
      await loaded;
      await sleep(400);
      await cdp.send("Runtime.evaluate", {
        expression:
          "document.querySelectorAll('img[loading=lazy]').forEach((img) => { img.loading = 'eager'; });",
      });
      await cdp.send("Runtime.evaluate", {
        expression: `new Promise((resolve) => {
          let y = 0;
          const step = () => {
            y += 500;
            window.scrollTo(0, y);
            if (y < document.documentElement.scrollHeight) setTimeout(step, 60);
            else setTimeout(() => { window.scrollTo(0, 0); resolve(true); }, 400);
          };
          step();
        })`,
        awaitPromise: true,
      });
      await sleep(400);
      await cdp.send("Runtime.evaluate", {
        expression:
          "(() => { const style = document.createElement('style'); style.id = 'audit-unstick'; style.textContent = 'header { position: static !important; }'; document.head.append(style); })()",
      });

      const metrics = await cdp.send("Runtime.evaluate", {
        expression:
          "({ scrollWidth: document.documentElement.scrollWidth, clientWidth: document.documentElement.clientWidth, scrollHeight: document.documentElement.scrollHeight, title: document.title })",
        returnByValue: true,
      });
      const value = metrics.result.value;
      const overflow = value.scrollWidth > value.clientWidth;

      const shot = await cdp.send("Page.captureScreenshot", {
        format: "png",
        captureBeyondViewport: true,
        clip: {
          x: 0,
          y: 0,
          width: value.clientWidth,
          height: Math.min(value.scrollHeight, 20000),
          scale: 1,
        },
      });
      const name = page === "/" ? "home" : page.replaceAll("/", "-").replace(/^-|-$/g, "");
      const dir = path.join(outDir, name);
      await mkdir(dir, { recursive: true });
      await writeFile(
        path.join(dir, `${viewport.label}.png`),
        Buffer.from(shot.data, "base64"),
      );

      results.push({
        page,
        width: viewport.width,
        scrollWidth: value.scrollWidth,
        clientWidth: value.clientWidth,
        scrollHeight: value.scrollHeight,
        overflow,
      });
      console.log(
        `${overflow ? "OVERFLOW" : "ok"} ${page} @${viewport.width} scrollWidth=${value.scrollWidth} clientWidth=${value.clientWidth}`,
      );
    }
  }
  await writeFile(
    path.join(outDir, "report.json"),
    JSON.stringify(results, null, 2),
  );
} finally {
  chrome.kill();
  await sleep(500);
  await rm(profile, { recursive: true, force: true }).catch(() => undefined);
}
