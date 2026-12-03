import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

import { RichText } from '@/components/RichText'
import { emOpen } from '@/lib/motion-head'
import { asMedia, getFaq, getSiteContent, splitLead } from '@/lib/payload'

export const metadata: Metadata = { title: 'FAQ' }

export default async function FaqPage() {
  const [faq, { home, support }] = await Promise.all([getFaq(), getSiteContent()])
  const image = asMedia(home.hero.backgroundImage)
  const [giveHeadline] = splitLead(support.donateLead)
  const tokens = { '[EIN]': support.ein || '[EIN]' }

  return (
    <>
      <section className="emma-section emma-section--lg" aria-labelledby="faq-title">
        <div className="emma-container flex flex-wrap items-start gap-x-24 gap-y-12">
          <div className="relative max-w-[360px] flex-[1_1_300px]">
            <p className="emma-eyebrow" {...emOpen(0, 'fade')}>
              Questions
            </p>
            <h1 className="emma-display-l mb-10" id="faq-title" {...emOpen(1)}>
              FAQ
            </h1>
            {image?.url && (
              <div className="relative w-[220px] px-[14px] pt-[14px] max-[699px]:hidden" aria-hidden="true">
                <div className="emma-photo aspect-[3/4]" {...emOpen(2, 'media')}>
                  <Image src={image.url} alt="" fill sizes="220px" style={{ objectPosition: '38% 50%' }} />
                </div>
                {/* eslint-disable-next-line @next/next/no-img-element -- decorative vector */}
                <img
                  className="emma-sprig absolute -right-[50px] -bottom-5 w-[110px]"
                  src="/brand/emma-sprig-on-light.svg"
                  alt=""
                  {...emOpen(6, 'fade')}
                />
              </div>
            )}
          </div>

          <div className="min-w-0 max-w-[780px] flex-[999_1_560px]">
            {/* The questions open the page (first viewport, LCP zone): they settle in sequence and are
                never opacity-hidden. Accordion motion: motion.css (§4.9). */}
            {(faq.items ?? []).map((item, i) => (
              <details
                key={item.id ?? i}
                className="emma-faq"
                open={i === 0}
                data-em-initial={i === 0 ? '' : undefined}
                {...emOpen(i + 1)}
              >
                <summary>
                  {item.question}
                  <span className="emma-faq__icon" aria-hidden="true" />
                </summary>
                <div className="emma-faq__a">
                  <RichText data={item.answer} tokens={tokens} />
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="emma-band--dark emma-on-dark emma-section" aria-labelledby="give-title">
        <div className="emma-container flex flex-wrap items-center justify-between gap-x-16 gap-y-8">
          <div className="min-w-0 max-w-[720px] flex-[999_1_520px]" data-em-reveal="fade-up">
            <p className="emma-eyebrow emma-eyebrow--light">Support EMMA</p>
            <h2 className="emma-display-m" id="give-title">
              {giveHeadline || 'Your gift funds retreats, seminars and adventures for Muslim women.'}
            </h2>
          </div>
          <Link
            className="emma-btn emma-btn--light emma-btn--lg max-[599px]:w-full"
            href="/donate"
            data-em-reveal="fade-up"
            data-em-reveal-delay="150"
          >
            Donate
          </Link>
        </div>
      </section>
    </>
  )
}
