import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const REEL_PHOTOS = [
  { img: '/images/akka1.jpg', caption: 'Every smile of yours is a memory I treasure' },
  { img: '/images/akka2.jpg', caption: 'You have always been my strength' },
  { img: '/images/akka3.jpg', caption: 'The laughter we shared, forever in my heart' },
  { img: '/images/akka4.jpg', caption: 'Forever my Udanpirava Akka' },
  { img: '/images/akka5.jpg', caption: 'Our childhood memories, still so vivid' },
  { img: '/images/akka6.jpg', caption: 'Every festival, every celebration, together' },
  { img: '/images/akka7.jpg', caption: 'You taught me what love and care really mean' },
  { img: '/images/akka10.jpg', caption: 'Happy Birthday, Akka ❤️' },
]

const SLIDE_DURATION = 3200 // ms per photo

export default function MemoryReelPage() {
  const { ref, inView } = useInView({ threshold: 0.4, triggerOnce: true })
  const [started, setStarted] = useState(false)
  const [index, setIndex] = useState(0)
  const [finished, setFinished] = useState(false)
  const timerRef = useRef(null)

  useEffect(() => {
    if (inView && !started) {
      const delay = setTimeout(() => setStarted(true), 600)
      return () => clearTimeout(delay)
    }
  }, [inView, started])

  useEffect(() => {
    if (!started || finished) return

    if (index < REEL_PHOTOS.length - 1) {
      timerRef.current = setTimeout(() => setIndex(i => i + 1), SLIDE_DURATION)
    } else {
      timerRef.current = setTimeout(() => setFinished(true), SLIDE_DURATION)
    }

    return () => clearTimeout(timerRef.current)
  }, [started, index, finished])

  return (
    <section
      id="reel"
      className="section-wrap"
      style={{
        background: '#000',
        minHeight: '100vh',
        padding: 0,
      }}
      ref={ref}
    >
      {!started && (
        <p style={{
          color: 'rgba(255,255,255,0.4)',
          fontFamily: 'var(--font-body)',
          fontSize: 13,
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
        }}>
          Preparing your memory reel…
        </p>
      )}

      <AnimatePresence mode="wait">
        {started && !finished && (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.9, ease: 'easeInOut' }}
            style={{
              position: 'absolute', inset: 0,
              width: '90%', height: '200%',
            }}
          >
            <img
              src={REEL_PHOTOS[index].img}
              alt=""
              style={{
                width: '100%', height: '100%',
                objectFit: 'contain',
                background: '#000',
                filter: 'brightness(0.55)',
              }}
              onError={e => { e.target.style.background = '#1a0a38' }}
            />

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              style={{
                position: 'absolute',
                bottom: '18%',
                left: 0, right: 0,
                textAlign: 'center',
                padding: '0 24px',
              }}
            >
              <p style={{
                fontFamily: 'var(--font-serif)',
                fontStyle: 'italic',
                fontWeight: 300,
                fontSize: 'clamp(20px, 4vw, 34px)',
                color: '#fff',
                textShadow: '0 2px 20px rgba(0,0,0,0.6)',
                maxWidth: 600,
                margin: '0 auto',
                lineHeight: 1.5,
              }}>
                {REEL_PHOTOS[index].caption}
              </p>
            </motion.div>

            <div style={{
              position: 'absolute', bottom: 28,
              left: 0, right: 0,
              display: 'flex', justifyContent: 'center', gap: 8,
            }}>
              {REEL_PHOTOS.map((_, i) => (
                <span key={i} style={{
                  width: i === index ? 22 : 6,
                  height: 6,
                  borderRadius: 3,
                  background: i <= index ? 'var(--gold)' : 'rgba(255,255,255,0.3)',
                  transition: 'all 0.4s ease',
                }} />
              ))}
            </div>

            <div style={{
              position: 'absolute', top: 0, left: 0,
              height: 3, width: '100%',
              background: 'rgba(255,255,255,0.15)',
            }}>
              <motion.div
                key={`bar-${index}`}
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: SLIDE_DURATION / 1000, ease: 'linear' }}
                style={{
                  height: '100%',
                  background: 'linear-gradient(90deg, var(--rose), var(--gold))',
                }}
              />
            </div>
          </motion.div>
        )}

        {finished && (
          <motion.div
            key="reel-end"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2 }}
            style={{
              position: 'absolute', inset: 0,
              display: 'flex', flexDirection: 'column',
              justifyContent: 'center', alignItems: 'center',
              background: 'radial-gradient(circle, #1a0a38, #000)',
              textAlign: 'center',
              padding: '0 24px',
            }}
          >
            <motion.p
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3, type: 'spring' }}
              className="display-title"
              style={{ fontSize: 'clamp(40px, 8vw, 64px)', color: 'var(--gold)' }}
            >
              End of the Reel ❤️
            </motion.p>
            <p style={{
              color: 'rgba(255,255,255,0.5)',
              fontFamily: 'var(--font-body)',
              fontSize: 14,
              marginTop: 12,
              letterSpacing: '0.05em',
            }}>
              Scroll down for one more surprise…
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}