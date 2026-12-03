import type { GlobalConfig } from 'payload'

import { revalidateSite } from '../lib/revalidate'

export const Faq: GlobalConfig = {
  slug: 'faq',
  label: 'FAQ',
  access: {
    read: () => true,
  },
  hooks: {
    afterChange: [revalidateSite],
  },
  fields: [
    {
      name: 'items',
      type: 'array',
      labels: { singular: 'Question', plural: 'Questions' },
      admin: {
        description: 'Order here is order on the page. "[EIN]" in an answer is replaced by the EIN from Support.',
      },
      fields: [
        { name: 'question', type: 'text', required: true },
        { name: 'answer', type: 'richText', required: true },
      ],
    },
  ],
}
