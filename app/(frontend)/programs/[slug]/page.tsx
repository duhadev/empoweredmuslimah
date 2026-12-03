import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { StayConnectedBand } from '@/components/Bands'
import { EventRow, EventsEmpty } from '@/components/Events'
import { ArrowIcon } from '@/components/Icons'
import { RichText } from '@/components/RichText'
import { emOpen } from '@/lib/motion-head'
import { asMedia, getPrograms, getSiteContent, getUpcomingEvents } from '@/lib/payload'

export const revalidate = 3600

export async function generateStaticParams() {
  return (await getPrograms()).map((p) => ({ slug: p.slug! }))
}

async function findProgram(slug: string) {
  return (await getPrograms()).find((p) => p.slug === slug)
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const program = await findProgram((await params).slug)
  return program ? { title: program.heading } : {}
}

export default async function ProgramPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const program = await findProgram(slug)
  if (!program) notFound()

  const [{ support }, upcoming] = await Promise.all([getSiteContent(), getUpcomingEvents()])
  const events = upcoming.filter((e) => e.programType === slug)
  const image = asMedia(program.image)
  const outline = slug === 'adventures' ? ' emma-arch--outline-green' : ''

  return (
    <>
      <section className="emma-section emma-section--lg" aria-labelledby="program-title">
        <div className="emma-container flex flex-wrap items-center gap-x-28 gap-y-14 max-[1100px]:gap-x-16">
          <div className="relative mx-auto max-w-[480px] flex-[1_1_380px] px-[14px] pt-[14px] max-[599px]:max-w-[300px]">
            <div className={`emma-arch emma-arch--tall emma-arch--outline${outline}`}>
              <div className="emma-arch__win" {...emOpen(0, 'media')}>
                {image?.url && (
                  <Image
                    src={image.url}
                    alt={image.alt}
                    fill
                    priority
                    sizes="(max-width: 599px) 300px, 480px"
                    style={{ objectPosition: '30% 50%' }}
                  />
                )}
              </div>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element -- decorative vector */}
            <img
              className="emma-sprig absolute -right-16 -bottom-7 w-40 max-[599px]:-right-6 max-[599px]:w-28"
              src="/brand/emma-sprig-on-light.svg"
              alt=""
              {...emOpen(6, 'fade')}
            />
          </div>
          <div className="min-w-0 max-w-[620px] flex-[999_1_460px]">
            {/* Page header settles (crumbs → eyebrow → H1); the CMS body never animates. */}
            <nav aria-label="Breadcrumb" className="mb-7 font-subheading text-[15px] text-text-light" {...emOpen(0)}>
              <Link href="/" className="text-text-light">
                Home
              </Link>
              <span aria-hidden="true" className="mx-2">
                /
              </span>
              <span>Programs</span>
            </nav>
            {program.eyebrow && (
              <p className="emma-eyebrow" {...emOpen(1, 'fade')}>
                {program.eyebrow}
              </p>
            )}
            <h1 className="emma-display-l mb-8" id="program-title" {...emOpen(2)}>
              {program.heading}
            </h1>
            <div className="emma-prose mb-10 text-lg leading-[1.7]">
              <RichText data={program.body} />
            </div>
            <Link
              className="emma-btn emma-btn--primary emma-btn--lg max-[599px]:w-full"
              href={`/events?type=${slug}`}
              {...emOpen(3)}
            >
              {program.registrationLabel || 'Registration'}
            </Link>
          </div>
        </div>
      </section>

      <section className="emma-section border-t border-rule bg-white" aria-labelledby="open-title">
        <div className="emma-container max-w-[1040px]">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
            <div>
              <p className="emma-eyebrow" data-em-reveal="fade">
                {program.navLabel}
              </p>
              <h2 className="emma-h2" id="open-title" data-em-reveal="fade-up">
                Open for Registration
              </h2>
            </div>
            <Link className="emma-link" href="/events" data-em-reveal="fade">
              <span>View All Events</span>
              <ArrowIcon />
            </Link>
          </div>
          {events.length ? (
            <div className="flex flex-col gap-6">
              {events.map((event) => (
                <EventRow key={event.id} event={event} buttonVariant="primary" />
              ))}
            </div>
          ) : (
            <EventsEmpty />
          )}
        </div>
      </section>

      <StayConnectedBand lead={support.stayConnectedLead} />
    </>
  )
}
