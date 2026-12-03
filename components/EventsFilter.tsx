'use client'

import { usePathname, useRouter } from 'next/navigation'
import { useTransition } from 'react'

/** Program filter pills. The selected filter lives in ?type= so it can be linked to. */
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
