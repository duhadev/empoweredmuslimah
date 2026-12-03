import type { CollectionConfig } from 'payload'

import { revalidateCollection, revalidateCollectionDelete } from '../lib/revalidate'

export const TeamMembers: CollectionConfig = {
  slug: 'team-members',
  labels: { singular: 'Team Member', plural: 'Team Members' },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'role', 'group', 'order'],
    description: 'People on the About page. Lower order shows first within each group.',
  },
  defaultSort: 'order',
  access: {
    read: () => true,
  },
  hooks: {
    afterChange: [revalidateCollection],
    afterDelete: [revalidateCollectionDelete],
  },
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'name', type: 'text', required: true },
        { name: 'role', type: 'text', required: true },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'group',
          type: 'select',
          required: true,
          defaultValue: 'team',
          options: [
            { label: 'Board', value: 'board' },
            { label: 'Team', value: 'team' },
            { label: 'Volunteers', value: 'volunteers' },
          ],
        },
        { name: 'order', type: 'number', required: true, defaultValue: 100 },
      ],
    },
    {
      name: 'bio',
      type: 'textarea',
      admin: { description: 'Optional. Members without a bio show name and role only.' },
    },
    {
      name: 'photo',
      type: 'upload',
      relationTo: 'media',
      admin: { description: 'Optional. A grey "Photo" placeholder shows until one is uploaded.' },
    },
  ],
}
