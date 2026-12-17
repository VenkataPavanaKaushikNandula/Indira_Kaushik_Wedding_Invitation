import { useEffect } from 'react'

/** Fades each section (and the hero) in as it scrolls into view. */
export function useScrollReveal(active: boolean) {
  useEffect(() => {
    if (!active || !('IntersectionObserver' in window)) return
    const sections = document.querySelectorAll('.page .section, .page .step-reveal, .page .hero')
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return
          e.target.classList.add('in-view')
          io.unobserve(e.target)
        }),
      { threshold: 0, rootMargin: '0px 0px -8% 0px' },
    )
    sections.forEach((s) => {
      s.classList.add('reveal')
      io.observe(s)
    })
    return () => io.disconnect()
  }, [active])
}
