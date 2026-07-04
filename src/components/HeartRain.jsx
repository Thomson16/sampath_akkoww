import { useEffect, useRef } from 'react'

/**
 * HeartRain — spawns falling heart emojis across the screen.
 * Mount this component (conditionally) and it runs once on mount.
 *
 * Usage:
 *   {showHeartRain && <HeartRain />}
 */
export default function HeartRain({ count = 50, duration = 5000 }) {
  const containerRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const hearts = []

    for (let i = 0; i < count; i++) {
      const heart = document.createElement('div')
      heart.innerHTML = '❤️'
      heart.style.position = 'fixed'
      heart.style.left = Math.random() * 100 + 'vw'
      heart.style.top = '-30px'
      heart.style.fontSize = `${20 + Math.random() * 20}px`
      heart.style.pointerEvents = 'none'
      heart.style.zIndex = '9998'
      heart.style.opacity = `${0.6 + Math.random() * 0.4}`

      container.appendChild(heart)
      hearts.push(heart)

      const fallDuration = duration + Math.random() * 1500
      const drift = (Math.random() - 0.5) * 100 // slight left/right sway

      heart.animate(
        [
          { transform: 'translate(0, 0) rotate(0deg)',                opacity: 1 },
          { transform: `translate(${drift}px, 110vh) rotate(${Math.random() > 0.5 ? 360 : -360}deg)`, opacity: 0.8 },
        ],
        {
          duration: fallDuration,
          easing: 'ease-in',
          delay: Math.random() * 600, // stagger the start
        }
      )

      setTimeout(() => heart.remove(), fallDuration + 700)
    }

    return () => {
      hearts.forEach(h => h.remove())
    }
  }, [count, duration])

  return <div ref={containerRef} aria-hidden="true" style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 9998 }} />
}