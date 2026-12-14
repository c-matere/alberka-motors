import type { Testimonial } from '../components/ui/testimonials';

const CMS_BASE_URL = import.meta.env.VITE_PAYLOAD_API_URL || '/api';

function relativeDate(iso: string): string {
  const parsed = Date.parse(iso || '');
  if (!Number.isFinite(parsed)) return '';
  const days = Math.max(0, Math.floor((Date.now() - parsed) / 86_400_000));
  if (days === 0) return 'today';
  if (days === 1) return 'yesterday';
  if (days < 7) return `${days} days ago`;
  if (days < 30) {
    const weeks = Math.floor(days / 7);
    return `${weeks} week${weeks === 1 ? '' : 's'} ago`;
  }
  if (days < 365) {
    const months = Math.floor(days / 30);
    return `${months} month${months === 1 ? '' : 's'} ago`;
  }
  const years = Math.floor(days / 365);
  return `${years} year${years === 1 ? '' : 's'} ago`;
}

export interface GoogleReviewsResult {
  testimonials: Testimonial[];
  rating: number;
  count: number;
}

/**
 * Reads the verbatim reviews mirrored into Payload CMS by the nightly
 * scraper. Returns null when the CMS is offline or empty so the caller can
 * keep its fallback content.
 */
export async function fetchGoogleReviews(): Promise<GoogleReviewsResult | null> {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 2500);

    const res = await fetch(
      `${CMS_BASE_URL}/google-reviews?limit=8&sort=-reviewedAt&depth=0&where[isPublished][equals]=true`,
      { signal: controller.signal, headers: { Accept: 'application/json' } },
    );
    clearTimeout(timeoutId);

    if (!res.ok) return null;
    if (!(res.headers.get('content-type') || '').toLowerCase().includes('application/json')) return null;

    const data = (await res.json()) as { docs?: any[]; totalDocs?: number };
    if (!Array.isArray(data.docs) || data.docs.length === 0) return null;

    const rating =
      data.docs.reduce((sum, doc) => sum + (Number(doc.rating) || 0), 0) / data.docs.length;
    const count = Number(data.totalDocs ?? data.docs.length) || data.docs.length;

    return {
      rating: Math.round(rating * 10) / 10,
      count,
      testimonials: data.docs.map((doc, index) => ({
        id: Number(doc.id) || index + 1,
        quote: String(doc.text || ''),
        name: String(doc.author || 'Google reviewer'),
        role: 'Google Business Profile review',
        imageSrc: String(doc.authorPhoto || '/favicon.png'),
        date: relativeDate(String(doc.reviewedAt || '')),
        rating: Math.min(5, Math.max(1, Number(doc.rating) || 5)),
        verified: false,
        verbatim: true,
      })),
    };
  } catch {
    return null;
  }
}
