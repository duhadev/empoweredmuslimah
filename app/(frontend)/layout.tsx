import type { Metadata } from 'next'
import { Alike, Gilda_Display, Mulish, Source_Sans_3 } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'

import Footer from '@/components/Footer'
import Header, { type NavItem } from '@/components/Header'
import { MOTION_HEAD } from '@/lib/motion-head'
import { getPrograms, getSiteContent } from '@/lib/payload'
import './globals.css'
import './motion.css'

const gilda = Gilda_Display({ weight: '400', subsets: ['latin'], variable: '--font-display', display: 'swap' })
const alike = Alike({ weight: '400', subsets: ['latin'], variable: '--font-heading', display: 'swap' })
const sourceSans = Source_Sans_3({
  weight: ['400', '500', '600'],
  subsets: ['latin'],
  variable: '--font-subheading',
  display: 'swap',
})
const mulish = Mulish({ weight: ['400', '600'], subsets: ['latin'], variable: '--font-body', display: 'swap' })

export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await getSiteContent()
  return {
    title: { default: settings.siteTitle, template: `%s | EMMA Foundation` },
    description: settings.siteDescription,
  }
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [{ settings, support }, programs] = await Promise.all([getSiteContent(), getPrograms()])
  const programLinks = programs.map((p) => ({ label: p.navLabel, href: `/programs/${p.slug}` }))

  const nav: NavItem[] = [
    { label: 'About', href: '/about' },
    { label: 'Programs', id: 'programs', children: programLinks },
    { label: 'Events', href: '/events' },
    { label: 'FAQ', href: '/faq' },
    {
      label: 'Support',
      id: 'support',
      children: [
        { label: 'Volunteer', href: '/volunteer' },
        { label: 'Stay Connected', href: '/stay-connected' },
      ],
    },
  ]

  return (
    <html
      lang="en"
      className={`${gilda.variable} ${alike.variable} ${sourceSans.variable} ${mulish.variable}`}
      data-scroll-behavior="smooth"
      // The motion head script adds em-motion / em-motion-rm / em-hdr classes before first paint.
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: MOTION_HEAD }} />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-dark focus:px-5 focus:py-3 focus:text-white"
        >
          Skip to content
        </a>
        <Header items={nav} />
        <main id="main">{children}</main>
        <Footer
          tagline={settings.footerTagline}
          programs={programLinks}
          instagramUrl={support.instagramUrl || settings.instagramUrl}
          instagramHandle={support.instagramHandle}
          ein={support.ein}
        />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
