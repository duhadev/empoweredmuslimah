import config from '@payload-config'
import { checkBotId } from 'botid/server'
import { NextResponse } from 'next/server'
import { getPayload } from 'payload'

/**
 * Hands out the WhatsApp invite only to visitors who pass Vercel BotID.
 * The link is a field the public REST/GraphQL API cannot read; the Local API
 * here reads it with overrideAccess (its default).
 */
export async function POST() {
  const verification = await checkBotId()
  if (verification.isBot) {
    return NextResponse.json({ error: 'We could not verify your browser. Please try again.' }, { status: 403 })
  }

  const payload = await getPayload({ config })
  const support = await payload.findGlobal({ slug: 'support', overrideAccess: true })
  const url = support.whatsappInviteUrl?.trim() || null

  return NextResponse.json({ url }, { headers: { 'Cache-Control': 'no-store' } })
}
