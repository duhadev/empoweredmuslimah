import Link from 'next/link'

import { InstagramIcon } from './Icons'

type LinkItem = { label: string; href: string }

export default function Footer({
  tagline,
  programs,
  instagramUrl,
  instagramHandle,
  ein,
}: {
  tagline: string
  programs: LinkItem[]
  instagramUrl?: string | null
  instagramHandle?: string | null
  ein?: string | null
}) {
  const columns: { title: string; links: LinkItem[] }[] = [
    { title: 'Programs', links: programs },
    {
      title: 'EMMA',
      links: [
        { label: 'About', href: '/about' },
        { label: 'Events', href: '/events' },
        { label: 'FAQ', href: '/faq' },
      ],
    },
    {
      title: 'Support',
      links: [
        { label: 'Donate', href: '/donate' },
        { label: 'Volunteer', href: '/volunteer' },
        { label: 'Stay Connected', href: '/stay-connected' },
      ],
    },
  ]

  return (
    // motion: off — site chrome; the end of the page stays settled (motion spec §4.14).
    <footer className="emma-footer emma-on-dark" data-em-motion="off">
      <div className="emma-footer__inner">
        <div className="emma-footer__grid">
          <div className="emma-footer__brand">
            <Link className="emma-footer__logo" href="/">
              {/* eslint-disable-next-line @next/next/no-img-element -- static vector logo */}
              <img src="/brand/emma-logo-horizontal-reversed.svg" alt="EMMA Foundation home" width={208} height={60} />
            </Link>
            <p className="emma-footer__tagline">{tagline}</p>
            {instagramUrl && (
              <a className="emma-footer__social" href={instagramUrl} target="_blank" rel="noopener noreferrer">
                <InstagramIcon />
                <span>{instagramHandle || 'Instagram'}</span>
              </a>
            )}
          </div>
          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h2>{col.title}</h2>
              <ul>
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="emma-footer__legal">
          <p>EMMA Foundation is a registered 501(c)(3) nonprofit. EIN: {ein || '[EIN]'}</p>
          <p>&copy; {new Date().getFullYear()} EMMA Foundation. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
