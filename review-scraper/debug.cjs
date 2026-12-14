const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ headless: true, args: ['--no-sandbox', '--disable-dev-shm-usage'] });
  const ctx = await b.newContext({ locale: 'en-KE', timezoneId: 'Africa/Nairobi', userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/160.0.0.0 Safari/537.36' });
  await ctx.addCookies([{ name: 'CONSENT', value: 'YES+cb.20210720-07-p0.en+FX+123', domain: '.google.com', path: '/' }]);
  const p = await ctx.newPage();
  await p.goto('https://www.google.com/maps/search/?api=1&query=Alberka+Motors+Mombasa&hl=en', { waitUntil: 'domcontentloaded' });
  await p.waitForTimeout(4000);
  const accept = p.getByRole('button', { name: 'Accept all' }).first();
  if (await accept.count()) { await accept.click().catch(()=>{}); await p.waitForTimeout(4000); }
  console.log('after consent URL:', p.url());
  const link = p.locator('a[href*="/maps/place/"]').first();
  if (await link.count()) { await link.click().catch(()=>{}); await p.waitForTimeout(6000); }
  const seeMore = p.getByRole('button', { name: 'See more' }).first();
  if (await seeMore.count()) { await seeMore.click().catch(()=>{}); await p.waitForTimeout(6000); }
  console.log('URL:', p.url());
  console.log('review-id nodes:', await p.locator('div[data-review-id]').count());
  console.log('text Reviews nodes:', await p.getByText('Reviews', { exact: false }).count());
  console.log('aria review nodes:', await p.locator('[aria-label*="review" i]').count());
  const buttons = await p.locator('button').allInnerTexts();
  console.log('buttons:', JSON.stringify(buttons.filter(Boolean).slice(0, 80)));
  const body = await p.locator('body').innerText();
  console.log('body length:', body.length);
  console.log('body tail:', body.slice(-2500));
  const card = p.locator('div[data-review-id]').first();
  if (await card.count()) {
    for (const cls of ['wiI7pd','rsqaWe','d4r55']) console.log(cls, await card.evaluate((n,c)=>{const e=n.querySelector('.'+c); return e ? e.innerText : null;}, cls));
  }
  if (await card.count()) {
    console.log('CARD ID:', await card.getAttribute('data-review-id'));
    console.log('CARD TEXT:', (await card.innerText()).slice(0, 1200));
    console.log('CARD HTML:', (await card.evaluate(n => n.outerHTML)).slice(0, 2500));
  }
  await b.close();
})();
