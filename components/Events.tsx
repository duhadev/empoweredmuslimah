import Link from 'next/link'

import type { Event } from '@/payload-types'
import { emOpen } from '@/lib/motion-head'
import { asMedia, dateBlock, typeLabel, whenText } from '@/lib/payload'

import { ExternalIcon } from './Icons'
import { Photo } from './Photo'

const tagClass = (type: Event['programType']) => `emma-tag emma-tag--${type}`

/**
 * C2 featured card: photo left, dark panel right with the sprig.
 * Motion: below the fold the card fades up and its photo settles (`data-em-media`, lazy fade);
 * as the first-viewport lead of /events it only settles (CSS opener) and its photo is eager (LCP).
 */
export function EventFeature({
  event,
  eyebrowPrefix,
  headingLevel = 'h3',
  lead = false,
}: {
  event: Event
  /** "Featured" on home; the program type on the Events page. */
  eyebrowPrefix: string
  headingLevel?: 'h2' | 'h3'
  /** First thing in the viewport (Events page): never opacity-hidden, photo loads eagerly. */
  lead?: boolean
}) {
  const Heading = headingLevel
  const href = `/events/${event.slug}`
  const label = typeLabel[event.programType]
  const factLine = [event.speaker, event.priceText].filter(Boolean).join(' · ')
  return (
    <article className="emma-feature" {...(lead ? emOpen(3) : { 'data-em-reveal': 'fade-up' })}>
      <Photo
        media={asMedia(event.image)}
        className="emma-feature__media"
        sizes="(max-width: 899px) 100vw, 55vw"
        label={`${label} photo coming soon`}
        priority={lead}
        attrs={{ 'data-em-media': '' }}
      />
      <div className="emma-feature__body emma-on-dark">
        {/* eslint-disable-next-line @next/next/no-img-element -- decorative vector */}
        <img
          className="emma-feature__sprig"
          src="/brand/emma-sprig-on-dark.svg"
          alt=""
          {...(lead ? emOpen(7, 'fade') : { 'data-em-reveal': 'fade', 'data-em-reveal-delay': '300' })}
        />
        <p className="emma-eyebrow emma-eyebrow--light">
          {[eyebrowPrefix, event.eyebrow].filter(Boolean).join(' · ')}
        </p>
        <Heading className="emma-feature__title">
          <Link href={href}>{event.title}</Link>
        </Heading>
        {event.subtitle && <p className="emma-feature__place">{event.subtitle}</p>}
        {event.summary && <p className="mb-6">{event.summary}</p>}
        <p className="mb-1.5">{[whenText(event), event.location].filter(Boolean).join(' · ')}</p>
        {factLine && <p className="mb-1.5">{factLine}</p>}
        {event.spotsText ? <p className="emma-feature__spots">{event.spotsText}</p> : <div className="mb-8" />}
        <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
          <Link className="emma-btn emma-btn--light max-[599px]:w-full" href={href} aria-label={`View details: ${event.title}`}>
            View Details
          </Link>
          {event.registerUrl && (
            <a
              className="emma-link emma-link--light"
              href={event.registerUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${event.registerLabel || 'Register'} (opens in a new tab)`}
            >
              <span>{event.registerLabel || 'Register'}</span>
              <ExternalIcon />
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

/** C2 compact row: date block, tag, title, one meta line, one button. */
export function EventRow({
  event,
  headingLevel = 'h3',
  buttonVariant = 'secondary',
}: {
  event: Event
  headingLevel?: 'h2' | 'h3'
  buttonVariant?: 'primary' | 'secondary'
}) {
  const Heading = headingLevel
  const { day, month } = dateBlock(event.startDate)
  const href = `/events/${event.slug}`
  return (
    <article className="emma-event-row" data-em-reveal="fade-up">
      <p className="emma-event-row__date">
        <span className="emma-event-row__day">{day}</span> <span className="emma-event-row__mon">{month}</span>
      </p>
      <div>
        <span className={tagClass(event.programType)}>{typeLabel[event.programType]}</span>
        <Heading className="emma-event-row__title">
          <Link href={href}>{event.title}</Link>
        </Heading>
        <p className="emma-event-row__meta">
          {[whenText(event), event.location, event.priceText].filter(Boolean).join(' · ')}
        </p>
        {event.spotsText && <p className="emma-spots mt-2.5 mb-0">{event.spotsText}</p>}
      </div>
      <Link className={`emma-btn emma-btn--${buttonVariant}`} href={href} aria-label={`View details: ${event.title}`}>
        View Details
      </Link>
    </article>
  )
}

/** C2 list: the first event large, the rest as compact rows (rows fade up, 50 ms stagger). */
export function EventList({
  events,
  featurePrefix,
  headingLevel = 'h3',
  lead = false,
}: {
  events: Event[]
  featurePrefix?: string
  headingLevel?: 'h2' | 'h3'
  /** The list opens the page (Events): see EventFeature `lead`. */
  lead?: boolean
}) {
  const [first, ...rest] = events
  if (!first) return null
  return (
    <div className="flex flex-col gap-6">
      <EventFeature
        event={first}
        eyebrowPrefix={featurePrefix ?? typeLabel[first.programType]}
        headingLevel={headingLevel}
        lead={lead}
      />
      {rest.map((event) => (
        <EventRow key={event.id} event={event} headingLevel={headingLevel} />
      ))}
    </div>
  )
}

/** Shown when no event of a program is open. */
export function EventsEmpty({ program }: { program?: string }) {
  return (
    <div className="emma-empty" data-em-reveal="fade-up">
      {/* eslint-disable-next-line @next/next/no-img-element -- decorative vector */}
      <img src="/brand/emma-sprig-on-light.svg" alt="" width={96} height={155} className="h-auto w-24" />
      {program && <p className="emma-eyebrow emma-eyebrow--center emma-eyebrow--green mt-2 mb-0">{program}</p>}
      <p className="text-lg">
        Nothing is open for registration right now. Join our WhatsApp group to hear first when the next one opens.
      </p>
      <Link className="emma-btn emma-btn--green" href="/stay-connected">
        Join Our WhatsApp Group
      </Link>
    </div>
  )
}
