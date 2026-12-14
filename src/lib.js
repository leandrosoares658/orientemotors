import { useEffect } from 'react'

const PENDING_KEY = 'oriente:scroll-to'

// Rola até uma seção da home sem mudar o endereço. Fora da home, volta para ela e rola depois.
export function goToSection(id) {
  const target = document.getElementById(id)
  if (target) {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    return
  }
  sessionStorage.setItem(PENDING_KEY, id)
  window.location.href = '/'
}

// Na home: conclui a rolagem pedida a partir de outra página.
export function usePendingSection() {
  useEffect(() => {
    const id = sessionStorage.getItem(PENDING_KEY)
    if (!id) return
    sessionStorage.removeItem(PENDING_KEY)
    requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ block: 'start' }))
  }, [])
}

export const pad = (n) => String(n).padStart(2, '0')

// Revela na rolagem os elementos com [data-reveal].
export function useReveal() {
  useEffect(() => {
    const items = document.querySelectorAll('[data-reveal]')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' },
    )
    items.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}
