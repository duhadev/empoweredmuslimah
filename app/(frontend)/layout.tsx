import type { Metadata } from 'next';
import { Alike, Source_Sans_3, Mulish } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import LayoutWrapper from '@/components/LayoutWrapper';
import { getSiteContent } from '@/lib/payload';
import './globals.css';

const alike = Alike({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-heading',
  display: 'swap',
});

const sourceSans = Source_Sans_3({
  weight: ['300', '400', '600'],
  subsets: ['latin'],
  variable: '--font-subheading',
  display: 'swap',
});

const mulish = Mulish({
  weight: ['300', '400', '600'],
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
});

export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await getSiteContent();
  return {
    title: settings.siteTitle,
    description: settings.siteDescription,
  };
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { home, settings } = await getSiteContent();
  const navLinks = (home.programs ?? []).map((p) => ({ href: `#${p.anchor}`, label: p.navLabel }));

  return (
    <html lang="en" className={`${alike.variable} ${sourceSans.variable} ${mulish.variable}`}>
      <body>
        <LayoutWrapper
          navLinks={navLinks}
          navDonateLabel={settings.navDonateLabel}
          footerTagline={settings.footerTagline}
          instagramUrl={settings.instagramUrl ?? undefined}
          donorboxEmbedUrl={settings.donorboxEmbedUrl}
          donatePopupHeading={settings.donatePopupHeading}
          subscribeSuccessMessage={home.emailCta.successMessage}
        >
          {children}
        </LayoutWrapper>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
