/* eslint-disable @next/next/no-img-element */
import Link from 'next/link'

// Sits above the nav links (admin.components.beforeNavLinks).
export default function NavLogo() {
  return (
    <Link href="/admin" className="emma-nav-logo" aria-label="EMMA Foundation dashboard">
      <img className="emma-logo__light" src="/brand/emma-logo-horizontal.svg" alt="" width={168} height={49} />
      <img className="emma-logo__dark" src="/brand/emma-logo-horizontal-reversed.svg" alt="" width={168} height={49} />
    </Link>
  )
}
