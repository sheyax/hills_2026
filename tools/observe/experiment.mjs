import { spawn } from "node:child_process";
import { mkdtemp, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
const [url, widthArg] = process.argv.slice(2);
const width = Number(widthArg ?? 390);
const chromePath = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const port = 9335;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const profile = await mkdtemp(path.join(os.tmpdir(), "hv-exp-"));
const chrome = spawn(chromePath, ["--headless=new", `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, "--hide-scrollbars", "about:blank"], { stdio: "ignore" });
try {
  for (let i = 0; i < 60; i++) { try { if ((await fetch(`http://127.0.0.1:${port}/json/version`)).ok) break; } catch {} await sleep(250); }
  const t = await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: "PUT" }).then((r) => r.json());
  const ws = new WebSocket(t.webSocketDebuggerUrl);
  await new Promise((res) => ws.addEventListener("open", res, { once: true }));
  let id = 0; const pending = new Map(); const events = new Map();
  ws.addEventListener("message", (e) => { const m = JSON.parse(e.data); if (m.id && pending.has(m.id)) { const p = pending.get(m.id); pending.delete(m.id); m.error ? p.reject(new Error(m.error.message)) : p.resolve(m.result); } else if (m.method && events.has(m.method)) { events.get(m.method)(); events.delete(m.method); } });
  const send = (method, params = {}) => new Promise((resolve, reject) => { const i = (id += 1); pending.set(i, { resolve, reject }); ws.send(JSON.stringify({ id: i, method, params })); });
  const once = (m) => new Promise((r) => events.set(m, r));
  await send("Page.enable");
  await send("Emulation.setDeviceMetricsOverride", { width, height: 844, deviceScaleFactor: 1, mobile: true });
  const loaded = once("Page.loadEventFired");
  await send("Page.navigate", { url });
  await loaded; await sleep(700);
  const evalExpr = async (expr) => (await send("Runtime.evaluate", { expression: expr, returnByValue: true })).result.value;
  console.log("base", await evalExpr("document.documentElement.scrollWidth"));
  console.log("social overflow hidden", await evalExpr("const s=document.querySelector('.social-strip'); s.style.overflowX='hidden'; document.documentElement.scrollWidth"));
  console.log("social snap none", await evalExpr("const s=document.querySelector('.social-strip'); s.style.scrollSnapType='none'; document.documentElement.scrollWidth"));
  console.log("social padding 0", await evalExpr("const s=document.querySelector('.social-strip'); s.style.paddingInline='0'; document.documentElement.scrollWidth"));
  console.log("social contain paint", await evalExpr("const s=document.querySelector('.social-strip'); s.style.contain='paint'; document.documentElement.scrollWidth"));
  console.log("social position relative", await evalExpr("const s=document.querySelector('.social-strip'); s.style.position='relative'; s.style.overflow='hidden'; document.documentElement.scrollWidth"));
  console.log("social display block + overflow hidden", await evalExpr("const s=document.querySelector('.social-strip'); s.style.display='block'; s.style.whiteSpace='nowrap'; document.documentElement.scrollWidth"));
  console.log("section overflow clip", await evalExpr("document.querySelector('.section--dark').style.overflowX='clip'; document.documentElement.scrollWidth"));
} finally { chrome.kill(); await sleep(300); await rm(profile, { recursive: true, force: true }).catch(() => {}); process.exit(0); }
