import type { GlobalConfig } from 'payload'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  access: {
    read: () => true,
  },
  admin: {
    group: 'Settings',
    description: 'Global dealership settings: contact information, phone numbers, WhatsApp, and showroom hours.',
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Brand Identity',
          fields: [
            {
              name: 'businessName',
              type: 'text',
              defaultValue: 'Alberka Enterprises Limited',
              required: true,
            },
            {
              name: 'tagline',
              type: 'text',
              defaultValue: 'Quality Vehicle Imports · Japan, UK, Germany & Thailand · Est. 2008',
            },
            {
              name: 'foundedYear',
              type: 'text',
              defaultValue: '2008',
            },
            {
              name: 'footerNotice',
              type: 'text',
              defaultValue: '© 2026 Alberka Enterprises Limited. Quality Vehicle Imports. Mombasa, Kenya.',
            },
          ],
        },
        {
          label: 'Contact & Concierge',
          fields: [
            {
              name: 'phone',
              type: 'text',
              defaultValue: '+254 180 423 075',
              required: true,
            },
            {
              name: 'whatsappNumber',
              type: 'text',
              defaultValue: '254180423075',
              admin: {
                description: 'Digits only without + symbol — used for wa.me links',
              },
            },
            {
              name: 'email',
              type: 'email',
              defaultValue: 'info@alberka.co.ke',
            },
            {
              name: 'workingHours',
              type: 'text',
              defaultValue: 'Monday – Saturday: 8:00 AM – 6:00 PM | Sunday: By Appointment',
            },
          ],
        },
        {
          label: 'Showroom Addresses',
          fields: [
            {
              name: 'mombasaYardAddress',
              type: 'text',
              defaultValue: 'Next to Ganjoni Primary School, Mombasa, Kenya',
            },
            {
              name: 'nairobiShowroomAddress',
              type: 'text',
              defaultValue: 'Next to Ganjoni Primary School, Mombasa, Kenya',
            },
          ],
        },
      ],
    },
  ],
}
