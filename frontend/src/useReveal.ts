import { useEffect } from 'react'

// Adds `.is-in` to `.reveal` elements as they enter the viewport.
// The timeout is a safety net for browsers that throttle IntersectionObserver.
export function useReveal() {
  useEffect(() => {
    const items = Array.from(document.querySelectorAll<HTMLElement>('.reveal'))
    if (items.length === 0) return

    if (!('IntersectionObserver' in window)) {
      items.forEach((item) => item.classList.add('is-in'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    )

    items.forEach((item) => observer.observe(item))

    const timer = window.setTimeout(() => {
      if (!document.querySelector('.reveal.is-in')) {
        items.forEach((item) => item.classList.add('is-in'))
      }
    }, 2200)

    return () => {
      observer.disconnect()
      window.clearTimeout(timer)
    }
  }, [])
}
