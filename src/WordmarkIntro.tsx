import { useRef, type ReactNode } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(useGSAP)

const INTRO_KEY = 'signal.intro-seen'

// Plays once, after the first feed load. Reduced motion skips the movement and still marks it seen.
export function WordmarkIntro({ ready, children }: { ready: boolean; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null)
  useGSAP(
    () => {
      if (!ready || localStorage.getItem(INTRO_KEY)) return
      const marks = Array.from(root.current?.querySelectorAll('img') ?? [])
      const media = gsap.matchMedia()
      media.add({ reduce: '(prefers-reduced-motion: reduce)' }, (context) => {
        if (context.conditions?.reduce) {
          localStorage.setItem(INTRO_KEY, '1')
          return
        }
        gsap.timeline({ onComplete: () => localStorage.setItem(INTRO_KEY, '1') }).from(marks, {
          autoAlpha: 0,
          x: -8,
          duration: 0.5,
          ease: 'power2.out',
          stagger: 0.06,
        })
      }, root.current ?? undefined)
      return () => media.revert()
    },
    { scope: root, dependencies: [ready] },
  )
  return (
    <div ref={root} style={{ display: 'contents' }}>
      {children}
    </div>
  )
}
