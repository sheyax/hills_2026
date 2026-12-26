#!/usr/bin/env node
// Functional checks for dialogs, filters and the booking demo over CDP.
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
  const once = (method) =>
    new Promise((resolve) => events.set(method, resolve));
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
    await sleep(500);
  };

  await send("Page.enable");
  await send("Runtime.enable");

  await goto("/");
  let result = await evaluate(`(() => {
    document.querySelector('[data-open-book]').click();
    const dialog = document.querySelector('#book-dialog');
    const opened = dialog.open;
    dialog.querySelector('[data-close]').click();
    return { opened, closed: !dialog.open };
  })()`);
  check("home: book dialog opens and closes", result.opened && result.closed, JSON.stringify(result));

  result = await evaluate(`(() => {
    document.querySelector('[data-open-nav]').click();
    const dialog = document.querySelector('#site-nav');
    const opened = dialog.open;
    dialog.querySelector('[data-close]').click();
    return { opened, closed: !dialog.open };
  })()`);
  check("home: nav dialog opens and closes", result.opened && result.closed, JSON.stringify(result));

  await goto("/");
  result = await evaluate(`(() => {
    document.querySelector('[data-type-filter="Overwater"]').click();
    const items = [...document.querySelectorAll('[data-room-grid] li[data-type]')];
    const visible = items.filter((item) => !item.hidden).length;
    const count = document.querySelector('[data-room-count]').textContent.trim();
    document.querySelector('[data-type-filter="all"]').click();
    const allVisible = items.filter((item) => !item.hidden).length;
    return { visible, count, allVisible, total: items.length };
  })()`);
  check(
    "rooms: type filter shows 3 overwater rooms and resets",
    result.visible === 3 && result.count === "3" && result.allVisible === result.total,
    JSON.stringify(result),
  );

  await goto("/book/overnight/");
  result = await evaluate(`(async () => {
    const form = document.querySelector('[data-booking-form]');
    form.requestSubmit();
    await new Promise((resolve) => setTimeout(resolve, 50));
    const status = document.querySelector('[data-form-status]');
    const statusShown = !status.hidden;
    const invalid = form.querySelectorAll('[aria-invalid="true"]').length;
    const today = new Date();
    const start = new Date(today.getTime() + 86400000).toISOString().slice(0, 10);
    const end = new Date(today.getTime() + 3 * 86400000).toISOString().slice(0, 10);
    const set = (name, value) => { form.elements[name].value = value; };
    set('checkIn', start); set('checkOut', end);
    set('name', 'Test Guest'); set('email', 'test@example.com'); set('phone', '+2348000000000');
    form.requestSubmit();
    await new Promise((resolve) => setTimeout(resolve, 80));
    const confirmation = document.querySelector('[data-booking-confirmation]');
    const reference = document.querySelector('[data-confirmation-reference]').textContent;
    return { statusShown, invalid, confirmed: !confirmation.hidden, reference };
  })()`);
  check(
    "booking: validation then overnight confirmation",
    result.statusShown && result.invalid > 0 && result.confirmed && /^HV-O-/.test(result.reference),
    JSON.stringify(result),
  );

  await goto("/book/overnight/?room=overwater-studio");
  result = await evaluate(`(() => {
    const select = document.querySelector('#roomSlug');
    return { value: select ? select.value : null };
  })()`);
  check("booking: room deep link preselects the room", result.value === "overwater-studio", JSON.stringify(result));

  await goto("/book/day-pass/");
  result = await evaluate(`(async () => {
    const form = document.querySelector('[data-booking-form]');
    const tomorrow = new Date(Date.now() + 86400000).toISOString().slice(0, 10);
    form.elements['visitDate'].value = tomorrow;
    form.elements['name'].value = 'Day Guest';
    form.elements['email'].value = 'day@example.com';
    form.elements['phone'].value = '+2348000000001';
    form.requestSubmit();
    await new Promise((resolve) => setTimeout(resolve, 80));
    const confirmation = document.querySelector('[data-booking-confirmation]');
    return { confirmed: !confirmation.hidden, reference: document.querySelector('[data-confirmation-reference]').textContent };
  })()`);
  check("booking: day pass confirmation", result.confirmed && /^HV-D-/.test(result.reference), JSON.stringify(result));

  await goto("/gallery/");
  result = await evaluate(`(async () => {
    document.querySelector('[data-gallery-open]').click();
    const dialog = document.querySelector('#gallery-dialog');
    const opened = dialog.open;
    const counter = document.querySelector('[data-gallery-count]').textContent;
    document.querySelector('[data-gallery-next]').click();
    const counter2 = document.querySelector('[data-gallery-count]').textContent;
    dialog.close();
    return { opened, counter, counter2 };
  })()`);
  check(
    "gallery: lightbox opens and pages forward",
    result.opened && result.counter === "1 / 12" && result.counter2 === "2 / 12",
    JSON.stringify(result),
  );

  await goto("/", 1440);
  result = await evaluate(`(() => {
    const dialog = document.querySelector('#book-dialog');
    dialog.showModal();
    const button = dialog.querySelector('[data-close]');
    const firstFocus = document.activeElement === button || dialog.contains(document.activeElement);
    dialog.close();
    return { firstFocus };
  })()`);
  check("dialog: focus moves inside the modal", result.firstFocus, JSON.stringify(result));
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
