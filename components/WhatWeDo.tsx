'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'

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
 */
export default function WhatWeDo({ statement, programs }: { statement: string; programs: WhatWeDoProgram[] }) {
  const [active, setActive] = useState(programs[0]?.slug)
  const current = programs.find((p) => p.slug === active) ?? programs[0]
  if (!current) return null

  return (
    <section className="emma-section emma-section--lg" id="programs" aria-labelledby="what-title">
      <div className="emma-container emma-programs">
        <div>
          <p className="emma-eyebrow" id="what-title">
            What We Do
          </p>
          <p className="emma-programs__statement">{statement}</p>
          <ul className="emma-programs__list">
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

        <div className="emma-collage" role="group" aria-label={`${current.navLabel} photos`} key={current.slug}>
          {current.photos.map((photo, i) =>
            photo ? (
              <div key={i} className={slots[i]}>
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
                key={i}
                className={`${slots[i]} emma-collage__ph`}
                role="img"
                aria-label={`${current.navLabel} photo coming soon`}
              >
                Photo
              </div>
            ),
          )}
          {/* eslint-disable-next-line @next/next/no-img-element -- decorative vector */}
          <img className="emma-collage__sprig" src="/brand/emma-sprig-on-light.svg" alt="" />
        </div>
      </div>
    </section>
  )
}
