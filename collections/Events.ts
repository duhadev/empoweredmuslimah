import type { CollectionConfig } from 'payload'

import { revalidateCollection, revalidateCollectionDelete } from '../lib/revalidate'

const slugPattern = /^[a-z0-9-]+$/

export const Events: CollectionConfig = {
  slug: 'events',
  labels: { singular: 'Event', plural: 'Events' },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'programType', 'startDate', 'status', 'featured'],
    description:
      'Events show on the site while their status is Open and their end date (or start date) has not passed.',
  },
  defaultSort: 'startDate',
  access: {
    read: () => true,
  },
  hooks: {
    afterChange: [revalidateCollection],
    afterDelete: [revalidateCollectionDelete],
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Overview',
          fields: [
            { name: 'title', type: 'text', required: true },
            {
              type: 'row',
              fields: [
                {
                  name: 'slug',
                  type: 'text',
                  required: true,
                  unique: true,
                  index: true,
                  admin: { description: 'URL: /events/<slug>. Lowercase letters, numbers and dashes.' },
                  validate: (value: string | null | undefined) =>
                    (value && slugPattern.test(value)) || 'Lowercase letters, numbers and dashes only',
                },
                {
                  name: 'programType',
                  type: 'select',
                  required: true,
                  defaultValue: 'retreats',
                  options: [
                    { label: 'Retreat', value: 'retreats' },
                    { label: 'Seminar', value: 'seminars' },
                    { label: 'Adventure', value: 'adventures' },
                    { label: 'Community', value: 'community' },
                  ],
                },
              ],
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'eyebrow',
                  type: 'text',
                  admin: { description: 'Small caps line, e.g. "EMMA National Retreat".' },
                },
                {
                  name: 'subtitle',
                  type: 'text',
                  admin: { description: 'Shown under the title, e.g. "Palm Springs 2027".' },
                },
              ],
            },
            {
              name: 'summary',
              type: 'textarea',
              admin: { description: 'One or two sentences for the event cards and the top of the event page.' },
            },
            { name: 'body', type: 'richText' },
            { name: 'image', type: 'upload', relationTo: 'media' },
          ],
        },
        {
          label: 'When & Where',
          fields: [
            {
              type: 'row',
              fields: [
                {
                  name: 'startDate',
                  type: 'date',
                  required: true,
                  admin: { date: { pickerAppearance: 'dayAndTime' } },
                },
                {
                  name: 'endDate',
                  type: 'date',
                  admin: {
                    date: { pickerAppearance: 'dayAndTime' },
                    description: 'Leave empty for a one-day event.',
                  },
                },
              ],
            },
            {
              name: 'timeText',
              type: 'text',
              admin: {
                description: 'How the date reads on the site, e.g. "January 21–25, 2027". Empty = built from the dates.',
              },
            },
            {
              name: 'location',
              type: 'text',
              admin: { description: 'Short place for cards, e.g. "Palm Springs, California".' },
            },
            {
              name: 'address',
              type: 'text',
              admin: { description: 'Full address for the event page (optional).' },
            },
          ],
        },
        {
          label: 'Details',
          fields: [
            {
              type: 'row',
              fields: [
                { name: 'speaker', type: 'text' },
                { name: 'priceText', type: 'text', admin: { description: 'e.g. "$1,785 per person"' } },
              ],
            },
            {
              name: 'spotsText',
              type: 'text',
              admin: { description: 'e.g. "Only 11 spots available." Leave empty to hide.' },
            },
            {
              name: 'details',
              type: 'array',
              labels: { singular: 'Detail', plural: 'Details' },
              admin: {
                description: 'Label / value rows on the event page, e.g. Stay → Shared accommodations.',
              },
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'label', type: 'text', required: true },
                    { name: 'value', type: 'text', required: true },
                  ],
                },
              ],
            },
            {
              name: 'audience',
              type: 'textarea',
              admin: { description: '"Who it\'s for" box on the event page (optional).' },
            },
            {
              name: 'note',
              type: 'textarea',
              admin: { description: 'Small print under the details, e.g. a second registration requirement.' },
            },
          ],
        },
        {
          label: 'Registration',
          fields: [
            {
              name: 'registerUrl',
              type: 'text',
              admin: {
                description: 'Donorbox (or other) registration link. Empty = "Registration opening soon".',
              },
            },
            {
              name: 'registerLabel',
              type: 'text',
              defaultValue: 'Register on Donorbox',
            },
          ],
        },
      ],
    },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'open',
      options: [
        { label: 'Open', value: 'open' },
        { label: 'Closed (hidden)', value: 'closed' },
      ],
      admin: { position: 'sidebar' },
    },
    {
      name: 'featured',
      type: 'checkbox',
      defaultValue: false,
      admin: { position: 'sidebar', description: 'Shown large at the top of the events list.' },
    },
  ],
}
