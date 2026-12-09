import { mkdir, writeFile } from 'node:fs/promises';

const port = 9223;
const chrome = await fetch(`http://127.0.0.1:${port}/json/list`).then((r) => r.json());
const page = chrome.find((item) => item.type === 'page');
if (!page) throw new Error('No Chrome page available on the debugging port.');
const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((resolve, reject) => { ws.onopen = resolve; ws.onerror = reject; });
let id = 0;
const pending = new Map();
const diagnostics = [];
ws.onmessage = (event) => {
  const msg = JSON.parse(event.data);
  if (msg.method === 'Runtime.exceptionThrown' || msg.method === 'Log.entryAdded') diagnostics.push(msg);
  if (msg.id && pending.has(msg.id)) {
    pending.get(msg.id)(msg);
    pending.delete(msg.id);
  }
};
const send = (method, params = {}) => new Promise((resolve) => {
  const commandId = ++id;
  pending.set(commandId, resolve);
  ws.send(JSON.stringify({ id: commandId, method, params }));
});
await send('Page.enable');
await send('Runtime.enable');
await send('Log.enable');
await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 1000, deviceScaleFactor: 1, mobile: false });
await send('Page.navigate', { url: 'http://localhost:4173/#director' });
await new Promise((resolve) => setTimeout(resolve, 2600));
const state = await send('Runtime.evaluate', { expression: 'JSON.stringify({title:document.title,readyState:document.readyState,chapterCount:document.querySelectorAll("[data-story-chapter]").length,bodyText:document.body.innerText.slice(0,180)})', returnByValue: true });
console.log(state.result?.result?.value ?? 'no page state');
console.log(JSON.stringify(diagnostics).slice(0, 5000));
await mkdir('gan-harness/screenshots', { recursive: true });
for (let i = 0; i < 5; i++) {
  await send('Runtime.evaluate', { expression: `(()=>{const e=document.querySelectorAll('[data-story-chapter]')[${i}];if(e)window.scrollTo(0,e.getBoundingClientRect().top+window.scrollY-100)})()` });
  if (i === 0 || i === 2) {
    await new Promise((resolve) => setTimeout(resolve, 240));
    const moment = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
    await writeFile(`gan-harness/screenshots/chapter-final-${i + 1}-motion.png`, Buffer.from(moment.result.data, 'base64'));
  }
  await new Promise((resolve) => setTimeout(resolve, 1800));
  const response = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
  await writeFile(`gan-harness/screenshots/chapter-final-${i + 1}.png`, Buffer.from(response.result.data, 'base64'));
}
ws.close();
