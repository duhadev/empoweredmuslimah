'use client'

/// <reference types="react/canary" />
import { usePathname } from 'next/navigation'
import { useEffect, ViewTransition } from 'react'

import { page } from '@/lib/motion'

/**
 * Motion host for every page (see "Motion" in CLAUDE.md):
 * - starts the motion runtime once React has hydrated the page (lib/motion.ts);
 * - page-to-page view transition (AbuOud motion spec §4.15): keyed by pathname, so a client
 *   navigation exits the old page and enters the new one. `?type=` filter changes keep the
 *   pathname and do not transition. Styles: `.em-page-out` / `.em-page-in` in motion.css.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  useEffect(page, [pathname])

  return (
    <ViewTransition key={pathname} enter="em-page-in" exit="em-page-out" default="none">
      <div className="em-page">{children}</div>
    </ViewTransition>
  )
}
