import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { StayConnectedBand } from '@/components/Bands'
import { ArrowIcon, ExternalIcon } from '@/components/Icons'
import { Photo } from '@/components/Photo'
import { RichText } from '@/components/RichText'
import { emOpen } from '@/lib/motion-head'
import { asMedia, getAllEvents, getEvent, getSiteContent, isUpcoming, typeLabel } from '@/lib/payload'

export const revalidate = 3600

export async function generateStaticParams() {
  return (await getAllEvents()).map((e) => ({ slug: e.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const event = await getEvent((await params).slug)
  return event ? { title: event.title, description: event.summary ?? undefined } : {}
}

export default async function EventPage({ params }: { params: Promise<{ slug: string }> }) {
  const event = await getEvent((await params).slug)
  if (!event) notFound()
  const { support } = await getSiteContent()

  const label = typeLabel[event.programType]
  const open = isUpcoming(event)
  const details = event.details ?? []

  return (
    <>
      <section
        className="emma-band--blush px-[var(--gutter)] pt-[clamp(48px,6vw,80px)] pb-[clamp(48px,6vw,72px)]"
        aria-labelledby="event-title"
      >
        <div className="emma-container">
          {/* Page header settles: crumbs → tag/eyebrow → H1 → subtitle (motion spec §4.1). */}
          <nav aria-label="Breadcrumb" className="mb-8 font-subheading text-[15px] text-text" {...emOpen(0)}>
            <Link href="/events" className="text-text">
              Events
            </Link>
            <span aria-hidden="true" className="mx-2">
              /
            </span>
            <span>{event.title}</span>
          </nav>
          <div className="mb-5 flex flex-wrap items-center gap-x-4 gap-y-3" {...emOpen(1)}>
            <span className={`emma-tag emma-tag--${event.programType} bg-white`}>{label}</span>
            {event.eyebrow && <span className="emma-eyebrow m-0">{event.eyebrow}</span>}
          </div>
          <h1 className="emma-display-l mb-3" id="event-title" {...emOpen(2)}>
            {event.title}
          </h1>
          {event.subtitle && (
            <p className="m-0 font-heading text-[clamp(22px,2.2vw,28px)] text-dark" {...emOpen(3)}>
              {event.subtitle}
            </p>
          )}
        </div>
      </section>

      <section className="emma-section" aria-label={`About this ${label.toLowerCase()}`}>
        <div className="emma-container flex flex-wrap items-start gap-x-28 gap-y-14 max-[1100px]:gap-x-16">
          <div className="relative mx-auto w-full max-w-[460px] flex-[1_1_360px] px-[14px] pt-[14px] max-[599px]:max-w-[320px]">
            {/* Likely the LCP: eager, never opacity-hidden; the photo only settles from 1.04. */}
            <Photo
              media={asMedia(event.image)}
              className="emma-photo aspect-[4/5]"
              phClassName="emma-photo--ph"
              sizes="(max-width: 599px) 320px, 460px"
              label={`${label} photo coming soon`}
              priority
              attrs={{ 'data-em-open': 'media' }}
              style={{ ['--em-o' as string]: 2 }}
            />
            {/* eslint-disable-next-line @next/next/no-img-element -- decorative vector */}
            <img
              className="emma-sprig absolute -bottom-[26px] -left-[60px] w-[150px] max-[599px]:-left-6 max-[599px]:w-28"
              src="/brand/emma-sprig-on-light.svg"
              alt=""
              {...emOpen(7, 'fade')}
            />
          </div>

          <div className="min-w-0 max-w-[640px] flex-[999_1_520px]">
            {event.summary && (
              <p className="emma-statement mb-8" {...emOpen(4)}>
                {event.summary}
              </p>
            )}
            <div className="emma-prose mb-12 text-lg leading-[1.7]">
              <RichText data={event.body} />
            </div>

            {details.length > 0 && (
              <>
                <h2 className="emma-eyebrow mb-2" data-em-reveal="fade">
                  {label} Details
                </h2>
                <dl className="emma-details mb-8" data-em-reveal="fade-up">
                  {details.map((d) => (
                    <div key={d.id ?? d.label}>
                      <dt>{d.label}</dt>
                      <dd>{d.value}</dd>
                    </div>
                  ))}
                </dl>
              </>
            )}

            {open && event.spotsText && (
              <p className="emma-spots mb-10 text-base" data-em-reveal="fade">
                {event.spotsText}
              </p>
            )}

            {event.audience && (
              <div className="mb-10 rounded-lg bg-blush-soft px-8 py-7 max-[599px]:px-5" data-em-reveal="fade-up">
                <h2 className="emma-eyebrow emma-eyebrow--green mb-3">Who It&apos;s For</h2>
                <p className="m-0">{event.audience}</p>
              </div>
            )}

            {event.note && (
              <p className="mb-10 text-[15px] text-text-light" data-em-reveal="fade">
                {event.note}
              </p>
            )}

            {/* The primary CTA may sit in the first viewport: settle only, never hidden (§5.4). */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-4" data-em-reveal="settle">
              {open && event.registerUrl ? (
                <a
                  className="emma-btn emma-btn--primary emma-btn--lg max-[599px]:w-full"
                  href={event.registerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${event.registerLabel || 'Register'} (opens in a new tab)`}
                >
                  {event.registerLabel || 'Register'} <ExternalIcon />
                </a>
              ) : (
                <span className="emma-btn emma-btn--primary emma-btn--lg max-[599px]:w-full" aria-disabled="true">
                  {open ? 'Registration Opening Soon' : 'Registration Closed'}
                </span>
              )}
              <Link className="emma-link" href="/events">
                <span>All Events</span>
                <ArrowIcon />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <StayConnectedBand lead={support.stayConnectedLead} />
    </>
  )
}
