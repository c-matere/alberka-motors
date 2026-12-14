import { useEffect, useState } from 'react';
import type { Testimonial } from '../components/ui/testimonials';
import { fetchGoogleReviews } from '../services/googleReviewsApi';

interface GoogleReviewState {
  reviews: Testimonial[];
  rating: number | null;
  count: number | null;
}

/** Live Google reviews when the nightly CMS scrape has populated them. */
export function useGoogleReviews(): GoogleReviewState {
  const [state, setState] = useState<GoogleReviewState>({ reviews: [], rating: null, count: null });

  useEffect(() => {
    let isMounted = true;
    fetchGoogleReviews().then((live) => {
      if (isMounted && live && live.testimonials.length > 0) {
        setState({ reviews: live.testimonials, rating: live.rating, count: live.count });
      }
    });
    return () => {
      isMounted = false;
    };
  }, []);

  return state;
}
