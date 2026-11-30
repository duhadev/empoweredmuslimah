import type { GlobalConfig } from 'payload'

import { revalidateSite } from '../lib/revalidate'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Site Settings',
  access: {
    read: () => true,
  },
  hooks: {
    afterChange: [revalidateSite],
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'General',
          fields: [
            { name: 'siteTitle', type: 'text', required: true },
            { name: 'siteDescription', type: 'textarea', required: true },
            { name: 'footerTagline', type: 'text', required: true },
            { name: 'instagramUrl', type: 'text' },
          ],
        },
        {
          label: 'Donations',
          fields: [
            {
              name: 'donorboxEmbedUrl',
              type: 'text',
              required: true,
              admin: { description: 'Donorbox embed URL shown in the donation popup.' },
            },
            { name: 'donatePopupHeading', type: 'text', required: true },
            {
              name: 'navDonateLabel',
              type: 'text',
              required: true,
              admin: { description: 'Donate button in the top navigation.' },
            },
          ],
        },
      ],
    },
  ],
}
