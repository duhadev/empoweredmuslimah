import type { GlobalConfig } from 'payload'

import { revalidateSite } from '../lib/revalidate'

export const AboutPage: GlobalConfig = {
  slug: 'about-page',
  label: 'About Page',
  access: {
    read: () => true,
  },
  hooks: {
    afterChange: [revalidateSite],
  },
  admin: {
    description: 'Intro at the top of /about. The people are managed in Team Members.',
  },
  fields: [
    { name: 'eyebrow', type: 'text', defaultValue: 'About' },
    { name: 'heading', type: 'text', required: true, defaultValue: 'Who Is EMMA' },
    { name: 'intro', type: 'textarea', required: true },
  ],
}
