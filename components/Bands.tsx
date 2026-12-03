import Image from 'next/image'
import Link from 'next/link'

import type { Media } from '@/payload-types'
import { splitLead } from '@/lib/payload'

import { ArrowIcon, InstagramIcon } from './Icons'

/** Blush "Stay Connected" band: statement + WhatsApp button (+ Instagram on home). */
export function StayConnectedBand({
  lead,
  instagramUrl,
  instagramHandle,
  full = false,
}: {
  lead?: string | null
  instagramUrl?: string | null
  instagramHandle?: string | null
  /** Home version: Instagram link and the mark beside the copy. */
  full?: boolean
}) {
  const statement = lead || 'Our events fill quickly. Join the WhatsApp group to hear about registration the moment it opens.'
  if (!full) {
    return (
      <section className="emma-band--blush emma-section" aria-labelledby="connect-title">
        <div className="emma-container flex flex-wrap items-center justify-between gap-x-16 gap-y-8">
          <div className="min-w-0 max-w-[720px] flex-[999_1_520px]" data-em-reveal="fade-up">
            <p className="emma-eyebrow emma-eyebrow--green" id="connect-title">
              Stay Connected
            </p>
            <p className="emma-statement">{statement}</p>
          </div>
          <Link className="emma-btn emma-btn--green emma-btn--lg" href="/stay-connected" data-em-reveal="fade-up">
            Join Our WhatsApp Group
          </Link>
        </div>
      </section>
    )
  }
  return (
    <section className="emma-band--blush emma-section" aria-labelledby="connect-title">
      <div className="emma-container flex flex-wrap items-center justify-between gap-x-16 gap-y-10 max-[599px]:text-center">
        <div className="min-w-0 max-w-[720px] flex-[999_1_520px]">
          <div data-em-reveal="fade-up">
            <p className="emma-eyebrow emma-eyebrow--green" id="connect-title">
              Stay Connected
            </p>
            <p className="emma-statement mb-8">{statement}</p>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-4 max-[599px]:justify-center" data-em-reveal="fade-up">
            <Link className="emma-btn emma-btn--green emma-btn--lg max-[599px]:w-full" href="/stay-connected">
              Join Our WhatsApp Group
            </Link>
            {instagramUrl && (
              <a className="emma-link" href={instagramUrl} target="_blank" rel="noopener noreferrer">
                <span>Follow {instagramHandle || 'us on Instagram'}</span>
                <InstagramIcon />
              </a>
            )}
          </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element -- decorative vector */}
        <img
          src="/brand/emma-mark.svg"
          alt=""
          className="mx-auto h-auto w-[220px] flex-none max-[599px]:order-first max-[599px]:w-[120px]"
          data-em-reveal="fade"
        />
      </div>
    </section>
  )
}

/** Dark "Support EMMA" band with the arch window (home). */
export function SupportBand({ lead, image }: { lead?: string | null; image: Media | null }) {
  const [headline, rest] = splitLead(lead)
  return (
    <section
      className="emma-band--dark emma-on-dark emma-section emma-section--lg relative overflow-hidden"
      aria-labelledby="give-title"
    >
      <div className="emma-container flex flex-wrap items-center gap-x-24 gap-y-14">
        <div className="relative mx-auto flex-[0_1_300px] px-[14px] pt-[14px] max-[599px]:w-[200px] max-[599px]:flex-none">
          <div className="emma-arch emma-arch--tall emma-arch--outline emma-arch--outline-light">
            {/* Arch window wipes up from the bottom (`clip`, ≤ 2 per viewport); its photo settles. */}
            <div className="emma-arch__win" data-em-reveal="clip" data-em-media>
              {image?.url && (
                <Image src={image.url} alt="" fill sizes="300px" style={{ objectPosition: '30% 50%' }} />
              )}
            </div>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element -- decorative vector */}
          <img
            className="emma-sprig absolute -bottom-6 -left-14 w-[140px] max-[599px]:-left-10 max-[599px]:w-24"
            src="/brand/emma-sprig-on-dark.svg"
            alt=""
            data-em-reveal="fade"
            data-em-reveal-delay="300"
          />
        </div>
        {/* Copy is one group, 150 ms after the arch. */}
        <div className="min-w-0 max-w-[680px] flex-[999_1_460px]" data-em-reveal="fade-up" data-em-reveal-delay="150">
          <p className="emma-eyebrow emma-eyebrow--light">Support EMMA</p>
          <h2 className="emma-display-m mb-6" id="give-title">
            {headline || 'Your gift funds retreats, seminars and adventures for Muslim women.'}
          </h2>
          {rest && <p className="mb-9 max-w-[520px] text-lg">{rest}</p>}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link className="emma-btn emma-btn--light emma-btn--lg max-[599px]:w-full" href="/donate">
              Donate
            </Link>
            <Link className="emma-link emma-link--light" href="/volunteer">
              <span>Volunteer With EMMA</span>
              <ArrowIcon />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

/** "More Ways to Support" pair of cards (Volunteer and Donate pages). */
export function MoreWays({
  cards,
  tone = 'white',
}: {
  cards: { title: string; text: string; href: string; cta: string }[]
  tone?: 'white' | 'bg'
}) {
  return (
    <section
      className={`emma-section ${tone === 'bg' ? 'border-t border-rule bg-white' : ''}`}
      aria-labelledby="more-title"
    >
      <div className="emma-container max-w-[1040px]">
        <h2 className="emma-h2 mb-12 text-center" id="more-title" data-em-reveal="fade-up">
          More Ways to Support
        </h2>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,360px),1fr))] gap-8" data-em-stagger="fade-up">
          {cards.map((card) => (
            <div key={card.href} className="emma-card" style={tone === 'bg' ? { background: 'var(--bg)' } : undefined}>
              <h3>{card.title}</h3>
              <p>{card.text}</p>
              <Link className="emma-link" href={card.href}>
                <span>{card.cta}</span>
                <ArrowIcon />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
