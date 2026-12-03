import Image from 'next/image'
import Link from 'next/link'

import { StayConnectedBand, SupportBand } from '@/components/Bands'
import { EventList } from '@/components/Events'
import { ArrowIcon } from '@/components/Icons'
import WhatWeDo, { type CollagePhoto, type WhatWeDoProgram } from '@/components/WhatWeDo'
import { firstParagraphText, firstSentence } from '@/lib/lexical'
import { emOpen } from '@/lib/motion-head'
import { asMedia, getPrograms, getSiteContent, getUpcomingEvents } from '@/lib/payload'
import type { Media } from '@/payload-types'

// Re-render hourly so events drop off once they have ended.
export const revalidate = 3600

const photo = (m: Media | null): CollagePhoto => (m?.url ? { url: m.url, alt: m.alt } : null)

export default async function Home() {
  const [{ home, support }, programs, events] = await Promise.all([
    getSiteContent(),
    getPrograms(),
    getUpcomingEvents(),
  ])
  const heroImage = asMedia(home.hero.backgroundImage)

  const wwd: WhatWeDoProgram[] = programs.map((p) => {
    const extra = (p.collageImages ?? []).map((m) => asMedia(m))
    return {
      slug: p.slug!,
      title: p.heading,
      navLabel: p.navLabel,
      kick: p.eyebrow,
      teaser: firstSentence(firstParagraphText(p.body)),
      photos: [photo(asMedia(p.image)), photo(extra[0] ?? null), photo(extra[1] ?? null)],
    }
  })

  return (
    <>
      <section className="emma-hero" aria-labelledby="hero-title">
        <div className="emma-hero__inner">
          <div>
            {/* Hero choreography (motion spec §4.2): CSS openers at first paint; the headline, lede and
                CTA only settle (transform), never opacity-hidden; the arch image is eager and settles. */}
            <p className="emma-eyebrow" {...emOpen(0, 'fade')}>
              Empowered Muslimah
            </p>
            <h1 className="emma-hero__title" id="hero-title" {...emOpen(1)}>
              {home.hero.heading}
            </h1>
            <p className="emma-hero__lead" {...emOpen(2)}>
              {home.hero.subheading}
            </p>
            <div className="emma-hero__actions" {...emOpen(3)}>
              <Link className="emma-btn emma-btn--primary emma-btn--lg max-[599px]:w-full" href="/donate">
                {home.hero.donateLabel}
              </Link>
              <a className="emma-link max-[599px]:mx-auto" href="#programs">
                <span>Our Programs</span>
                <ArrowIcon />
              </a>
            </div>
          </div>
          <div className="emma-hero__media">
            <div className="emma-arch emma-arch--tall emma-arch--outline">
              <div className="emma-arch__win" data-em-parallax {...emOpen(1, 'media')}>
                {heroImage?.url && (
                  <div className="em-parallax-layer">
                    <Image
                      src={heroImage.url}
                      alt={heroImage.alt}
                      fill
                      priority
                      sizes="(max-width: 899px) 78vw, 460px"
                      style={{ objectPosition: '38% 50%' }}
                    />
                  </div>
                )}
              </div>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element -- decorative vector */}
            <img className="emma-sprig emma-hero__sprig" src="/brand/emma-sprig-on-light.svg" alt="" {...emOpen(6, 'fade')} />
          </div>
        </div>
      </section>

      <WhatWeDo statement={home.intro.text} programs={wwd} />

      {events.length > 0 && (
        <section className="emma-section border-t border-rule bg-white" aria-labelledby="events-title">
          <div className="emma-container">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
              <div>
                <p className="emma-eyebrow" data-em-reveal="fade">
                  Events
                </p>
                <h2 className="emma-h2" id="events-title" data-em-reveal="fade-up">
                  Upcoming Events
                </h2>
              </div>
              <Link className="emma-link" href="/events" data-em-reveal="fade">
                <span>View All Events</span>
                <ArrowIcon />
              </Link>
            </div>
            <EventList events={events.slice(0, 3)} featurePrefix="Featured" />
          </div>
        </section>
      )}

      <SupportBand lead={support.donateLead} image={asMedia(programs[0]?.image)} />
      <StayConnectedBand
        full
        lead={support.stayConnectedLead}
        instagramUrl={support.instagramUrl}
        instagramHandle={support.instagramHandle}
      />
    </>
  )
}
