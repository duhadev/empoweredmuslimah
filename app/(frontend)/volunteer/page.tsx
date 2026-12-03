import type { Metadata } from 'next'
import Image from 'next/image'

import { MoreWays } from '@/components/Bands'
import { ExternalIcon } from '@/components/Icons'
import { asMedia, getPrograms, getSiteContent } from '@/lib/payload'

export const metadata: Metadata = { title: 'Volunteer' }

export default async function VolunteerPage() {
  const [{ support }, programs] = await Promise.all([getSiteContent(), getPrograms()])
  const image = asMedia(programs.find((p) => p.slug === 'seminars')?.image ?? programs[0]?.image)

  return (
    <>
      <section className="emma-band--blush emma-section emma-section--lg" aria-labelledby="vol-title">
        <div className="emma-container flex flex-wrap items-center gap-x-28 gap-y-14 max-[1100px]:gap-x-16">
          <div className="min-w-0 max-w-[640px] flex-[999_1_520px]">
            <p className="emma-eyebrow">Support EMMA</p>
            <h1 className="emma-display-l mb-7" id="vol-title">
              Volunteer
            </h1>
            <p className="emma-lead mb-10">{support.volunteerLead}</p>
            {support.volunteerUrl ? (
              <>
                <a
                  className="emma-btn emma-btn--primary emma-btn--lg max-[599px]:w-full"
                  href={support.volunteerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Volunteer With EMMA (opens the form in a new tab)"
                >
                  Volunteer With EMMA <ExternalIcon />
                </a>
                <p className="mt-4 mb-0 text-[15px]">The form opens on LaunchGood.</p>
              </>
            ) : (
              <span className="emma-btn emma-btn--primary emma-btn--lg max-[599px]:w-full" aria-disabled="true">
                Volunteer Form Opening Soon
              </span>
            )}
          </div>
          <div className="relative mx-auto w-full max-w-[420px] flex-[1_1_320px] max-[599px]:max-w-[320px]">
            {image?.url && (
              <div className="emma-photo aspect-[4/5]">
                <Image src={image.url} alt={image.alt} fill sizes="(max-width: 599px) 320px, 420px" style={{ objectPosition: '50% 35%' }} />
              </div>
            )}
            {/* eslint-disable-next-line @next/next/no-img-element -- decorative vector */}
            <img
              className="emma-sprig absolute -bottom-6 -left-[52px] w-[130px] max-[599px]:-left-5 max-[599px]:w-24"
              src="/brand/emma-sprig.svg"
              alt=""
            />
          </div>
        </div>
      </section>

      <MoreWays
        cards={[
          { title: 'Donate', text: support.donateLead ?? '', href: '/donate', cta: 'Donate' },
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
