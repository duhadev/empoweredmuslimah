import Link from 'next/link'

import { ArrowIcon } from '@/components/Icons'
import { emOpen } from '@/lib/motion-head'

/**
 * 404 for (frontend) routes that call notFound() (an unknown program or event slug).
 * Motion (spec §4.14): the header settles; the links follow in the same opener sequence.
 */
export default function NotFound() {
  return (
    <section
      className="emma-band--blush px-[var(--gutter)] pt-[clamp(56px,7vw,104px)] pb-[clamp(72px,9vw,128px)]"
      aria-labelledby="nf-title"
    >
      <div className="emma-container flex flex-col items-center text-center">
        <p className="emma-eyebrow emma-eyebrow--center" {...emOpen(0, 'fade')}>
          Page Not Found
        </p>
        <h1 className="emma-display-l mb-6" id="nf-title" {...emOpen(1)}>
          We could not find that page
        </h1>
        <p className="emma-lead mb-10 max-w-[560px]" {...emOpen(2)}>
          It may have moved, or the event may have ended. These will take you somewhere useful.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-4" {...emOpen(3)}>
          <Link className="emma-btn emma-btn--primary emma-btn--lg" href="/">
            Back to Home
          </Link>
          <Link className="emma-link" href="/events">
            <span>Upcoming Events</span>
            <ArrowIcon />
          </Link>
        </div>
      </div>
    </section>
  )
}
