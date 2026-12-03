import Image from 'next/image'
import Link from 'next/link'

import { StayConnectedBand, SupportBand } from '@/components/Bands'
import { EventList } from '@/components/Events'
import { ArrowIcon } from '@/components/Icons'
import WhatWeDo, { type CollagePhoto, type WhatWeDoProgram } from '@/components/WhatWeDo'
import { firstParagraphText, firstSentence } from '@/lib/lexical'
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
            <p className="emma-eyebrow">Empowered Muslimah</p>
            <h1 className="emma-hero__title" id="hero-title">
              {home.hero.heading}
            </h1>
            <p className="emma-hero__lead">{home.hero.subheading}</p>
            <div className="emma-hero__actions">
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
            <div className="emma-arch emma-arch--tall emma-arch--outline emma-arch--reveal">
              <div className="emma-arch__win">
                {heroImage?.url && (
                  <Image
                    src={heroImage.url}
                    alt={heroImage.alt}
                    fill
                    priority
                    sizes="(max-width: 899px) 78vw, 460px"
                    style={{ objectPosition: '38% 50%' }}
                  />
                )}
              </div>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element -- decorative vector */}
            <img className="emma-sprig emma-hero__sprig" src="/brand/emma-sprig-on-light.svg" alt="" />
          </div>
        </div>
      </section>

      <WhatWeDo statement={home.intro.text} programs={wwd} />

      {events.length > 0 && (
        <section className="emma-section border-t border-rule bg-white" aria-labelledby="events-title">
          <div className="emma-container">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
              <div>
                <p className="emma-eyebrow">Events</p>
                <h2 className="emma-h2" id="events-title">
                  Upcoming Events
                </h2>
              </div>
              <Link className="emma-link" href="/events">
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
