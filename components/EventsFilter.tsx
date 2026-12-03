'use client'

import { usePathname, useRouter } from 'next/navigation'
import { useEffect, useRef, useTransition } from 'react'

import { stagger } from '@/lib/motion'

/**
 * Program filter pills. The selected filter lives in ?type= so it can be linked to.
 * Motion (spec §4.7): pill colours 220 + press; while fetching, `aria-busy` dims the list
 * (`[data-em-list]`, motion.css); when the new list arrives its rows replay the fade-up stagger.
 */
export default function EventsFilter({
  options,
  current,
}: {
  options: { label: string; value: string }[]
  current: string
}) {
  const router = useRouter()
  const pathname = usePathname()
  const [pending, startTransition] = useTransition()
  const shown = useRef(current)

  useEffect(() => {
    if (shown.current === current) return
    shown.current = current
    stagger(document.querySelectorAll('[data-em-list] [data-em-reveal]:not([data-em-reveal] *)'))
  }, [current])

  return (
    <ul className="emma-filters" aria-label="Filter events by program" aria-busy={pending}>
      {[{ label: 'All', value: 'all' }, ...options].map((opt) => (
        <li key={opt.value}>
          <button
            type="button"
            className="emma-filter"
            aria-pressed={current === opt.value}
            onClick={() =>
              startTransition(() =>
                router.replace(opt.value === 'all' ? pathname : `${pathname}?type=${opt.value}`, { scroll: false }),
              )
            }
          >
            {opt.label}
          </button>
        </li>
      ))}
    </ul>
  )
}
