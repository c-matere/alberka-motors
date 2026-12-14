import type { CollectionConfig } from 'payload'

/**
 * Reviews mirrored from the public Google Business Profile.
 * Populated nightly by scripts/sync_google_reviews.py using the official
 * Google Places API (New) — review text is stored verbatim.
 */
export const GoogleReviews: CollectionConfig = {
  slug: 'google-reviews',
  admin: {
    useAsTitle: 'author',
    defaultColumns: ['author', 'rating', 'reviewedAt', 'syncedAt', 'isPublished'],
    defaultSort: '-reviewedAt',
    group: 'Site Content',
    description: 'Live Google Business Profile reviews, synced nightly. Text is kept verbatim.',
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'googleReviewId',
      type: 'text',
      required: true,
      unique: true,
      label: 'Google review ID',
      admin: { description: 'Stable Places API resource name, used to de-duplicate nightly runs.' },
    },
    { name: 'author', type: 'text', required: true },
    { name: 'authorPhoto', type: 'text', label: 'Author photo URL' },
    { name: 'authorProfileUrl', type: 'text', label: 'Author profile URL' },
    { name: 'rating', type: 'number', required: true, min: 1, max: 5 },
    { name: 'text', type: 'textarea', required: true, label: 'Review text (verbatim)' },
    { name: 'reviewedAt', type: 'date', required: true, label: 'Published on Google' },
    { name: 'syncedAt', type: 'date', label: 'Last synced at' },
    {
      name: 'isPublished',
      type: 'checkbox',
      defaultValue: true,
      label: 'Show on website',
    },
  ],
}
