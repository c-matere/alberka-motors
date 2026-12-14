// Nightly Google Maps review scraper -> Payload CMS.
// Reads at most 10 public reviews from our own business listing once a day and
// stores them verbatim in the `google-reviews` collection. No Google API key.
//
// Deploy location: /home/ec2-user/alberka-motors/review-scraper/scrape.mjs
// (runs from the folder that holds the Playwright installation).
import { chromium } from 'playwright';

const MAPS_URL =
  process.env.GOOGLE_MAPS_URL ||
  'https://www.google.com/maps/search/?api=1&query=Alberka+Motors+Mombasa&hl=en';
const CMS_URL = (process.env.PAYLOAD_API_URL || 'https://alberka.co.ke/api').replace(/\/$/, '');
const MAX_REVIEWS = 10;
const LOG_DIR = '/home/ec2-user/alberka-motors/logs';

function log(message) {
  console.log(`[scrape-google-reviews] ${message}`);
}

function parseRelativeDate(text) {
  if (!text) return new Date().toISOString();
  const parsed = Date.parse(text);
  if (Number.isFinite(parsed)) return new Date(parsed).toISOString();

  const value = text.toLowerCase().match(/(\d+|a|an)\s*(minute|hour|day|week|month|year)s?/);
  if (!value) return new Date().toISOString();
  const amount = /^\d+$/.test(value[1]) ? Number(value[1]) : 1;
  const unitMs = {
    minute: 60_000,
    hour: 3_600_000,
    day: 86_400_000,
    week: 604_800_000,
    month: 2_592_000_000,
    year: 31_536_000_000,
  }[value[2]] || 86_400_000;
  return new Date(Date.now() - amount * unitMs).toISOString();
}

async function cmsRequest(path, options = {}) {
  const headers = { Accept: 'application/json', 'User-Agent': 'alberka-google-reviews-scraper/1.0' };
  if (options.body) headers['Content-Type'] = 'application/json';
  if (options.token) headers.Authorization = `Bearer ${options.token}`;

  const response = await fetch(`${CMS_URL}${path}`, {
    method: options.method || 'GET',
    headers,
    body: options.body ? JSON.stringify(options.body) : undefined,
  });
  const text = await response.text();
  if (!response.ok) throw new Error(`CMS ${options.method || 'GET'} ${path} -> HTTP ${response.status}: ${text.slice(0, 300)}`);
  return text ? JSON.parse(text) : {};
}

async function scrape() {
  const browser = await chromium.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-dev-shm-usage', '--disable-blink-features=AutomationControlled'],
  });
  try {
    const context = await browser.newContext({
      locale: 'en-KE',
      timezoneId: 'Africa/Nairobi',
      extraHTTPHeaders: { 'Accept-Language': 'en-KE,en;q=0.9' },
      userAgent:
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/160.0.0.0 Safari/537.36',
    });
    // Skip Google's consent interstitial when possible.
    await context.addCookies([
      { name: 'CONSENT', value: 'YES+cb.20210720-07-p0.en+FX+123', domain: '.google.com', path: '/' },
    ]);
    const page = await context.newPage();
    await page.goto(MAPS_URL, { waitUntil: 'domcontentloaded', timeout: 60_000 });

    await page.waitForTimeout(3500);
    const accept = page.getByRole('button', { name: 'Accept all', exact: true }).first();
    if (await accept.count().catch(() => 0)) {
      await accept.click().catch(() => {});
      await page.waitForTimeout(3500);
    }

    log(`landed at ${page.url()} | ${await page.title()}`);

    // Google serves a "limited view" until this is clicked; it also opens the place.
    const seeMore = page.getByRole('button', { name: 'See more', exact: true }).first();
    if (await seeMore.count().catch(() => 0)) {
      await seeMore.click().catch(() => {});
      await page.waitForTimeout(4500);
    }

    // The search URL may still be a results list; open the actual place.
    const placeLink = page.locator('a[href*="/maps/place/"]').first();
    if (await placeLink.count().catch(() => 0)) {
      await placeLink.click().catch(() => {});
      await page.waitForTimeout(3500);
    }

    const dismiss = page.getByRole('button', { name: 'Dismiss', exact: true }).first();
    if (await dismiss.count().catch(() => 0)) await dismiss.click().catch(() => {});

    const reviewsTab = page.getByRole('button', { name: 'Reviews', exact: true }).first();
    if (await reviewsTab.count().catch(() => 0)) {
      await reviewsTab.click().catch(() => {});
      await page.waitForTimeout(1500);
    }
    log(`reviews view ${page.url()}`);

    try {
      await page.waitForSelector('div[data-review-id]', { timeout: 60_000 });
    } catch (error) {
      if (process.env.DEBUG) {
        await page.screenshot({ path: `${LOG_DIR}/maps-debug.png` }).catch(() => {});
        log(`debug url=${page.url()} title=${await page.title()}`);
        log(`debug body=${(await page.locator('body').innerText().catch(() => '')).slice(0, 1500)}`);
      }
      throw error;
    }

    // Scroll the review list so Google loads additional cards.
    for (let attempt = 0; attempt < 12; attempt += 1) {
      const count = await page.locator('div[data-review-id]').count();
      if (count >= MAX_REVIEWS) break;
      await page.locator('div[data-review-id]').last().scrollIntoViewIfNeeded().catch(() => {});
      await page.waitForTimeout(800);
    }

    const raw = await page.locator('div[data-review-id]').evaluateAll((nodes, limit) => {
      return nodes.slice(0, limit).map((node) => {
        const spans = Array.from(node.querySelectorAll('span')).map((s) => (s.innerText || '').trim());
        let text = (node.querySelector('.wiI7pd')?.innerText || '').trim();
        if (!text) text = spans.slice().sort((a, b) => b.length - a.length)[0] || '';
        text = text.replace(/\n?More$/, '').trim();

        const author =
          (node.querySelector('.d4r55')?.innerText || '').trim() ||
          (node.querySelector('a[href*="maps/contrib"]')?.innerText || '').trim() ||
          spans[0] ||
          'Google reviewer';

        const ratingLabel = Array.from(node.querySelectorAll('[aria-label]'))
          .map((el) => el.getAttribute('aria-label') || '')
          .find((label) => /star/i.test(label)) || '';
        const ratingMatch = ratingLabel.match(/(\d+)/);
        const dateText = (node.querySelector('.rsqaWe')?.innerText || '').trim();

        return {
          googleReviewId: node.getAttribute('data-review-id') || '',
          author,
          text,
          rating: ratingMatch ? Number(ratingMatch[1]) : 5,
          dateText,
          authorPhoto: node.querySelector('img')?.src || '',
          authorProfileUrl: node.querySelector('a[href*="contrib"]')?.href || '',
        };
      });
    }, MAX_REVIEWS);

    // Google nests a duplicate node with the same data-review-id; keep one each.
    const unique = new Map();
    for (const review of raw) {
      if (review.googleReviewId && review.text && !unique.has(review.googleReviewId)) {
        unique.set(review.googleReviewId, review);
      }
    }
    return [...unique.values()];
  } finally {
    await browser.close();
  }
}

async function upsertReviews(reviews) {
  if (!process.env.PAYLOAD_EMAIL || !process.env.PAYLOAD_PASSWORD) {
    throw new Error('PAYLOAD_EMAIL / PAYLOAD_PASSWORD are not set');
  }
  const login = await cmsRequest('/users/login', {
    method: 'POST',
    body: { email: process.env.PAYLOAD_EMAIL, password: process.env.PAYLOAD_PASSWORD },
  });
  if (!login.token) throw new Error('CMS login returned no token');
  const token = login.token;
  const syncedAt = new Date().toISOString();
  const counts = { created: 0, updated: 0 };

  for (const review of reviews) {
    const query = new URLSearchParams({
      'where[googleReviewId][equals]': review.googleReviewId,
      limit: '1',
      depth: '0',
    }).toString();
    const existing = await cmsRequest(`/google-reviews?${query}`, { token });
    const body = {
      googleReviewId: review.googleReviewId,
      author: review.author,
      authorPhoto: review.authorPhoto,
      authorProfileUrl: review.authorProfileUrl,
      rating: Math.min(5, Math.max(1, review.rating || 5)),
      text: review.text,
      reviewedAt: parseRelativeDate(review.dateText),
      syncedAt,
      isPublished: true,
    };
    const docs = existing.docs || [];
    if (docs.length) {
      await cmsRequest(`/google-reviews/${docs[0].id}`, { method: 'PATCH', body, token });
      counts.updated += 1;
    } else {
      await cmsRequest('/google-reviews', { method: 'POST', body, token });
      counts.created += 1;
    }
  }
  return counts;
}

async function main() {
  try {
    const reviews = await scrape();
    if (reviews.length === 0) {
      log('No review cards found; existing CMS reviews left untouched.');
      return 0;
    }
    const counts = await upsertReviews(reviews);
    log(`Scraped ${reviews.length} review(s) -> ${counts.created} created, ${counts.updated} updated.`);
    return 0;
  } catch (error) {
    log(`FAILED: ${error instanceof Error ? error.message : String(error)}`);
    return 1;
  }
}

process.exitCode = await main();
