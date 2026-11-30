export default function WhatWeDo({ heading, text }: { heading: string; text: string }) {
  return (
    <section className="py-24 px-8 pb-8 text-center bg-bg">
      <div className="max-w-[700px] mx-auto">
        <h2 className="text-[2.5rem] text-dark mb-4 relative inline-block after:content-[''] after:absolute after:bottom-[-8px] after:left-1/2 after:-translate-x-1/2 after:w-[60px] after:h-[3px] after:bg-primary after:rounded-sm">
          {heading}
        </h2>
        <p className="text-lg text-text-light mt-8 mb-0">{text}</p>
      </div>
    </section>
  );
}
