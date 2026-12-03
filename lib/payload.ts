import config from '@payload-config'
import { getPayload } from 'payload'
import { cache } from 'react'

import type { Event, HomePage, Media, TeamMember } from '@/payload-types'

export type Program = NonNullable<HomePage['programs']>[number]
export type ProgramType = Event['programType']

const getClient = cache(() => getPayload({ config }))

/** Shared chrome and home content: one fetch per request, shared by layout and pages. */
export const getSiteContent = cache(async () => {
  const payload = await getClient()
  const [home, settings, support] = await Promise.all([
    payload.findGlobal({ slug: 'home-page', depth: 1 }),
    payload.findGlobal({ slug: 'site-settings' }),
    // Local API runs with overrideAccess, so strip the private invite link
    // here; it must never reach a rendered page.
    payload.findGlobal({ slug: 'support', overrideAccess: false }),
  ])
  return { home, settings, support }
})

export const getPrograms = cache(async (): Promise<Program[]> => {
  const { home } = await getSiteContent()
  return (home.programs ?? []).filter((p) => p.slug)
})

export const getAbout = cache(async () => (await getClient()).findGlobal({ slug: 'about-page' }))
export const getFaq = cache(async () => (await getClient()).findGlobal({ slug: 'faq' }))

export const getTeam = cache(async (): Promise<TeamMember[]> => {
  const res = await (await getClient()).find({
    collection: 'team-members',
    sort: 'order',
    limit: 200,
    depth: 1,
  })
  return res.docs
})

/** An event is listed while it is open and its last day has not ended. */
export function isUpcoming(event: Event, now = new Date()): boolean {
  if (event.status !== 'open') return false
  const last = new Date(event.endDate ?? event.startDate)
  // Keep it listed through the whole final day (US time zones).
  last.setUTCHours(last.getUTCHours() + 12)
  return last >= now
}

export const getAllEvents = cache(async (): Promise<Event[]> => {
  const res = await (await getClient()).find({
    collection: 'events',
    sort: 'startDate',
    limit: 200,
    depth: 1,
  })
  return res.docs
})

/** Upcoming open events, featured first, then by date. */
export const getUpcomingEvents = cache(async (): Promise<Event[]> => {
  const events = (await getAllEvents()).filter((e) => isUpcoming(e))
  return events.sort((a, b) => Number(b.featured) - Number(a.featured) || a.startDate.localeCompare(b.startDate))
})

export const getEvent = cache(async (slug: string): Promise<Event | null> => {
  const res = await (await getClient()).find({
    collection: 'events',
    where: { slug: { equals: slug } },
    limit: 1,
    depth: 1,
  })
  return res.docs[0] ?? null
})

/** Upload fields are an id at depth 0 and a Media doc at depth >= 1. */
export function asMedia(value: number | Media | null | undefined): Media | null {
  return value && typeof value === 'object' && value.url ? value : null
}

export const typeLabel: Record<ProgramType, string> = {
  retreats: 'Retreat',
  seminars: 'Seminar',
  adventures: 'Adventure',
  community: 'Community',
}

const TZ = 'America/Chicago'

/** "27" / "Dec 2026" for the compact row's date block. */
export function dateBlock(iso: string) {
  const d = new Date(iso)
  return {
    day: new Intl.DateTimeFormat('en-US', { day: 'numeric', timeZone: TZ }).format(d),
    month: new Intl.DateTimeFormat('en-US', { month: 'short', year: 'numeric', timeZone: TZ }).format(d),
  }
}

/** The event's display date: the editor's text, or one built from the dates. */
export function whenText(event: Event): string {
  if (event.timeText) return event.timeText
  const fmt = new Intl.DateTimeFormat('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: TZ })
  const start = new Date(event.startDate)
  if (!event.endDate) return fmt.format(start)
  return fmt.formatRange(start, new Date(event.endDate))
}

/** Split "First sentence. The rest." into its headline and remainder. */
export function splitLead(text: string | null | undefined): [string, string] {
  if (!text) return ['', '']
  const m = text.match(/^(.+?[.?!])\s+(.+)$/s)
  return m ? [m[1], m[2]] : [text, '']
}
