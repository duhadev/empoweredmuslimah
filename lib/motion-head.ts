/**
 * Inline <head> script for the motion system (rendered by app/(frontend)/layout.tsx, runs before first
 * paint). Adds `em-motion` only when JS runs, `?em_motion=0` is absent and reduced motion is off;
 * `em-motion-rm` under reduced motion; `em-motion-debug` with `?em_motion_debug=1` (tab) or
 * localStorage.emMotionDebug='1'; `em-hdr` once per session (header entrance). Failsafe: if the
 * runtime (lib/motion.ts) has not started 5 s later, `em-motion` is removed so nothing stays hidden.
 * Cross-document view transitions are skipped when motion is off.
 */
export const MOTION_HEAD = `(()=>{const h=document.documentElement,c=h.classList,q=location.search,on=!/[?&]em_motion=0/.test(q);try{/[?&]em_motion_debug=0/.test(q)&&(sessionStorage.emMotionDebug=localStorage.emMotionDebug='');/[?&]em_motion_debug=1/.test(q)&&(sessionStorage.emMotionDebug='1');(sessionStorage.emMotionDebug=='1'||localStorage.emMotionDebug=='1')&&c.add('em-motion-debug')}catch(e){}if(on&&!matchMedia('(prefers-reduced-motion: reduce)').matches){c.add('em-motion');try{sessionStorage.emHdr||(sessionStorage.emHdr=1,c.add('em-hdr'))}catch(e){}setTimeout(()=>{window.EmMotion?.started||c.remove('em-motion')},5e3)}else if(on)c.add('em-motion-rm');else h.style.scrollBehavior='auto';addEventListener('pageswap',e=>c.contains('em-motion')||e.viewTransition?.skipTransition());addEventListener('pagereveal',e=>c.contains('em-motion')||e.viewTransition?.skipTransition())})()`

/**
 * Props for a first-viewport opener (`data-em-open`, CSS only, plays at first paint):
 * `settle` (default, transform only, never hidden: use for headings, copy, CTAs, LCP candidates),
 * `fade` (decorative only: sprigs, eyebrows), `media` (wrapper stays visible, its img settles from
 * --settle-scale). `i` is the stagger index (× --stagger-step).
 */
export const emOpen = (i: number, type: 'settle' | 'fade' | 'media' = 'settle') => ({
  'data-em-open': type,
  style: { '--em-o': Math.min(i, 7) } as React.CSSProperties,
})
