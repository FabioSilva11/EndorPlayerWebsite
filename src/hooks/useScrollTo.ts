import { useCallback } from 'react'

export const useScrollTo = () => {
  const scrollTo = useCallback((elementId: string) => {
    const targetElement = document.querySelector(elementId)
    if (targetElement) {
      const offset = 80 // Altura do menu
      const elementPosition = targetElement.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.pageYOffset - offset

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      })
    }
  }, [])

  return scrollTo
}
