'use client'

import { useRef, useState } from 'react'

import { delayed, tokens } from '@/lib/motion'

import { ChatIcon, ExternalIcon, InstagramIcon, ShieldIcon } from './Icons'

type State =
  | { kind: 'idle' }
  | { kind: 'checking' }
  | { kind: 'revealed'; url: string }
  | { kind: 'soon' }
  | { kind: 'error'; message: string }

/**
 * The invite link is never in the page source. The button asks
 * POST /api/whatsapp, which runs a Vercel BotID check first.
 *
 * Motion (spec §4.16): a busy button — the spinner appears only after --loading-delay (150 ms)
 * and, once shown, stays at least --loading-min (400 ms). The result (role=status / role=alert)
 * plays the message entrance from motion.css.
 */
export default function WhatsAppJoin({
  instagramUrl,
  instagramHandle,
}: {
  instagramUrl?: string | null
  instagramHandle?: string | null
}) {
  const [state, setState] = useState<State>({ kind: 'idle' })
  const [spinner, setSpinner] = useState(false)
  const shownAt = useRef(0)

  async function join() {
    setState({ kind: 'checking' })
    shownAt.current = 0
    const cancel = delayed(() => {
      shownAt.current = performance.now()
      setSpinner(true)
    })
    let next: State
    try {
      const res = await fetch('/api/whatsapp', { method: 'POST' })
      const data = (await res.json().catch(() => ({}))) as { url?: string | null; error?: string }
      if (!res.ok) {
        next = { kind: 'error', message: data.error || 'Something went wrong. Please try again.' }
      } else if (data.url) {
        next = { kind: 'revealed', url: data.url }
      } else {
        next = { kind: 'soon' }
      }
    } catch {
      next = { kind: 'error', message: 'Unable to connect. Please try again in a moment.' }
    }
    cancel()
    // A spinner that has appeared stays for at least --loading-min, so it never flashes.
    const hold = shownAt.current ? shownAt.current + tokens.min - performance.now() : 0
    if (hold > 0) await new Promise((r) => setTimeout(r, hold))
    setSpinner(false)
    setState(next)
  }

  const instagram = instagramUrl && (
    <a className="emma-link" href={instagramUrl} target="_blank" rel="noopener noreferrer">
      <InstagramIcon />
      <span>Follow {instagramHandle || 'us'} on Instagram</span>
    </a>
  )

  if (state.kind === 'revealed' || state.kind === 'soon') {
    return (
      <>
        <div role="status" className="flex w-full flex-col items-center gap-4 rounded-2xl bg-blush-soft p-6">
          <p className="emma-eyebrow emma-eyebrow--center emma-eyebrow--green m-0">JazakAllahu Khairan</p>
          {state.kind === 'revealed' ? (
            <>
              <p className="m-0">Here is your invite to the EMMA WhatsApp group.</p>
              <a
                className="emma-btn emma-btn--green emma-btn--lg max-[599px]:w-full"
                href={state.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open the Invite (opens WhatsApp in a new tab)"
              >
                Open the Invite <ExternalIcon />
              </a>
              <p className="m-0 text-sm break-all">{state.url.replace(/^https?:\/\//, '')}</p>
            </>
          ) : (
            <p className="m-0">
              The group link is coming soon, InshaAllah. In the meantime, follow us on Instagram for registration
              updates.
            </p>
          )}
        </div>
        {instagram}
      </>
    )
  }

  const checking = state.kind === 'checking'
  return (
    <>
      <button
        type="button"
        className="emma-btn emma-btn--green emma-btn--lg max-[599px]:w-full"
        onClick={checking ? undefined : join}
        aria-disabled={checking || undefined}
        aria-busy={checking || undefined}
        aria-live="polite"
      >
        {checking ? (
          <>
            {spinner && <span className="em-spinner" aria-hidden="true" />}
            Checking…
          </>
        ) : (
          <>
            <ChatIcon /> Join Our WhatsApp Group
          </>
        )}
      </button>
      {state.kind === 'error' ? (
        <p role="alert" className="m-0 text-sm">
          {state.message}
        </p>
      ) : (
        <p className="m-0 flex items-center gap-2 text-sm">
          {checking ? (
            'One moment.'
          ) : (
            <>
              <ShieldIcon className="size-4 flex-none" /> A quick, invisible check keeps the group free of bots.
            </>
          )}
        </p>
      )}
    </>
  )
}
