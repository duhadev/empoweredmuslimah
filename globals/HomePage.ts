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
                  type: 'row',
                  fields: [
                    {
                      name: 'slug',
                      type: 'text',
                      admin: {
                        description:
                          'Program page URL: /programs/<slug>. Also the Events filter. Defaults to the anchor.',
                      },
                      hooks: {
                        beforeValidate: [
                          ({ value, siblingData }) => value || (siblingData as { anchor?: string })?.anchor,
                        ],
                      },
                      validate: (value: string | null | undefined) =>
                        !value || /^[a-z0-9-]+$/.test(value) || 'Lowercase letters, numbers and dashes only',
                    },
                    {
                      name: 'registrationLabel',
                      type: 'text',
                      admin: {
                        description: 'Button on the program page, e.g. "Retreat Registration". Opens Events filtered to this program.',
                      },
                    },
                  ],
                },
                {
                  name: 'eyebrow',
                  type: 'text',
                  admin: { description: 'Optional small caps line above the heading.' },
                },
                { name: 'body', type: 'richText', required: true },
                { name: 'image', type: 'upload', relationTo: 'media', required: true },
                {
                  name: 'collageImages',
                  type: 'upload',
                  relationTo: 'media',
                  hasMany: true,
                  maxRows: 2,
                  admin: {
                    description:
                      'Up to two more photos for the home page "What We Do" collage. Empty slots show a grey placeholder.',
                  },
                },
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
                      admin: { description: 'Legacy (old one-page site). Not shown on the redesigned site.' },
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
