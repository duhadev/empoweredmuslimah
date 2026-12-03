import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

import { ArrowIcon } from '@/components/Icons'
import { emOpen } from '@/lib/motion-head'
import { asMedia, getAbout, getTeam } from '@/lib/payload'
import type { TeamMember } from '@/payload-types'

export const metadata: Metadata = { title: 'About' }

function Person({ member, open }: { member: TeamMember; open?: boolean }) {
  const photo = asMedia(member.photo)
  const thumb = photo?.url ? (
    <span className="emma-person__thumb">
      <Image src={photo.url} alt={photo.alt || member.name} fill sizes="64px" />
    </span>
  ) : (
    <span className="emma-person__thumb" role="img" aria-label={`Photo of ${member.name} coming soon`}>
      <span aria-hidden="true">Photo</span>
    </span>
  )
  const head = (
    <>
      {thumb}
      <span className="emma-person__name">{member.name}</span>
      <span className="emma-person__role">{member.role}</span>
    </>
  )

  if (!member.bio) {
    return (
      <div className="emma-person">
        <div className="emma-person__head">
          {head}
          <span />
        </div>
      </div>
    )
  }
  return (
    <details className="emma-person" open={open} data-em-initial={open ? '' : undefined}>
      <summary className="emma-person__head">
        {head}
        <span className="emma-person__more">
          <span className="is-closed">Read Bio</span>
          <span className="is-open">Hide Bio</span>
        </span>
      </summary>
      <div className="emma-person__bio">
        {member.bio.split(/\n{2,}/).map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>
    </details>
  )
}

const groups: { key: TeamMember['group']; title: string }[] = [
  { key: 'board', title: 'Board' },
  { key: 'team', title: 'Team' },
  { key: 'volunteers', title: 'Volunteers' },
]

export default async function AboutPage() {
  const [about, team] = await Promise.all([getAbout(), getTeam()])

  return (
    <>
      <section className="emma-band--blush emma-section" aria-labelledby="about-title">
        <div className="emma-container flex flex-wrap items-center gap-x-24 gap-y-12">
          <div className="min-w-0 max-w-[680px] flex-[999_1_520px]">
            {about.eyebrow && (
              <p className="emma-eyebrow" {...emOpen(0, 'fade')}>
                {about.eyebrow}
              </p>
            )}
            <h1 className="emma-display-l mb-7" id="about-title" {...emOpen(1)}>
              {about.heading}
            </h1>
            <p className="emma-lead m-0" {...emOpen(2)}>
              {about.intro}
            </p>
          </div>
          <div className="mx-auto w-full max-w-[320px] flex-[0_1_320px] px-[14px] pt-[14px] max-[599px]:max-w-[240px]">
            <div className="emma-arch emma-arch--outline">
              <div className="emma-arch__win" data-em-open="media" style={{ background: 'var(--highlight)', ['--em-o' as string]: 1 }}>
                <div className="absolute inset-x-[8%] top-[18%] bottom-[6%]">
                  <Image
                    src="/brand/emma-mark.svg"
                    alt="The EMMA Foundation logo: three arches with a flowering spray"
                    fill
                    sizes="240px"
                    style={{ objectFit: 'contain', objectPosition: '50% 100%' }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {groups.map((group, gi) => {
        const members = team.filter((m) => m.group === group.key)
        if (!members.length) return null
        return (
          <section
            key={group.key}
            className={`emma-section ${gi === 1 ? 'border-t border-rule bg-white' : ''}`}
            aria-labelledby={`${group.key}-title`}
          >
            <div className="emma-container">
              <div className="mb-9 flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
                <h2 className="emma-h2" id={`${group.key}-title`} data-em-reveal="fade-up">
                  {group.title}
                </h2>
                {group.key === 'volunteers' && (
                  <Link className="emma-link" href="/volunteer" data-em-reveal="fade">
                    <span>Volunteer With EMMA</span>
                    <ArrowIcon />
                  </Link>
                )}
              </div>
              {/* The list's top hairline draws; rows follow as a fade stagger (motion spec §4.18 E). */}
              <hr className="emma-hairline" data-em-reveal="rule" data-em-reveal-delay="150" />
              <div className="emma-people" data-em-stagger="fade">
                {members.map((member, i) => (
                  <Person key={member.id} member={member} open={group.key === 'board' && i === 0} />
                ))}
              </div>
            </div>
          </section>
        )
      })}
    </>
  )
}
