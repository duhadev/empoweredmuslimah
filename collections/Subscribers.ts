import type { CollectionConfig } from 'payload'

const loggedIn = ({ req }: { req: { user?: unknown } }) => Boolean(req.user)

/**
 * Email/phone signups from the site forms.
 *
 * Public signups go through app/(frontend)/api/subscribe/route.ts (rate limit,
 * honeypot, validation), which writes via the Local API. The REST/GraphQL
 * create endpoint is therefore closed to the public.
 */
export const Subscribers: CollectionConfig = {
  slug: 'subscribers',
  // The legacy hand-rolled table is also called `subscribers`; keep Payload's
  // table distinct so the two can coexist until the import is done.
  dbName: 'cms_subscribers',
  admin: {
    useAsTitle: 'email',
    defaultColumns: ['name', 'email', 'phone', 'createdAt'],
    listSearchableFields: ['name', 'email'],
  },
  defaultSort: '-createdAt',
  access: {
    create: loggedIn,
    read: loggedIn,
    update: loggedIn,
    delete: loggedIn,
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
      maxLength: 100,
    },
    {
      name: 'email',
      type: 'email',
      required: true,
      unique: true,
      index: true,
    },
    {
      name: 'phone',
      type: 'text',
      // Required by the signup form, but early legacy rows predate the field.
      admin: { description: '10 digits, no formatting' },
    },
    {
      name: 'ipAddress',
      type: 'text',
      admin: { position: 'sidebar', readOnly: true },
    },
    {
      name: 'userAgent',
      type: 'textarea',
      admin: { position: 'sidebar', readOnly: true },
    },
  ],
}
