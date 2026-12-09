import { mkdir, writeFile } from 'node:fs/promises';

const pages = await fetch('http://127.0.0.1:9223/json/list').then((response) => response.json());
const page = pages.find((item) => item.type === 'page');
if (!page) throw new Error('No Chrome page available.');
const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((resolve, reject) => { ws.onopen = resolve; ws.onerror = reject; });
let id = 0;
const pending = new Map();
ws.onmessage = (event) => {
  const message = JSON.parse(event.data);
  if (message.id && pending.has(message.id)) { pending.get(message.id)(message); pending.delete(message.id); }
};
const send = (method, params = {}) => new Promise((resolve) => {
  const commandId = ++id;
  pending.set(commandId, resolve);
  ws.send(JSON.stringify({ id: commandId, method, params }));
});
await send('Page.enable');
await send('Runtime.enable');
await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 1000, deviceScaleFactor: 1, mobile: false });
await send('Page.navigate', { url: 'https://alberka.co.ke/#director' });
await new Promise((resolve) => setTimeout(resolve, 1800));
await send('Runtime.evaluate', { expression: `document.querySelector('.ea-splash')?.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerType: 'mouse' }))` });
await new Promise((resolve) => setTimeout(resolve, 3200));
await mkdir('gan-harness/hero/evidence', { recursive: true });
for (const viewport of [{ width: 1440, height: 1000, name: 'live-hero-1440x1000.png', mobile: false }, { width: 390, height: 844, name: 'live-hero-390x844.png', mobile: true }]) {
  await send('Emulation.setDeviceMetricsOverride', { width: viewport.width, height: viewport.height, deviceScaleFactor: 1, mobile: viewport.mobile });
  await new Promise((resolve) => setTimeout(resolve, 1300));
  const shot = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
  await writeFile(`gan-harness/hero/evidence/${viewport.name}`, Buffer.from(shot.result.data, 'base64'));
  const summary = await send('Runtime.evaluate', { expression: `JSON.stringify({url:location.href,viewport:innerWidth+'x'+innerHeight,title:document.querySelector('.ea-hero')?.getAttribute('aria-label'),surnameVisible:!![...document.querySelectorAll('.ea-name-last')].find(e=>e.textContent?.trim()==='Rafique'),cta:document.querySelector('.ea-intro-action')?.getAttribute('href'),messageTarget:!!document.querySelector('#ceo-message')})`, returnByValue: true });
  console.log(viewport.name, summary.result?.result?.value ?? 'no state');
}
ws.close();
