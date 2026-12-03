'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'

import { ChevronIcon, CloseIcon, MenuIcon } from './Icons'

export type NavItem =
  | { label: string; href: string }
  | { label: string; id: string; children: { label: string; href: string }[] }

function isCurrent(pathname: string, href: string) {
  return href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`)
}

export default function Header({ items }: { items: NavItem[] }) {
  const pathname = usePathname() ?? '/'
  const [openMenu, setOpenMenu] = useState<string | null>(null)
  const [sheetOpen, setSheetOpen] = useState(false)
  const navRef = useRef<HTMLElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)
  // Desktop mouse hover opens a dropdown; a short grace period lets the
  // pointer travel from the trigger into the menu without it closing.
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const hoverOpened = useRef<string | null>(null)
  const clearHoverTimer = () => {
    if (hoverTimer.current) clearTimeout(hoverTimer.current)
    hoverTimer.current = null
  }
  useEffect(() => clearHoverTimer, [])

  // Close everything on navigation.
  useEffect(() => {
    setOpenMenu(null)
    setSheetOpen(false)
  }, [pathname])

  // Escape closes the open dropdown / sheet and returns focus to its trigger;
  // a click outside the header closes too.
  useEffect(() => {
    if (!openMenu && !sheetOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      if (openMenu) {
        document.querySelector<HTMLButtonElement>(`[aria-controls="menu-${openMenu}"]`)?.focus()
        setOpenMenu(null)
      }
      if (sheetOpen) {
        setSheetOpen(false)
        toggleRef.current?.focus()
      }
    }
    const onClick = (e: MouseEvent) => {
      if (!navRef.current?.contains(e.target as Node)) {
        setOpenMenu(null)
        setSheetOpen(false)
      }
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('click', onClick)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('click', onClick)
    }
  }, [openMenu, sheetOpen])

  return (
    <header className="emma-nav" ref={navRef}>
      <div className="emma-nav__inner">
        <Link className="emma-nav__logo" href="/">
          {/* eslint-disable-next-line @next/next/no-img-element -- static vector logo */}
          <img src="/brand/emma-logo-horizontal.svg" alt="EMMA Foundation home" width={180} height={52} />
        </Link>

        <nav className="emma-nav__main" aria-label="Main">
          <ul className="emma-nav__links">
            {items.map((item) =>
              'children' in item ? (
                <li
                  key={item.id}
                  className={`emma-nav__item${openMenu === item.id ? ' is-open' : ''}`}
                  onPointerEnter={(e) => {
                    if (e.pointerType !== 'mouse') return
                    clearHoverTimer()
                    if (openMenu !== item.id) hoverOpened.current = item.id
                    setOpenMenu(item.id)
                  }}
                  onPointerLeave={(e) => {
                    if (e.pointerType !== 'mouse') return
                    clearHoverTimer()
                    hoverTimer.current = setTimeout(() => {
                      hoverOpened.current = null
                      setOpenMenu((m) => (m === item.id ? null : m))
                    }, 180)
                  }}
                  onBlur={(e) => {
                    // Close when focus leaves the trigger + menu entirely.
                    if (!e.currentTarget.contains(e.relatedTarget as Node)) {
                      setOpenMenu((m) => (m === item.id ? null : m))
                    }
                  }}
                >
                  <button
                    type="button"
                    className={`emma-nav__link${item.children.some((c) => isCurrent(pathname, c.href)) ? ' is-current' : ''}`}
                    aria-expanded={openMenu === item.id}
                    aria-controls={`menu-${item.id}`}
                    onClick={() => {
                      // A click right after hover-open keeps the menu open
                      // instead of toggling it shut under the pointer.
                      if (hoverOpened.current === item.id) {
                        hoverOpened.current = null
                        return
                      }
                      setOpenMenu((m) => (m === item.id ? null : item.id))
                    }}
                  >
                    {item.label} <ChevronIcon />
                  </button>
                  <ul className="emma-nav__menu" id={`menu-${item.id}`}>
                    {item.children.map((child) => (
                      <li key={child.href}>
                        <Link
                          href={child.href}
                          aria-current={isCurrent(pathname, child.href) ? 'page' : undefined}
                          onClick={() => setOpenMenu(null)}
                        >
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
              ) : (
                <li key={item.href}>
                  <Link
                    className="emma-nav__link"
                    href={item.href}
                    aria-current={isCurrent(pathname, item.href) ? 'page' : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <Link className="emma-btn emma-btn--primary emma-nav__donate" href="/donate">
          Donate
        </Link>
        <button
          ref={toggleRef}
          type="button"
          className="emma-nav__toggle"
          aria-label={sheetOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={sheetOpen}
          aria-controls="mobile-menu"
          onClick={() => setSheetOpen((o) => !o)}
        >
          {sheetOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      <nav
        id="mobile-menu"
        className={`emma-nav__sheet${sheetOpen ? ' is-open' : ''}`}
        aria-label="Main (mobile)"
        hidden={!sheetOpen}
      >
        <ul>
          {items.map((item) =>
            'children' in item ? (
              <li key={item.id}>
                <span className="emma-nav__group">{item.label}</span>
                <ul>
                  {item.children.map((child) => (
                    <li key={child.href}>
                      <Link href={child.href} aria-current={isCurrent(pathname, child.href) ? 'page' : undefined}>
                        {child.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            ) : (
              <li key={item.href}>
                <Link href={item.href} aria-current={isCurrent(pathname, item.href) ? 'page' : undefined}>
                  {item.label}
                </Link>
              </li>
            ),
          )}
        </ul>
      </nav>
    </header>
  )
}
