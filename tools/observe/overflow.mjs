#!/usr/bin/env node
// Print elements wider than the viewport for one page.
// Usage: node tools/observe/overflow.mjs URL WIDTH HEIGHT
import { spawn } from "node:child_process";
import { mkdtemp, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";

const [url, widthArg, heightArg] = process.argv.slice(2);
const width = Number(widthArg ?? 390);
const height = Number(heightArg ?? 844);
const chromePath = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const port = 9334;
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const profile = await mkdtemp(path.join(os.tmpdir(), "hillsview-overflow-"));
const chrome = spawn(
  chromePath,
  [
    "--headless=new",
    `--remote-debugging-port=${port}`,
    `--user-data-dir=${profile}`,
    "--no-first-run",
    "--no-default-browser-check",
    "--hide-scrollbars",
    "about:blank",
  ],
  { stdio: "ignore" },
);

try {
  for (let attempt = 0; attempt < 60; attempt += 1) {
    try {
      if ((await fetch(`http://127.0.0.1:${port}/json/version`)).ok) break;
    } catch {}
    await sleep(250);
  }
  const target = await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, {
    method: "PUT",
  }).then((response) => response.json());
  const socket = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve) =>
    socket.addEventListener("open", resolve, { once: true }),
  );
  let id = 0;
  const pending = new Map();
  const events = new Map();
  socket.addEventListener("message", (event) => {
    const message = JSON.parse(event.data);
    if (message.id && pending.has(message.id)) {
      const { resolve, reject } = pending.get(message.id);
      pending.delete(message.id);
      if (message.error) reject(new Error(message.error.message));
      else resolve(message.result);
    } else if (message.method && events.has(message.method)) {
      events.get(message.method)();
      events.delete(message.method);
    }
  });
  const send = (method, params = {}) =>
    new Promise((resolve, reject) => {
      const callId = (id += 1);
      pending.set(callId, { resolve, reject });
      socket.send(JSON.stringify({ id: callId, method, params }));
    });
  const once = (method) =>
    new Promise((resolve) => events.set(method, resolve));

  await send("Page.enable");
  await send("Emulation.setDeviceMetricsOverride", {
    width,
    height,
    deviceScaleFactor: 1,
    mobile: width < 600,
  });
  const loaded = once("Page.loadEventFired");
  await send("Page.navigate", { url });
  await loaded;
  await sleep(800);

  const result = await send("Runtime.evaluate", {
    expression: `(() => {
      const limit = document.documentElement.clientWidth;
      const offenders = [];
      for (const el of document.querySelectorAll('body *')) {
        const rect = el.getBoundingClientRect();
        if (rect.width === 0 && rect.height === 0) continue;
        if (rect.right > limit + 1 || rect.left < -1) {
          const style = getComputedStyle(el);
          if (style.position === 'fixed') continue;
          offenders.push({
            tag: el.tagName.toLowerCase(),
            cls: (el.className && el.className.toString().slice(0, 80)) || '',
            left: Math.round(rect.left),
            right: Math.round(rect.right),
            width: Math.round(rect.width),
            overflowX: style.overflowX,
          });
        }
      }
      const strips = [...document.querySelectorAll('.facility-strip, .social-strip')].map((el) => {
        const r = el.getBoundingClientRect();
        const st = getComputedStyle(el);
        return { cls: el.className, left: Math.round(r.left), width: Math.round(r.width), scrollWidth: el.scrollWidth, overflowX: st.overflowX, display: st.display };
      });
      return { limit, bodyScroll: document.body.scrollWidth, scrollWidth: document.documentElement.scrollWidth, strips, offenders: offenders.slice(0, 5) };
    })()`,
    returnByValue: true,
  });
  console.log(JSON.stringify(result.result.value, null, 2));
} finally {
  chrome.kill();
  await sleep(400);
  await rm(profile, { recursive: true, force: true }).catch(() => undefined);
  process.exit(0);
}
