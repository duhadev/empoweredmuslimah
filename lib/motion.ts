/**
 * EMMA motion runtime: a port of the Abu Oud `AoMotion` runtime (AbuOud/docs/motion.md §3).
 * Vanilla, no library. CSS states live in app/(frontend)/motion.css; the root classes
 * (`em-motion` / `em-motion-rm` / `em-motion-debug` / `em-hdr`) are set before first paint by the
 * inline head script in app/(frontend)/layout.tsx (lib/motion-head.ts).
 *
 * Deviation from the spec: the runtime starts after React hydration (from app/(frontend)/template.tsx),
 * not inline in <head>. It writes data-em-* attributes onto server-rendered elements, and doing that
 * before hydration makes React report attribute mismatches. First-viewport content therefore plays
 * from CSS (`data-em-open`) and never waits for this file. If the runtime has not started 5 s after
 * the head script ran, the head script removes `em-motion` and everything shows.
 */

type El = HTMLElement
type Opts = { instant?: boolean; src?: string }

const T = { step: 50, max: 8, delay: 150, min: 400, slower: 900, margin: '-10%' }
const ST = '[data-em-stagger]:not([data-em-stagger=deep])'
const ANY = '[data-em-reveal],[data-em-stagger],[data-em-loop],img[loading=lazy]'
const KNOWN = /^(fade(-up)?|scale|clip|rule|settle|media|none)$/
const SETTLE_PATHS = ['/', '/about']

let on = false
let started = false
let io: IntersectionObserver | undefined
let ioL: IntersectionObserver | undefined
let vtIn = false
let debug = false

const d = () => document
const h = () => document.documentElement
const qa = (r: Element, s: string) => [...(r.matches(s) ? [r] : []), ...r.querySelectorAll(s)] as El[]
const cs = (el: Element) => getComputedStyle(el)
const ms = (el: Element, n: string) => {
  const v = cs(el).getPropertyValue('--' + n)
  return parseFloat(v) * (/\ds\s*$/.test(v) ? 1e3 : 1) || 0
}
const off = (el: Element) => el.closest('[data-em-motion=off]')
const at = (el: Element, n: string, v?: string | number): string | null =>
  v == null ? el.getAttribute('data-em-' + n) : (el.setAttribute('data-em-' + n, String(v)), null)
const later = (fn: () => void, t: number) => {
  const id = setTimeout(fn, t)
  return () => clearTimeout(id)
}
const desc = (x: unknown) =>
  x instanceof Element
    ? (x.closest('section')?.getAttribute('aria-labelledby') || '-') + ' > ' + x.tagName.toLowerCase() + (x.classList[0] ? '.' + x.classList[0] : '')
    : x
const L = (k: string, ...a: unknown[]) => debug && console[k == 'warn' ? 'warn' : 'debug']('[EmMotion] ' + k, ...a.map(desc))
const mq = () => matchMedia('(prefers-reduced-motion: reduce)')

function add(el: El, t: string | null | number, list: El[]) {
  if (at(el, 't') || el.matches('[aria-hidden=true]') || off(el)) return
  let type = (t || 'fade-up') as string
  if (!KNOWN.test(type)) L('warn', 'unknown reveal "' + type + '"', el), (type = 'fade-up')
  if (type == 'none') return
  at(el, 't', type)
  list.push(el)
  if (!debug) return
  if (el.parentElement?.closest('[data-em-t]')) L('warn', 'nested reveal', el)
  if (cs(el).animationName != 'none') L('warn', 'reveal on an element with its own animation', el)
  if ([el, ...el.querySelectorAll('*')].slice(0, 400).some((x) => /fixed|sticky/.test(cs(x).position)))
    L('warn', 'reveal on a fixed/sticky ancestor', el)
}

function img(i: El) {
  if (at(i, 'img') != 'wait' || i.closest('[data-em-t]:not([data-em-in])')) return
  at(i, 'img', 'run')
  later(() => at(i, 'img', 'done'), T.slower + 100)
}

function scanIn(root: Element | null | undefined, o: Opts = {}) {
  const r = root instanceof Element ? root : h()
  if (!io || off(r)) return
  const list: El[] = []
  const inst = !!o.instant
  const p = r.parentElement
  const k = '[data-em-motion],[data-em-t],[data-em-reveal],[data-em-stagger],[data-em-loop],[data-em-open]'
  let n = 0
  qa(r, '[data-em-reveal]').forEach((el) => add(el, at(el, 'reveal'), list))
  qa(r, ST).forEach((c) => [...c.children].forEach((el) => add(el as El, at(c, 'stagger'), list)))
  if (p?.matches(ST)) add(r as El, at(p, 'stagger'), list)
  // fallback: a below-the-fold page section with no motion markup fades as a whole
  if (!inst)
    qa(r, '.em-page>section').forEach((s) => {
      if (s.matches(k) || s.querySelector(k)) return
      if (s.getBoundingClientRect().top < innerHeight) return L('skip', 'fallback above the fold', s)
      add(s, 'fade', list)
      L('fallback', 'fallback reveal: ' + desc(s))
    })
  list.forEach((el) => (inst ? at(el, 'in', 'done') : io!.observe(el)))
  qa(r, 'img[loading=lazy]').forEach((i) => {
    const im = i as HTMLImageElement
    if (inst || at(im, 'img') || im.complete || !im.closest('#main') || im.matches('[data-em-img-skip],[data-em-open] img') || off(im)) return
    at(im, 'img', 'wait')
    ;['load', 'error'].forEach((t) => im.addEventListener(t, () => img(im), { once: true }))
    n++
  })
  qa(r, '[data-em-loop]').forEach((el) => ioL!.observe(el))
  if (!debug || !(list.length || n)) return
  const by: Record<string, Record<string, number>> = {}
  list.forEach((el) => {
    const s = String(desc(el)).split(' ')[0], t = at(el, 't')!
    by[s] = by[s] || {}
    by[s][t] = (by[s][t] || 0) + 1
  })
  L('register', o.src || 'scan()', by, n + ' lazy img')
}

function run(els: El[], inst?: boolean) {
  let max = 0, j = 0
  els = els.filter((el) => !at(el, 'in') || (L('skip', 'already-in', el), false))
  // a reveal nested in another one of this batch shares its index (label = tile delay + its own delay)
  const ix = new Map<Element, number>()
  els.forEach((el) => {
    if (!at(el, 't')) at(el, 't', at(el, 'reveal') || 'fade-up')
    if (inst) at(el, 'in', 'done')
    else {
      const pk = ix.get(el.parentElement?.closest('[data-em-t]') as Element)
      const k = pk ?? Math.min(j++, T.max - 1)
      const x = +(at(el, 'reveal-delay') || 0)
      const dl = k * (ms(el, 'stagger-step') || T.step) + x
      ix.set(el, k)
      el.style.setProperty('--em-i', String(k))
      if (x) el.style.setProperty('--em-delay', x + 'ms')
      at(el, 'in', 'run')
      max = Math.max(max, dl)
      L('trigger', el, at(el, 't'), 'i=' + k, '+' + dl + 'ms', '@' + Math.round(performance.now()) + 'ms')
    }
    qa(el, 'img[data-em-img=wait]').forEach((i) => (i as HTMLImageElement).complete && (inst ? at(i, 'img', 'done') : img(i)))
  })
  if (!inst) later(() => els.forEach((el) => at(el, 'in') == 'run' && at(el, 'in', 'done')), max + T.slower + 100)
}

/** Force-reveal now: an element = every pending target under it; a list = those targets. Instant by default. */
export function reveal(x: Element | Iterable<Element> | null | undefined, o?: { instant?: boolean }) {
  const els = x instanceof Element ? qa(x, '[data-em-t]:not([data-em-in])') : ([...(x || [])] as El[])
  els.forEach((el) => io?.unobserve(el))
  run(els, o?.instant !== false)
}

function fx(el: Element | null | undefined, n: string) {
  if (!on || !el) return
  el.removeAttribute('data-em-fx')
  void (el as El).offsetWidth
  at(el, 'fx', n)
  el.addEventListener('animationend', function f(e) {
    if (e.target == el) el.removeAttribute('data-em-fx'), el.removeEventListener('animationend', f)
  })
}

/** Gentle settle (§4.18, home and about only): once scrolling stops, a band whose top is within 60 px
 *  of the header's bottom glides flush. One-way; never while a pointer/touch/key is held, for 1 s after
 *  a hash or focus change, or while text is selected. Off under reduced motion and the kill switch. */
function settle() {
  let dn: number | boolean = 0, sk = 0, me = 0, fl = false, t: ReturnType<typeof setTimeout>, dr = 1, ly = scrollY
  const w = window, P = performance, E = 'onscrollend' in w
  const hold = () => (sk = P.now() + 1e3)
  const ev = (k: string, f: (e: never) => unknown, o: EventTarget = w) => k.split(' ').forEach((x) => o.addEventListener(x, f as EventListener, { passive: true }))
  const fire = () => {
    if (!SETTLE_PATHS.includes(location.pathname)) return
    const H = ms(h(), 'em-header-h'), was = fl
    let b = 0, m = 3721 // 61²: nearest band top within 60px of the header bottom
    qa(h(), '.em-page>section').slice(1, -1).forEach((s) => {
      const r = s.getBoundingClientRect(), y = r.top - H
      if (r.height <= innerHeight - H + 2 && y * y < m) (m = y * y), (b = y)
    })
    fl = m <= 1
    if (me) return void (me = 0)
    if (was || !on || dn || P.now() < sk || String(getSelection()) || b * dr <= 1) return
    me = 1
    w.scrollTo({ top: scrollY + b, behavior: 'smooth' })
  }
  if (location.hash) hold()
  ev('scroll', () => {
    const y = scrollY
    if (y != ly) dr = y > ly ? 1 : -1
    ly = y
    if (!E) clearTimeout(t), (t = setTimeout(fire, 150))
  })
  if (E) ev('scrollend', fire)
  ev('pointerdown touchstart', () => (dn = 1))
  ev('pointerup keyup', () => (dn = 0))
  ev('touchend touchcancel', (e: TouchEvent) => (dn = e.touches.length))
  ev('keydown', (e: KeyboardEvent) => (dn = e.repeat))
  ev('hashchange', hold)
  ev('focusin', hold)
}

/** Idempotent boot, called once React has hydrated (template.tsx). */
export function start() {
  if (started) return
  started = true
  const html = h(), cl = html.classList
  debug = cl.contains('em-motion-debug')
  on = cl.contains('em-motion')
  try {
    Object.assign(T, {
      step: ms(html, 'stagger-step'), max: ms(html, 'stagger-max'), delay: ms(html, 'loading-delay'),
      min: ms(html, 'loading-min'), slower: ms(html, 'dur-slower'), margin: cs(html).getPropertyValue('--reveal-margin').trim(),
    })
    L('boot', {
      on, reduced: mq().matches, killSwitch: /[?&]em_motion=0/.test(location.search), tokens: T,
      // support: linear() easing, view() timeline, interpolate-size
      support: ['transition-timing-function:linear(0,1)', 'animation-timeline:view()', 'interpolate-size:allow-keywords'].map((x) => CSS.supports(x)),
    })
    // initially-open accordions do not play their open animation; a toggle clears the marker
    d().addEventListener('toggle', (e) => (e.target as Element).removeAttribute?.('data-em-initial'), true)
    mq().addEventListener('change', () => {
      if (!mq().matches || !on) return
      reveal(html)
      on = false
      cl.remove('em-motion')
      cl.add('em-motion-rm')
      L('skip', 'reduced (live change)')
    })
    if (!on) return void L('skip', cl.contains('em-motion-rm') ? 'reduced' : 'disabled')
    settle()
    io = new IntersectionObserver(
      (es) => {
        const b = es.filter((e) => e.isIntersecting).map((e) => e.target as El)
        b.forEach((t) => io!.unobserve(t))
        b.sort((a, c) => (a.compareDocumentPosition(c) & 2 ? 1 : -1))
        if (vtIn && b.length) L('skip', 'vt-entry-instant', b.length)
        run(b, vtIn)
        vtIn = false
      },
      { rootMargin: '0px 0px ' + T.margin + ' 0px' },
    )
    ioL = new IntersectionObserver((es) => es.forEach((e) => e.target.toggleAttribute('data-em-paused', !e.isIntersecting)))
    scanIn(html, { src: 'start' })
    // safety net: client navigations, filter swaps and keyed remounts add nodes
    let pend: Element[] = [], raf = 0
    new MutationObserver((rs) => {
      rs.forEach((r) => r.addedNodes.forEach((n) => n.nodeType == 1 && pend.push(n as Element)))
      raf ||= requestAnimationFrame(() => {
        const ns = pend
        pend = []
        raf = 0
        ns.forEach((n) => n.isConnected && (n.matches(ANY) || n.querySelector(ANY)) && scanIn(n, { src: 'mutation' }))
      })
    }).observe(d().body, { childList: true, subtree: true })
    if (debug)
      setInterval(() => qa(html, '[data-em-t]:not([data-em-in])').forEach((el) => {
        const r = el.getBoundingClientRect(), v = r.width && r.bottom > 0 && r.top < innerHeight * (1 + parseFloat(T.margin) / 100)
        const s = el as El & { emSeen?: boolean }
        if (v && s.emSeen) L('warn', 'in view 3 s and still hidden', el)
        s.emSeen = !!v
      }), 3000)
  } catch (e) {
    cl.remove('em-motion')
    on = false
    console.error('[EmMotion]', e)
  }
}

/** Called by template.tsx on every page commit: boots once after hydration; on a later client
 *  navigation with a view transition, the new page's first reveal batch is instant (no double fade). */
export function page() {
  if (!started) start()
  else if (on && 'startViewTransition' in d()) vtIn = true
}

export const scan = (r?: Element | null, o?: Opts) => scanIn(r, o || { src: 'scan()' })

/** Clear and replay the reveal on `els` (index = order, capped). No-op when motion is off. */
export function stagger(els: Iterable<Element>) {
  if (!on) return
  const list = [...els] as El[]
  list.forEach((el) => (io?.unobserve(el), el.removeAttribute('data-em-in')))
  void h().offsetWidth
  run(list)
}

/** Run update() (always), then replay the swap-in on el. */
export const swap = (el: Element | null | undefined, up?: () => void) => (up?.(), fx(el, 'swap'))
export const enter = (el: Element | null | undefined) => fx(el, 'enter')
export const bump = (el: Element | null | undefined) => fx(el, 'bump')
export const collapse = (el: El | null | undefined) =>
  on && el?.animate
    ? ((el.style.overflow = 'hidden'),
      el.animate([{ height: el.offsetHeight + 'px', opacity: 1 }, { height: 0, opacity: 0 }], { duration: 240, easing: 'cubic-bezier(.4,0,1,1)', fill: 'forwards' }).finished.then(() => {}, () => {}))
    : Promise.resolve()
/** Delayed spinner/skeleton helper (default --loading-delay); returns a cancel function. */
export const delayed = (fn: () => void, t?: number) => later(fn, t ?? T.delay)
export const reduced = () => mq().matches
export const enabled = () => on
export const tokens = T

export function report() {
  const rows = qa(h(), '[data-em-t],img[data-em-img]').map((el) => ({
    el: desc(el), type: at(el, 't') || 'lazy-img', index: el.style.getPropertyValue('--em-i'),
    delay: at(el, 'reveal-delay') || '', state: at(el, 'in') || at(el, 'img') || 'waiting',
  }))
  console.table(rows)
  return rows
}

if (typeof window != 'undefined') {
  const api = {
    start, scan, reveal, stagger, swap, enter, bump, collapse, later: delayed, reduced, enabled, tokens, report,
    get started() { return started },
    get debug() { return debug },
    set debug(v: boolean) { debug = v },
  }
  ;(window as unknown as { EmMotion: typeof api }).EmMotion = api
}
