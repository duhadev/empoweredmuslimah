import type { GlobalConfig } from 'payload'

import { revalidateSite } from '../lib/revalidate'

const loggedIn = ({ req }: { req: { user?: unknown } }) => Boolean(req.user)

export const Support: GlobalConfig = {
  slug: 'support',
  label: 'Support & Links',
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
          label: 'Donate',
          fields: [
            {
              name: 'donateUrl',
              type: 'text',
              admin: { description: 'Where the Donate buttons go (Donorbox or LaunchGood page).' },
            },
            {
              name: 'donateLead',
              type: 'textarea',
              admin: { description: 'Shown on the Donate page and the Support EMMA band.' },
            },
            {
              name: 'ein',
              type: 'text',
              admin: { description: 'Shown in the footer, on the Donate page and in the FAQ.' },
            },
          ],
        },
        {
          label: 'Volunteer',
          fields: [
            {
              name: 'volunteerUrl',
              type: 'text',
              admin: { description: 'LaunchGood volunteer form. Empty = "Volunteer form opening soon".' },
            },
            { name: 'volunteerLead', type: 'textarea' },
          ],
        },
        {
          label: 'Stay Connected',
          fields: [
            { name: 'stayConnectedLead', type: 'textarea' },
            {
              name: 'whatsappInviteUrl',
              type: 'text',
              // Never part of the public REST/GraphQL output: the site hands it
              // out only through POST /api/whatsapp after a BotID check.
              access: { read: loggedIn },
              admin: {
                description:
                  'WhatsApp group invite. Kept private: visitors only see it after an invisible bot check.',
              },
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'instagramHandle',
                  type: 'text',
                  admin: { description: 'e.g. @emma.foundation' },
                },
                { name: 'instagramUrl', type: 'text' },
              ],
            },
          ],
        },
      ],
    },
  ],
}
