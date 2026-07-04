import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useApp } from '../context/AppContext'

const LINES = [
  { text: 'Every memory has a story…',             delay: 0    },
  { text: 'Every story has a special person…',     delay: 1800 },
  { text: 'And this story is about YOU, Akka ❤️', delay: 3600 },
  { text: 'Happy Birthday 🎂',                     delay: 5200 },
]

export default function CinematicIntro() {
  const { setCinematicDone, startMusicOnce } = useApp()
  const [lineIndex, setLineIndex] = useState(0)
  const [visible,   setVisible]   = useState(true)

  useEffect(() => {
    const timers = []
    LINES.forEach((line, i) => {
      timers.push(setTimeout(() => setLineIndex(i), line.delay))
    })
    timers.push(setTimeout(() => {
      setVisible(false)
      setTimeout(() => setCinematicDone(true), 800)
    }, 7200))
    return () => timers.forEach(clearTimeout)
  }, [])

  const handleSkip = () => {
    startMusicOnce()
    setVisible(false)
    setTimeout(() => setCinematicDone(true), 500)
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          onClick={handleSkip}
          style={{
            position: 'fixed', inset: 0, zIndex: 9999,
            background: '#0a0010',
            display: 'flex', flexDirection: 'column',
            justifyContent: 'center', alignItems: 'center',
            cursor: 'pointer',
          }}
        >
          <AnimatePresence mode="wait">
            <motion.p
              key={lineIndex}
              initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0,  filter: 'blur(0px)' }}
              exit={{    opacity: 0, y: -16, filter: 'blur(6px)' }}
              transition={{ duration: 0.9, ease: 'easeOut' }}
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(22px, 5vw, 42px)',
                fontWeight: 300,
                fontStyle: 'italic',
                color: '#fff',
                textAlign: 'center',
                maxWidth: 600,
                padding: '0 24px',
                letterSpacing: '0.02em',
              }}
            >
              {LINES[lineIndex].text}
            </motion.p>
          </AnimatePresence>

          {/* Ambient stars */}
          {[...Array(30)].map((_, i) => (
            <span key={i} style={{
              position: 'absolute',
              left: `${Math.random() * 100}%`,
              top:  `${Math.random() * 100}%`,
              width: 2, height: 2,
              borderRadius: '50%',
              background: '#fff',
              opacity: Math.random() * 0.6 + 0.1,
              animation: `twinkle ${2 + Math.random() * 3}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 3}s`,
            }} />
          ))}

          <p style={{
            position: 'absolute', bottom: 32,
            color: 'rgba(255,255,255,0.3)',
            fontSize: 13,
            fontFamily: 'var(--font-body)',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
          }}>
            Tap to skip
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
