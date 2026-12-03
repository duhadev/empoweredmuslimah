'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useLayoutEffect, useRef, useState } from 'react'

import { reveal, swap } from '@/lib/motion'

import { ArrowIcon } from './Icons'

export type CollagePhoto = { url: string; alt: string; position?: string } | null

export type WhatWeDoProgram = {
  slug: string
  title: string
  navLabel: string
  kick?: string | null
  teaser: string
  /** Exactly three slots: large, middle, small. null = grey placeholder. */
  photos: [CollagePhoto, CollagePhoto, CollagePhoto]
}

const slots = ['emma-collage__a', 'emma-collage__b', 'emma-collage__c'] as const
const sizes = ['(max-width: 899px) 60vw, 30vw', '(max-width: 899px) 40vw, 20vw', '(max-width: 899px) 35vw, 18vw']

/**
 * "What We Do" (board E4): a typographic program list beside a photo collage.
 * Hovering, focusing or clicking a program opens its line of text and swaps
 * the collage to its photos. On phones the collage stacks under the list.
 *
 * Motion (spec §4.3/§4.5): eyebrow fade → statement fade-up → hairline draws → rows fade stagger;
 * collage photos `media`. A program change re-keys the photo slots and plays swap() on them
 * (op .2→1 + 3px, --dur-base) instead of a second reveal.
 */
export default function WhatWeDo({ statement, programs }: { statement: string; programs: WhatWeDoProgram[] }) {
  const [active, setActive] = useState(programs[0]?.slug)
  const current = programs.find((p) => p.slug === active) ?? programs[0]
  const collage = useRef<HTMLDivElement>(null)
  const shown = useRef(current?.slug)

  // Before paint: mark the freshly keyed slots revealed (no second entrance), then crossfade them in.
  useLayoutEffect(() => {
    if (!current || shown.current === current.slug) return
    shown.current = current.slug
    const slots = collage.current?.querySelectorAll(':scope > [data-em-reveal]') ?? []
    reveal(slots)
    slots.forEach((slot) => swap(slot))
  }, [current])

  if (!current) return null

  return (
    <section className="emma-section emma-section--lg" id="programs" aria-labelledby="what-title">
      <div className="emma-container emma-programs">
        <div>
          <p className="emma-eyebrow" id="what-title" data-em-reveal="fade">
            What We Do
          </p>
          <p className="emma-programs__statement" data-em-reveal="fade-up">
            {statement}
          </p>
          <hr className="emma-hairline emma-hairline--primary" data-em-reveal="rule" data-em-reveal-delay="150" />
          <ul className="emma-programs__list" data-em-stagger="fade">
            {programs.map((program) => {
              const open = program.slug === current.slug
              return (
                <li key={program.slug} className="emma-programs__item">
                  <button
                    type="button"
                    className="emma-programs__toggle"
                    aria-expanded={open}
                    aria-controls={`panel-${program.slug}`}
                    onClick={() => setActive(program.slug)}
                    onMouseEnter={() => setActive(program.slug)}
                    onFocus={() => setActive(program.slug)}
                  >
                    {program.kick && <span className="emma-programs__kick">{program.kick}</span>}
                    <span className="emma-programs__title">{program.title}</span>
                  </button>
                  <div className="emma-programs__panel" id={`panel-${program.slug}`} hidden={!open}>
                    <p>{program.teaser}</p>
                    <Link className="emma-link" href={`/programs/${program.slug}`}>
                      <span>Explore {program.navLabel}</span>
                      <ArrowIcon />
                    </Link>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>

        <div className="emma-collage" role="group" aria-label={`${current.navLabel} photos`} ref={collage}>
          {current.photos.map((photo, i) =>
            photo ? (
              <div key={`${current.slug}-${i}`} className={slots[i]} data-em-reveal="media">
                <Image
                  src={photo.url}
                  alt={photo.alt}
                  fill
                  sizes={sizes[i]}
                  style={photo.position ? { objectPosition: photo.position } : undefined}
                />
              </div>
            ) : (
              <div
                key={`${current.slug}-${i}`}
                className={`${slots[i]} emma-collage__ph`}
                data-em-reveal="media"
                role="img"
                aria-label={`${current.navLabel} photo coming soon`}
              >
                Photo
              </div>
            ),
          )}
          {/* eslint-disable-next-line @next/next/no-img-element -- decorative vector */}
          <img className="emma-collage__sprig" src="/brand/emma-sprig-on-light.svg" alt="" data-em-reveal="fade" data-em-reveal-delay="300" />
        </div>
      </div>
    </section>
  )
}
