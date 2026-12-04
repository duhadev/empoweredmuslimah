import { Gilda_Display, Mulish, Source_Sans_3 } from 'next/font/google'
import type { ReactNode } from 'react'

// next/font self-hosts these at build time, so the admin makes no requests to
// Google. The families are exposed as --emma-font-* on :root and consumed by
// app/(payload)/custom.scss (Payload's root layout owns <html>, so a className
// cannot be put there).
const gilda = Gilda_Display({ weight: '400', subsets: ['latin'], display: 'swap' })
const sourceSans = Source_Sans_3({ weight: ['400', '600'], subsets: ['latin'], display: 'swap' })
const mulish = Mulish({ weight: ['400', '600', '700'], subsets: ['latin'], display: 'swap' })

const vars = `:root{--emma-font-display:${gilda.style.fontFamily};--emma-font-label:${sourceSans.style.fontFamily};--emma-font-body:${mulish.style.fontFamily}}`

export default function BrandFonts({ children }: { children?: ReactNode }) {
  return (
    <>
      <style>{vars}</style>
      {children}
    </>
  )
}
