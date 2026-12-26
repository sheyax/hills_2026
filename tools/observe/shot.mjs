import { spawn } from "node:child_process";
import { mkdtemp, rm, writeFile, mkdir } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
const [url, w = "1440", h = "900", out = "docs/site-captures/_viewport.png", scrollY = "0"] = process.argv.slice(2);
const chromePath = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const port = 9338;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const profile = await mkdtemp(path.join(os.tmpdir(), "hv-shot-"));
const chrome = spawn(chromePath, ["--headless=new", `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, "--hide-scrollbars", "about:blank"], { stdio: "ignore" });
try {
  for (let i = 0; i < 60; i++) { try { if ((await fetch(`http://127.0.0.1:${port}/json/version`)).ok) break; } catch {} await sleep(250); }
  const t = await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: "PUT" }).then((r) => r.json());
  const ws = new WebSocket(t.webSocketDebuggerUrl);
  await new Promise((res) => ws.addEventListener("open", res, { once: true }));
  let id = 0; const pending = new Map(); const events = new Map();
  ws.addEventListener("message", (e) => { const m = JSON.parse(e.data); if (m.id && pending.has(m.id)) { const p = pending.get(m.id); pending.delete(m.id); m.error ? p.reject(new Error(m.error.message)) : p.resolve(m.result); } else if (m.method && events.has(m.method)) { events.get(m.method)(m.params); events.delete(m.method); } });
  const send = (method, params = {}) => new Promise((resolve, reject) => { const i = (id += 1); pending.set(i, { resolve, reject }); ws.send(JSON.stringify({ id: i, method, params })); });
  const once = (m) => new Promise((r) => events.set(m, r));
  await send("Page.enable");
  await send("Emulation.setDeviceMetricsOverride", { width: Number(w), height: Number(h), deviceScaleFactor: 1, mobile: Number(w) < 600 });
  const loaded = once("Page.loadEventFired");
  await send("Page.navigate", { url });
  await loaded; await sleep(800);
  if (Number(scrollY) > 0) { await send("Runtime.evaluate", { expression: `window.scrollTo(0, ${Number(scrollY)})` }); await sleep(400); }
  const shot = await send("Page.captureScreenshot", { format: "png" });
  await mkdir(path.dirname(out), { recursive: true });
  await writeFile(out, Buffer.from(shot.data, "base64"));
  console.log("saved", out);
} finally { chrome.kill(); await sleep(300); await rm(profile, { recursive: true, force: true }).catch(() => {}); process.exit(0); }
