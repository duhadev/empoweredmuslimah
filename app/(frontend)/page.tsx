import Image from 'next/image';
import WhatWeDo from '@/components/WhatWeDo';
import ProgramSection from '@/components/ProgramSection';
import EmailCTA from '@/components/EmailCTA';
import DonateButton from '@/components/DonateButton';
import { asMedia, getSiteContent } from '@/lib/payload';

export default async function Home() {
  const { home } = await getSiteContent();
  const heroImage = asMedia(home.hero.backgroundImage);

  return (
    <>
      {/* Hero Section */}
      <section id="home" className="relative flex items-center justify-center min-h-screen py-24 px-8 text-center overflow-hidden">
        <div className="absolute inset-0 z-0 after:absolute after:inset-0 after:bg-highlight/70 after:pointer-events-none after:content-['']">
          {heroImage?.url && (
            <Image
              src={heroImage.url}
              alt={heroImage.alt}
              fill
              priority
              sizes="100vw"
              className="object-cover scale-[1.25] md:scale-100"
            />
          )}
        </div>
        <div className="relative z-10 max-w-2xl">
          <h1 className="text-5xl lg:text-[3.5rem] text-white mb-4">{home.hero.heading}</h1>
          <p className="text-xl text-white mb-8 max-w-xl mx-auto">{home.hero.subheading}</p>
          <DonateButton label={home.hero.donateLabel} />
        </div>
      </section>

      <WhatWeDo heading={home.intro.heading} text={home.intro.text} />
      {(home.programs ?? []).map((program) => (
        <ProgramSection key={program.id ?? program.anchor} program={program} />
      ))}
      <EmailCTA
        heading={home.emailCta.heading}
        text={home.emailCta.text}
        successMessage={home.emailCta.successMessage}
      />
    </>
  );
}
