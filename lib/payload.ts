import config from '@payload-config'
import { getPayload } from 'payload'
import { cache } from 'react'

import type { Media } from '@/payload-types'

/** One fetch of both globals per request, shared by layout and page. */
export const getSiteContent = cache(async () => {
  const payload = await getPayload({ config })
  const [home, settings] = await Promise.all([
    payload.findGlobal({ slug: 'home-page', depth: 1 }),
    payload.findGlobal({ slug: 'site-settings' }),
  ])
  return { home, settings }
})

/** Upload fields are an id at depth 0 and a Media doc at depth >= 1. */
export function asMedia(value: number | Media | null | undefined): Media | null {
  return value && typeof value === 'object' ? value : null
}
