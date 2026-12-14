/**
 * Conservative filter for testimonial display.
 * We only show 5-star reviews and exclude ones that contain clearly negative text.
 * This is heuristic (no external sentiment API) and intentionally errs on the side
 * of hiding questionable reviews rather than showing negative ones on the site.
 */
const STRONG_NEGATIVE_PHRASES = [
  'never again',
  'stay away',
  'do not buy',
  "don't buy",
  'dont buy',
  'do not recommend',
  "don't recommend",
  'dont recommend',
  'would not recommend',
  "wouldn't recommend",
  'not recommend',
  'not recommended',
  'waste of money',
  'waste of time',
  'waste your money',
  'waste your time',
  'rip off',
  'rip-off',
  'ripoff',
  'bad service',
  'poor service',
  'poor quality',
  'bad quality',
  'terrible service',
  'horrible service',
  'awful service',
  'worst service',
  'customer service was bad',
  'customer service was poor',
  'customer service was terrible',
  'scam alert',
  'felt scammed',
  'got scammed',
  'very disappointed',
  'extremely disappointed',
  'highly disappointed',
  'would not use',
  "wouldn't use",
  'would not go back',
  "wouldn't go back",
  'not happy',
  'unhappy with',
  'had issues',
  'had a problem',
  'many problems',
  'lot of problems',
];

const NEGATIVE_WORDS = [
  'scam',
  'scammer',
  'scammers',
  'fraud',
  'fraudulent',
  'fake',
  'cheat',
  'cheated',
  'cheating',
  'steal',
  'stole',
  'stolen',
  'theft',
  'terrible',
  'horrible',
  'awful',
  'worst',
  'disgusting',
  'pathetic',
  'rude',
  'unprofessional',
  'arrogant',
  'disrespectful',
  'abusive',
  'avoid',
  'disappointed',
  'disappointing',
  'disappointment',
  'regret',
  'regretted',
  'overpriced',
  'overcharged',
  'useless',
  'defective',
  'damaged',
  'broken',
  'lie',
  'lied',
  'lying',
  'dishonest',
  'unreliable',
  'incompetent',
  'negligent',
];

const NEGATION_BEFORE =
  /\b(not|never|no|nothing|none|nobody|without|hardly|barely|isn'?t|wasn'?t|aren'?t|weren'?t|don'?t|didn'?t|doesn'?t|won'?t|can'?t|couldn'?t|shouldn'?t|wouldn'?t)\s+(?:\w+\s+){0,2}$/i;

function normalize(text: string): string {
  return ` ${String(text || '').toLowerCase().replace(/\s+/g, ' ').trim()} `;
}

export function hasNegativeReviewText(text: string): boolean {
  const normalized = normalize(text);
  if (!normalized.trim()) return false;

  if (STRONG_NEGATIVE_PHRASES.some((phrase) => normalized.includes(` ${phrase} `) || normalized.includes(phrase))) {
    return true;
  }

  for (const word of NEGATIVE_WORDS) {
    const re = new RegExp(`\\b${word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
    const match = re.exec(normalized);
    if (!match || match.index === undefined) continue;
    const before = normalized.slice(Math.max(0, match.index - 40), match.index);
    if (NEGATION_BEFORE.test(before)) continue;
    return true;
  }

  return false;
}

export function isDisplayablePositiveReview(review: { rating?: number; quote?: string; text?: string }): boolean {
  const rating = Number(review.rating);
  if (rating !== 5) return false;
  const text = String(review.quote ?? review.text ?? '');
  if (hasNegativeReviewText(text)) return false;
  return true;
}
