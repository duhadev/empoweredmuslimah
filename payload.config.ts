import { postgresAdapter } from '@payloadcms/db-postgres'
import { importExportPlugin } from '@payloadcms/plugin-import-export'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'
import path from 'path'
import { buildConfig } from 'payload'
import sharp from 'sharp'
import { fileURLToPath } from 'url'

import { Events } from './collections/Events'
import { Media } from './collections/Media'
import { Subscribers } from './collections/Subscribers'
import { TeamMembers } from './collections/TeamMembers'
import { Users } from './collections/Users'
import { AboutPage } from './globals/AboutPage'
import { Faq } from './globals/Faq'
import { HomePage } from './globals/HomePage'
import { SiteSettings } from './globals/SiteSettings'
import { Support } from './globals/Support'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
    meta: {
      titleSuffix: ' | EMMA Foundation',
      icons: [{ rel: 'icon', type: 'image/svg+xml', url: '/brand/emma-mark-round.svg' }],
    },
    // Brand theme: colours/type in app/(payload)/custom.scss, graphics below.
    components: {
      providers: ['/components/admin/BrandFonts'],
      graphics: {
        Logo: '/components/admin/Logo',
        Icon: '/components/admin/Icon',
      },
      beforeLogin: ['/components/admin/LoginWelcome'],
      beforeNavLinks: ['/components/admin/NavLogo'],
      beforeDashboard: ['/components/admin/DashboardWelcome'],
    },
  },
  collections: [Users, Media, Subscribers, Events, TeamMembers],
  globals: [HomePage, AboutPage, Faq, Support, SiteSettings],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    // Kept separate from the legacy DATABASE_URL on purpose.
    // Schema changes go through migrations only (`payload migrate:create`, then
    // `npm run ci` applies them on deploy). Dev-mode push is off because local
    // dev shares the production database.
    push: false,
    pool: {
      connectionString: process.env.PAYLOAD_DATABASE_URL || '',
    },
  }),
  sharp,
  plugins: [
    // Media lives on local disk in dev; Vercel's filesystem is read-only, so
    // production uploads go to Vercel Blob once BLOB_READ_WRITE_TOKEN is set.
    vercelBlobStorage({
      enabled: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
      collections: { media: true },
      token: process.env.BLOB_READ_WRITE_TOKEN,
    }),
    // Replaces the old POST /api/admin/subscribers { action: 'export' } CSV route.
    importExportPlugin({
      collections: [{ slug: 'subscribers', import: false }],
    }),
  ],
})
