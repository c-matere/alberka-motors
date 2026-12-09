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
await send('Page.navigate', { url: 'http://127.0.0.1:5173/#director' });
await new Promise((resolve) => setTimeout(resolve, 1200));
await send('Runtime.evaluate', { expression: `document.querySelector('.ea-splash')?.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerType: 'mouse' }))` });
await new Promise((resolve) => setTimeout(resolve, 2800));
const initial = await send('Runtime.evaluate', { expression: `(()=>{const a=document.querySelector('.ea-intro-action');a?.focus();return {name:document.querySelector('.ea-hero')?.getAttribute('aria-label'),portrait:document.querySelector('.ea-portrait')?.getAttribute('src'),ctaHref:a?.getAttribute('href'),ctaFocusVisible:a?.matches(':focus-visible'),outlineStyle:a&&getComputedStyle(a).outlineStyle,messageTargetCount:document.querySelectorAll('#ceo-message').length,chapterCount:document.querySelectorAll('[data-story-chapter]').length}})()`, returnByValue: true });
console.log('pre-click:', JSON.stringify(initial.result?.result?.value));
await send('Runtime.evaluate', { expression: `document.querySelector('.ea-intro-action')?.click()` });
await new Promise((resolve) => setTimeout(resolve, 900));
const after = await send('Runtime.evaluate', { expression: `JSON.stringify({hash:location.hash,scrollY:Math.round(scrollY),targetTop:Math.round(document.querySelector('#ceo-message')?.getBoundingClientRect().top??-1)})`, returnByValue: true });
console.log('post-click:', after.result?.result?.value);
ws.close();
