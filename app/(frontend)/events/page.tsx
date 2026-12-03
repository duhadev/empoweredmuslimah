import type { Metadata } from 'next'

import { EventList, EventsEmpty } from '@/components/Events'
import EventsFilter from '@/components/EventsFilter'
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
          <p className="emma-eyebrow">Event Registration</p>
          <h1 className="emma-display-l mb-10" id="events-title">
            Events
          </h1>
          <EventsFilter options={options} current={current} />
        </div>
      </section>

      <section aria-label="Events list" className="px-[var(--gutter)] pt-14 pb-[clamp(72px,8vw,112px)]">
        <div className="emma-container" aria-live="polite">
          {events.length ? (
            <EventList events={events} headingLevel="h2" />
          ) : (
            <EventsEmpty program={selected?.label} />
          )}
        </div>
      </section>
    </>
  )
}
