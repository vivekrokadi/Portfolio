import { useEffect, useRef, type ElementType, type ReactNode } from 'react'

/**
 * useReveal — attaches an IntersectionObserver to the returned ref.
 * Adds data-reveal-ready on mount and data-revealed when in view.
 * No-ops under prefers-reduced-motion.
 */
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T | null>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
    if (prefersReduced || !('IntersectionObserver' in window)) {
      el.setAttribute('data-revealed', '')
      return
    }

    el.setAttribute('data-reveal-ready', '')

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-revealed', '')
            observer.unobserve(entry.target)
          }
        }
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.1 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return ref
}

/**
 * SectionReveal — wrapper that reveals its children on scroll.
 * Use as: <SectionReveal as="section" id="about" className="...">...</SectionReveal>
 */
export function SectionReveal({
  as: Tag = 'section',
  children,
  ...rest
}: {
  as?: ElementType
  children: ReactNode
} & React.HTMLAttributes<HTMLElement>) {
  const ref = useReveal<HTMLElement>()
  return (
    <Tag ref={ref as never} {...rest}>
      {children}
    </Tag>
  )
}