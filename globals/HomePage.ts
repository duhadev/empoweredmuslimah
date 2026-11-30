import type { GlobalConfig } from 'payload'

import { revalidateSite } from '../lib/revalidate'

export const HomePage: GlobalConfig = {
  slug: 'home-page',
  label: 'Home Page',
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
          name: 'hero',
          label: 'Hero',
          fields: [
            { name: 'heading', type: 'text', required: true },
            { name: 'subheading', type: 'textarea', required: true },
            { name: 'backgroundImage', type: 'upload', relationTo: 'media', required: true },
            { name: 'donateLabel', type: 'text', required: true },
          ],
        },
        {
          name: 'intro',
          label: 'What We Do',
          fields: [
            { name: 'heading', type: 'text', required: true },
            { name: 'text', type: 'textarea', required: true },
          ],
        },
        {
          label: 'Programs',
          fields: [
            {
              name: 'programs',
              type: 'array',
              labels: { singular: 'Program', plural: 'Programs' },
              admin: {
                description: 'Each program is a full-width section. Order here is order on the page and in the nav.',
              },
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'heading', type: 'text', required: true },
                    {
                      name: 'navLabel',
                      type: 'text',
                      required: true,
                      admin: { description: 'Short label for nav and footer links.' },
                    },
                    {
                      name: 'anchor',
                      type: 'text',
                      required: true,
                      admin: { description: 'URL fragment, e.g. "retreats" → /#retreats' },
                      validate: (value: string | null | undefined) =>
                        !value || /^[a-z0-9-]+$/.test(value) || 'Lowercase letters, numbers and dashes only',
                    },
                  ],
                },
                {
                  name: 'eyebrow',
                  type: 'text',
                  admin: { description: 'Optional small caps line under the heading.' },
                },
                { name: 'body', type: 'richText', required: true },
                { name: 'image', type: 'upload', relationTo: 'media', required: true },
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'imageSide',
                      type: 'select',
                      required: true,
                      defaultValue: 'left',
                      options: [
                        { label: 'Image left', value: 'left' },
                        { label: 'Image right', value: 'right' },
                      ],
                    },
                    {
                      name: 'background',
                      type: 'select',
                      required: true,
                      defaultValue: 'white',
                      options: [
                        { label: 'White', value: 'white' },
                        { label: 'Cream', value: 'bg' },
                        { label: 'Blush highlight', value: 'highlight' },
                      ],
                    },
                    {
                      name: 'ctaLabel',
                      type: 'text',
                      required: true,
                      admin: { description: 'Button that scrolls to the email signup.' },
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          name: 'emailCta',
          label: 'Email Signup',
          fields: [
            { name: 'heading', type: 'text', required: true },
            { name: 'text', type: 'textarea', required: true },
            { name: 'successMessage', type: 'text', required: true },
          ],
        },
      ],
    },
  ],
}
