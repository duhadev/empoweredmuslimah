import type { Metadata } from 'next'

import { EventList, EventsEmpty } from '@/components/Events'
import EventsFilter from '@/components/EventsFilter'
import { emOpen } from '@/lib/motion-head'
import { getPrograms, getUpcomingEvents } from '@/lib/payload'

export const metadata: Metadata = { title: 'Events' }

export default async function EventsPage({ searchParams }: { searchParams: Promise<{ type?: string | string[] }> }) {
  const [{ type }, programs, upcoming] = await Promise.all([searchParams, getPrograms(), getUpcomingEvents()])
  const options = programs.map((p) => ({ label: p.navLabel, value: p.slug! }))
  const selected = typeof type === 'string' ? options.find((o) => o.value === type) : undefined
  const current = selected?.value ?? 'all'
  const events = selected ? upcoming.filter((e) => e.programType === selected.value) : upcoming

  return (
    <>
      <section
        className="emma-band--blush px-[var(--gutter)] pt-[clamp(56px,7vw,96px)] pb-12"
        aria-labelledby="events-title"
      >
        <div className="emma-container">
          <p className="emma-eyebrow" {...emOpen(0, 'fade')}>
            Event Registration
          </p>
          <h1 className="emma-display-l mb-10" id="events-title" {...emOpen(1)}>
            Events
          </h1>
          <div {...emOpen(2)}>
            <EventsFilter options={options} current={current} />
          </div>
        </div>
      </section>

      <section aria-label="Events list" className="px-[var(--gutter)] pt-14 pb-[clamp(72px,8vw,112px)]">
        {/* data-em-list: dims while a filter change is fetching; EventsFilter replays the rows' stagger. */}
        <div className="emma-container" aria-live="polite" data-em-list>
          {events.length ? (
            <EventList events={events} headingLevel="h2" lead />
          ) : (
            <EventsEmpty program={selected?.label} />
          )}
        </div>
      </section>
    </>
  )
}
