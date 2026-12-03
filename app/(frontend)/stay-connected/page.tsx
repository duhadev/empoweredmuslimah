import type { Metadata } from 'next'

import WhatsAppJoin from '@/components/WhatsAppJoin'
import { emOpen } from '@/lib/motion-head'
import { getSiteContent } from '@/lib/payload'

export const metadata: Metadata = { title: 'Stay Connected' }

export default async function StayConnectedPage() {
  const { support } = await getSiteContent()

  return (
    <section
      className="emma-band--blush px-[var(--gutter)] pt-[clamp(56px,7vw,104px)] pb-[clamp(72px,9vw,128px)]"
      aria-labelledby="sc-title"
    >
      <div className="emma-container flex flex-col items-center text-center">
        <p className="emma-eyebrow emma-eyebrow--center emma-eyebrow--green" {...emOpen(0, 'fade')}>
          Support EMMA
        </p>
        <h1 className="emma-display-l mb-14" id="sc-title" {...emOpen(1)}>
          Stay Connected
        </h1>

        <div
          className="emma-arch emma-arch--outline emma-arch--outline-green w-[min(100%,560px)]"
          data-em-open="settle"
          style={{ aspectRatio: 'auto', ['--em-o' as string]: 2 }}
        >
          <div className="emma-arch__win" style={{ background: 'var(--white)' }} />
          <div className="relative z-[1] flex flex-col items-center gap-6 px-[clamp(20px,6vw,56px)] pt-[clamp(150px,30vw,220px)] pb-14">
            {/* eslint-disable-next-line @next/next/no-img-element -- decorative vector */}
            <img
              className="emma-sprig absolute top-16 left-1/2 -ml-[46px] w-[92px] max-[599px]:top-12"
              src="/brand/emma-sprig-on-light.svg"
              alt=""
              {...emOpen(6, 'fade')}
            />
            <p className="emma-statement text-[clamp(22px,2.2vw,26px)]">{support.stayConnectedLead}</p>
            <WhatsAppJoin instagramUrl={support.instagramUrl} instagramHandle={support.instagramHandle} />
          </div>
        </div>
      </div>
    </section>
  )
}
