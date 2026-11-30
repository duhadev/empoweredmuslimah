/**
 * Copies rows from the legacy hand-rolled `subscribers` table into Payload's
 * Subscribers collection (table `cms_subscribers`). Read-only on the legacy
 * table. Re-runnable: emails already in Payload are skipped.
 *
 *   LEGACY_DATABASE_URL=postgres://... npm run import:subscribers
 *
 * LEGACY_DATABASE_URL falls back to DATABASE_URL (the pre-Payload variable).
 */
import pg from 'pg'
import { getPayload, type Payload } from 'payload'

import config from '../payload.config'

type LegacyRow = {
  name: string | null
  email: string
  phone: string | null
  ip_address: string | null
  user_agent: string | null
  created_at: Date
  updated_at: Date | null
}

async function main(payload: Payload) {
  const connectionString = process.env.LEGACY_DATABASE_URL || process.env.DATABASE_URL
  if (!connectionString) throw new Error('Set LEGACY_DATABASE_URL to the old database')

  // TLS comes from the URL (Neon URLs carry ?sslmode=require)
  const legacy = new pg.Client({ connectionString })
  await legacy.connect()
  const { rows } = await legacy.query<LegacyRow>(
    'SELECT name, email, phone, ip_address, user_agent, created_at, updated_at FROM subscribers ORDER BY created_at',
  )
  await legacy.end()

  let created = 0
  let skipped = 0
  for (const row of rows) {
    const email = row.email.trim().toLowerCase()
    const existing = await payload.count({ collection: 'subscribers', where: { email: { equals: email } } })
    if (existing.totalDocs > 0) {
      skipped++
      continue
    }
    await payload.create({
      collection: 'subscribers',
      data: {
        name: row.name || '(no name)',
        email,
        phone: row.phone ?? undefined,
        ipAddress: row.ip_address ?? undefined,
        userAgent: row.user_agent ?? undefined,
        // Preserve original signup dates
        createdAt: row.created_at.toISOString(),
        updatedAt: (row.updated_at ?? row.created_at).toISOString(),
      },
    })
    created++
  }

  payload.logger.info(`Legacy subscribers: ${rows.length} read, ${created} imported, ${skipped} already present`)
}

const payload = await getPayload({ config })
try {
  await main(payload)
} finally {
  await payload.destroy()
}
process.exit(0)
