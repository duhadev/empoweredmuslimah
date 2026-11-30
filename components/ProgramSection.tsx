import Image from 'next/image';
import { RichText } from '@payloadcms/richtext-lexical/react';
import ScrollToEmailLink from '@/components/ScrollToEmailLink';
import { asMedia } from '@/lib/payload';
import type { HomePage } from '@/payload-types';

type Program = NonNullable<HomePage['programs']>[number];

const backgrounds: Record<Program['background'], string> = {
  white: 'bg-white',
  bg: 'bg-bg',
  highlight: 'bg-highlight',
};

export default function ProgramSection({ program }: { program: Program }) {
  const image = asMedia(program.image);

  const imageBlock = (
    <div className="max-lg:order-first">
      {image?.url && (
        <Image
          src={image.url}
          alt={image.alt}
          width={image.width ?? 600}
          height={image.height ?? 400}
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="w-full h-auto"
        />
      )}
    </div>
  );

  const textBlock = (
    <div>
      <h2 className="mb-4">{program.heading}</h2>
      {program.eyebrow && (
        <p className="font-subheading text-[1.1rem] font-semibold text-primary mb-4 uppercase tracking-[0.05em]">
          {program.eyebrow}
        </p>
      )}
      <RichText data={program.body} className="[&_p]:text-text-light [&_p]:mb-4" />
      <ScrollToEmailLink label={program.ctaLabel} />
    </div>
  );

  return (
    <section id={program.anchor} className={`py-24 px-8 ${backgrounds[program.background]}`}>
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {program.imageSide === 'left' ? (
          <>
            {imageBlock}
            {textBlock}
          </>
        ) : (
          <>
            {textBlock}
            {imageBlock}
          </>
        )}
      </div>
    </section>
  );
}
