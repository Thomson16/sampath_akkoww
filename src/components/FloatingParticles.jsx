import { useEffect, useRef } from 'react'

const EMOJIS = ['❤️', '🌸', '✨', '💖', '🎀', '🌷']

export default function FloatingParticles() {
  const containerRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    let count = 0

    const spawn = () => {
      if (!container) return
      const existing = container.querySelectorAll('span')
      if (existing.length >= 14) return

      const el = document.createElement('span')
      el.textContent = EMOJIS[Math.floor(Math.random() * EMOJIS.length)]
      el.style.cssText = `
        position: fixed;
        left: ${Math.random() * 100}vw;
        bottom: -40px;
        font-size: ${14 + Math.random() * 16}px;
        pointer-events: none;
        z-index: 0;
        animation: floatUp ${7 + Math.random() * 5}s linear forwards;
        opacity: ${0.4 + Math.random() * 0.4};
      `
      container.appendChild(el)
      setTimeout(() => el.remove(), 12000)
    }

    const id = setInterval(spawn, 1600)
    return () => clearInterval(id)
  }, [])

  return <div ref={containerRef} aria-hidden="true" />
}
