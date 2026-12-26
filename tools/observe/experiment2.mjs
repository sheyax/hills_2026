import { spawn } from "node:child_process";
import { mkdtemp, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
const url = process.argv[2] ?? "http://localhost:4321/";
const chromePath = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const port = 9337;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const profile = await mkdtemp(path.join(os.tmpdir(), "hv-exp2-"));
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
  await send("Emulation.setDeviceMetricsOverride", { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
  const loaded = once("Page.loadEventFired");
  await send("Page.navigate", { url });
  await loaded; await sleep(700);
  const ev = async (expr) => { const r = await send("Runtime.evaluate", { expression: expr, returnByValue: true }); if (r.exceptionDetails) return "ERR:" + (r.exceptionDetails.exception?.description || r.exceptionDetails.text); return r.result.value; };
  const widths = async (label) => console.log(label, await ev("({doc:document.documentElement.scrollWidth, body:document.body.scrollWidth, se:document.scrollingElement.scrollWidth})"));
  await widths("base");
  console.log("clips", await ev("({html: getComputedStyle(document.documentElement).overflowX, body: getComputedStyle(document.body).overflowX})"));
  console.log("social rect", await ev("(() => { const el=document.querySelector('.social-strip'); const r=el.getBoundingClientRect(); const s=getComputedStyle(el); return {rectW:r.width, scrollW:el.scrollWidth, overflow:s.overflowX, snap:s.scrollSnapType, pad:s.paddingLeft, cols: getComputedStyle(el).gridAutoColumns}; })()"));
  console.log("items", await ev("(() => [...document.querySelectorAll('.social-tile')].map(el => Math.round(el.getBoundingClientRect().left) + ':' + Math.round(el.getBoundingClientRect().width)))()"));
  console.log("hide social", await ev("document.querySelector('.social-strip').style.display='none'; document.documentElement.scrollWidth"));
  await widths("after hide");
  console.log("show social, contain paint", await ev("const el=document.querySelector('.social-strip'); el.style.display=''; el.style.contain='paint'; document.documentElement.scrollWidth"));
  console.log("section overflow clip", await ev("document.querySelector('.social-strip').style.contain=''; document.querySelector('.section--dark').style.overflowX='clip'; document.documentElement.scrollWidth"));
  console.log("section overflow hidden", await ev("const sec=document.querySelector('.section--dark'); sec.style.overflowX='hidden'; document.documentElement.scrollWidth"));
  console.log("social max-width", await ev("document.querySelector('.section--dark').style.overflowX=''; const el=document.querySelector('.social-strip'); el.style.maxWidth='100vw'; document.documentElement.scrollWidth"));
  console.log("body clip", await ev("document.body.style.overflowX='clip'; document.documentElement.scrollWidth"));
  console.log("html clip", await ev("document.documentElement.style.overflowX='clip'; document.documentElement.scrollWidth"));
} finally { chrome.kill(); await sleep(300); await rm(profile, { recursive: true, force: true }).catch(() => {}); process.exit(0); }
