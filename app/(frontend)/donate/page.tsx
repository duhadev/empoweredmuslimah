import type { Metadata } from 'next'
import Image from 'next/image'

import { MoreWays } from '@/components/Bands'
import { ExternalIcon } from '@/components/Icons'
import { emOpen } from '@/lib/motion-head'
import { asMedia, getSiteContent, splitLead } from '@/lib/payload'

export const metadata: Metadata = { title: 'Donate' }

export default async function DonatePage() {
  const { home, support } = await getSiteContent()
  const image = asMedia(home.hero.backgroundImage)
  const [headline, rest] = splitLead(support.donateLead)

  return (
    <>
      <section
        className="emma-band--dark emma-on-dark emma-section emma-section--lg relative overflow-hidden"
        aria-labelledby="donate-title"
      >
        <div className="emma-container flex flex-wrap items-center gap-x-28 gap-y-16 max-[1100px]:gap-x-16">
          <div className="min-w-0 max-w-[660px] flex-[999_1_520px]">
            <p className="emma-eyebrow emma-eyebrow--light" {...emOpen(0, 'fade')}>
              Support EMMA
            </p>
            <h1 className="emma-display-l mb-7" id="donate-title" {...emOpen(1)}>
              Donate
            </h1>
            <p className="mb-5 font-heading text-[clamp(24px,2.4vw,30px)] leading-[1.4]" {...emOpen(2)}>
              {headline}
            </p>
            {rest && (
              <p className="mb-10 text-lg" {...emOpen(3)}>
                {rest}
              </p>
            )}
            {support.donateUrl ? (
              <a
                {...emOpen(4)}
                className="emma-btn emma-btn--light emma-btn--lg max-[599px]:w-full"
                href={support.donateUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Donate (opens our donation page in a new tab)"
              >
                Donate <ExternalIcon />
              </a>
            ) : (
              <span className="emma-btn emma-btn--light emma-btn--lg" aria-disabled="true" {...emOpen(4)}>
                Donation Page Opening Soon
              </span>
            )}
          </div>
          <div className="relative mx-auto w-full max-w-[400px] flex-[1_1_320px] px-[14px] pt-[14px] max-[599px]:max-w-[260px]">
            {/* First viewport and the likely LCP: the arch never clips in here, its photo only settles. */}
            <div className="emma-arch emma-arch--tall emma-arch--outline emma-arch--outline-light">
              <div className="emma-arch__win" {...emOpen(1, 'media')}>
                {image?.url && (
                  <Image
                    src={image.url}
                    alt={image.alt}
                    fill
                    priority
                    sizes="(max-width: 599px) 260px, 400px"
                    style={{ objectPosition: '38% 50%' }}
                  />
                )}
              </div>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element -- decorative vector */}
            <img
              className="emma-sprig absolute -bottom-[26px] -left-[60px] w-[150px] max-[599px]:-left-6 max-[599px]:w-24"
              src="/brand/emma-sprig-on-dark.svg"
              alt=""
              {...emOpen(6, 'fade')}
            />
          </div>
        </div>
      </section>

      <section className="emma-section" aria-labelledby="tax-title">
        <div className="emma-container grid max-w-[1040px] grid-cols-[repeat(auto-fit,minmax(min(100%,420px),1fr))] items-start gap-x-16 gap-y-10">
          <div data-em-reveal="fade-up">
            <p className="emma-eyebrow">Tax Information</p>
            <h2 className="emma-h2 mb-5" id="tax-title">
              A Registered 501(c)(3)
            </h2>
            <p className="m-0">
              EMMA Foundation is a registered 501(c)(3) nonprofit, and donations are tax-deductible.
            </p>
          </div>
          <dl
            data-em-reveal="fade-up"
            data-em-reveal-delay="150"
            className="emma-details rounded-lg border border-rule bg-white px-7 py-2 max-[599px]:px-5 [&>div:first-child]:border-t-0 [&>div:last-child]:border-b-0">
            <div>
              <dt>Name</dt>
              <dd>EMMA Foundation</dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd>501(c)(3) nonprofit</dd>
            </div>
            <div>
              <dt>EIN</dt>
              <dd>{support.ein || '[EIN]'}</dd>
            </div>
          </dl>
        </div>
      </section>

      <MoreWays
        tone="bg"
        cards={[
          {
            title: 'Volunteer',
            text: support.volunteerLead ?? '',
            href: '/volunteer',
            cta: 'Volunteer With EMMA',
          },
          {
            title: 'Stay Connected',
            text: support.stayConnectedLead ?? '',
            href: '/stay-connected',
            cta: 'Join Our WhatsApp Group',
          },
        ]}
      />
    </>
  )
}
