#!/usr/bin/env node
// Functional checks for the facts-only site.
// Usage: node tools/observe/interactions.mjs http://localhost:4321
import { spawn } from "node:child_process";
import { mkdtemp, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";

const base = process.argv[2] ?? "http://localhost:4321";
const chromePath = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const port = 9336;
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const profile = await mkdtemp(path.join(os.tmpdir(), "hillsview-ix-"));
const chrome = spawn(
  chromePath,
  [
    "--headless=new",
    `--remote-debugging-port=${port}`,
    `--user-data-dir=${profile}`,
    "--no-first-run",
    "--hide-scrollbars",
    "about:blank",
  ],
  { stdio: "ignore" },
);

let failures = 0;
const check = (name, ok, detail = "") => {
  console.log(`${ok ? "PASS" : "FAIL"} ${name}${detail ? ` (${detail})` : ""}`);
  if (!ok) failures += 1;
};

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
  await new Promise((resolve) => socket.addEventListener("open", resolve, { once: true }));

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
      events.get(message.method)(message.params);
      events.delete(message.method);
    }
  });
  const send = (method, params = {}) =>
    new Promise((resolve, reject) => {
      const callId = (id += 1);
      pending.set(callId, { resolve, reject });
      socket.send(JSON.stringify({ id: callId, method, params }));
    });
  const once = (method) => new Promise((resolve) => events.set(method, resolve));
  const evaluate = async (expression) => {
    const response = await send("Runtime.evaluate", {
      expression,
      returnByValue: true,
      awaitPromise: true,
    });
    if (response.exceptionDetails) {
      throw new Error(
        response.exceptionDetails.exception?.description ??
          response.exceptionDetails.text ??
          "evaluate failed",
      );
    }
    return response.result.value;
  };

  const goto = async (url, width = 390) => {
    await send("Emulation.setDeviceMetricsOverride", {
      width,
      height: 844,
      deviceScaleFactor: 1,
      mobile: width < 600,
    });
    const loaded = once("Page.loadEventFired");
    await send("Page.navigate", { url: base + url });
    await loaded;
    await sleep(400);
  };

  await send("Page.enable");
  await send("Runtime.enable");

  await goto("/");
  let result = await evaluate(`(() => {
    const trigger = document.querySelector('[data-open-nav]');
    trigger.click();
    const dialog = document.querySelector('#site-nav');
    const opened = dialog.open;
    dialog.querySelector('[data-close]').click();
    return { opened, closed: !dialog.open };
  })()`);
  check("home: mobile nav opens and closes", result.opened && result.closed, JSON.stringify(result));

  result = await evaluate(`(() => {
    const links = [...document.querySelectorAll('a[href*="instagram.com"], a[href*="facebook.com"]')];
    const instagram = links.find((a) => a.href.includes('instagram.com'));
    const facebook = links.find((a) => a.href.includes('facebook.com'));
    return {
      instagram: instagram ? instagram.href : null,
      facebook: facebook ? facebook.href : null,
      rel: instagram ? instagram.rel : null,
      forms: document.querySelectorAll('form').length,
    };
  })()`);
  check(
    "home: Instagram and Facebook enquiry links, no forms",
    result.instagram === "https://www.instagram.com/hillsviewapartment/" &&
      result.facebook === "https://www.facebook.com/hillsviewapartment/" &&
      result.rel.includes("noopener") &&
      result.forms === 0,
    JSON.stringify(result),
  );

  await goto("/rooms/");
  result = await evaluate(`(() => ({
    forms: document.querySelectorAll('form').length,
    inputs: document.querySelectorAll('input, select, textarea').length,
    instagram: !!document.querySelector('a[href*="instagram.com"]'),
  }))()`);
  check("rooms: enquiry-only page", result.forms === 0 && result.inputs === 0 && result.instagram, JSON.stringify(result));

  await goto("/book/overnight/");
  result = await evaluate(`(() => ({
    forms: document.querySelectorAll('form').length,
    instagram: !!document.querySelector('a[href*="instagram.com"]'),
    facebook: !!document.querySelector('a[href*="facebook.com"]'),
  }))()`);
  check("booking: enquiry page without a form", result.forms === 0 && result.instagram && result.facebook, JSON.stringify(result));
} catch (error) {
  failures += 1;
  console.log(`FAIL exception (${error && error.message ? error.message : String(error)})`);
} finally {
  chrome.kill();
  await sleep(400);
  await rm(profile, { recursive: true, force: true }).catch(() => undefined);
  console.log(failures === 0 ? "all interaction checks passed" : `${failures} interaction check(s) failed`);
  process.exit(failures === 0 ? 0 : 1);
}
