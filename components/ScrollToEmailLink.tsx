'use client';

export default function ScrollToEmailLink({ label }: { label: string }) {
  const scrollToEmail = (e: React.MouseEvent) => {
    e.preventDefault();
    const emailSection = document.getElementById('email-signup');
    if (emailSection) {
      emailSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
      requestAnimationFrame(() => {
        emailSection.classList.add('email-cta--highlight');
        setTimeout(() => emailSection.classList.remove('email-cta--highlight'), 3000);
      });
    }
  };

  return (
    <a
      href="#email-signup"
      className="inline-block px-8 py-3.5 font-subheading font-semibold rounded-lg border-2 border-dark text-dark bg-transparent hover:bg-dark hover:text-white transition-colors"
      onClick={scrollToEmail}
    >
      {label}
    </a>
  );
}
