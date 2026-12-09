import { mkdir, writeFile } from 'node:fs/promises';

const port = 9223;
const pages = await fetch(`http://127.0.0.1:${port}/json/list`).then((r) => r.json());
const page = pages.find((item) => item.type === 'page');
if (!page) throw new Error('No Chrome page available.');
const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((resolve, reject) => { ws.onopen = resolve; ws.onerror = reject; });
let id = 0;
const pending = new Map();
ws.onmessage = (event) => {
  const msg = JSON.parse(event.data);
  if (msg.id && pending.has(msg.id)) { pending.get(msg.id)(msg); pending.delete(msg.id); }
};
const send = (method, params = {}) => new Promise((resolve) => {
  const commandId = ++id;
  pending.set(commandId, resolve);
  ws.send(JSON.stringify({ id: commandId, method, params }));
});
await send('Page.enable');
await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 1000, deviceScaleFactor: 1, mobile: false });
await send('Page.navigate', { url: 'http://127.0.0.1:5173/#director' });
await new Promise((resolve) => setTimeout(resolve, 1200));
await send('Runtime.evaluate', { expression: `document.querySelector('.ea-splash')?.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerType: 'mouse' }))` });
await new Promise((resolve) => setTimeout(resolve, 3000));
await mkdir('gan-harness/screenshots', { recursive: true });
for (const viewport of [{ width: 1440, height: 1000, name: 'hero-after-1440.png', mobile: false }, { width: 390, height: 844, name: 'hero-after-390.png', mobile: true }]) {
  await send('Emulation.setDeviceMetricsOverride', { ...viewport, deviceScaleFactor: 1, mobile: viewport.mobile });
  await new Promise((resolve) => setTimeout(resolve, 1500));
  const shot = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
  await writeFile(`gan-harness/screenshots/${viewport.name}`, Buffer.from(shot.result.data, 'base64'));
  console.log(viewport.name);
}
ws.close();
