import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Howl } from 'howler'

export default function VoiceNotePage() {
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true })
  const [state,    setState]    = useState('idle') // idle | playing | ended
  const [progress, setProgress] = useState(0)
  const howlRef    = useRef(null)
  const rafRef     = useRef(null)

  useEffect(() => {
    return () => {
      howlRef.current?.unload()
      cancelAnimationFrame(rafRef.current)
    }
  }, [])

  const initHowl = () => {
    if (!howlRef.current) {
      howlRef.current = new Howl({
        src: ['/music/voicenote.mp3'],
        onend: () => {
          setState('ended')
          cancelAnimationFrame(rafRef.current)
          setProgress(100)
        },
      })
    }
  }

  const trackProgress = () => {
    if (!howlRef.current) return
    const dur = howlRef.current.duration()
    const seek = howlRef.current.seek() || 0
    if (dur > 0) setProgress((seek / dur) * 100)
    rafRef.current = requestAnimationFrame(trackProgress)
  }

  const handlePlay = () => {
    initHowl()
    if (state === 'playing') {
      howlRef.current.pause()
      setState('idle')
      cancelAnimationFrame(rafRef.current)
    } else {
      howlRef.current.play()
      setState('playing')
      trackProgress()
    }
  }

  return (
    <section
      id="voicenote"
      className="section-wrap"
      style={{
        background: 'linear-gradient(160deg, #0d0520 0%, #1a0a38 60%, #2d1060 100%)',
        color: '#fff',
      }}
      ref={ref}
    >
      {/* Stars */}
      {[...Array(35)].map((_, i) => (
        <span key={i} aria-hidden="true" style={{
          position: 'absolute',
          left: `${Math.random() * 100}%`,
          top:  `${Math.random() * 100}%`,
          width: 2, height: 2, borderRadius: '50%',
          background: '#fff',
          opacity: Math.random() * 0.4 + 0.1,
          animation: `twinkle ${2 + Math.random() * 4}s ease-in-out infinite`,
          animationDelay: `${Math.random() * 4}s`,
        }} />
      ))}

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.9 }}
        style={{ maxWidth: 520, width: '100%', textAlign: 'center', position: 'relative' }}
      >
        <p style={{
          fontSize: 11, letterSpacing: '0.25em',
          textTransform: 'uppercase', color: 'var(--rose-pale)',
          marginBottom: 16, fontFamily: 'var(--font-body)',
        }}>
          A Message Just For You
        </p>

        <h2 className="serif-title" style={{
          fontSize: 'clamp(26px, 5vw, 40px)',
          color: '#fff', marginBottom: 12,
        }}>
          Press play to hear something special 🎙️
        </h2>

        <p style={{
          color: 'rgba(255,255,255,0.5)',
          fontSize: 15, marginBottom: 52,
          fontFamily: 'var(--font-body)', lineHeight: 1.7,
        }}>
          Thomson recorded a birthday wish — just for you, Akka.
        </p>

        {/* Big play button */}
        <div style={{ position: 'relative', marginBottom: 40 }}>
          {state === 'playing' && (
            <>
              <span style={{
                position: 'absolute', inset: 0,
                borderRadius: '50%',
                background: 'rgba(232,64,90,0.25)',
                animation: 'pulse-ring 1.6s ease-out infinite',
              }} />
              <span style={{
                position: 'absolute', inset: -16,
                borderRadius: '50%',
                background: 'rgba(232,64,90,0.12)',
                animation: 'pulse-ring 1.6s ease-out infinite 0.5s',
              }} />
            </>
          )}

          <motion.button
            whileHover={{ scale: 1.07 }} whileTap={{ scale: 0.94 }}
            onClick={handlePlay}
            style={{
              position: 'relative',
              width: 100, height: 100,
              borderRadius: '50%',
              background: state === 'playing'
                ? 'linear-gradient(135deg, var(--rose), var(--rose-light))'
                : 'rgba(255,255,255,0.1)',
              border: '2px solid rgba(255,255,255,0.2)',
              cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'background 0.3s',
            }}
          >
            {state === 'playing' ? (
              /* Waveform bars */
              <div style={{ display: 'flex', gap: 3, alignItems: 'center', height: 30 }}>
                {[1,2,3,4,5].map(i => (
                  <span key={i} style={{
                    display: 'block',
                    width: 4,
                    height: `${20 + Math.random() * 20}px`,
                    background: '#fff',
                    borderRadius: 2,
                    animation: `wave-bar ${0.5 + i * 0.1}s ease-in-out infinite`,
                    animationDelay: `${i * 0.08}s`,
                    transformOrigin: 'center',
                  }} />
                ))}
              </div>
            ) : (
              <svg width="28" height="28" viewBox="0 0 24 24" fill="white">
                <path d="M8 5v14l11-7z"/>
              </svg>
            )}
          </motion.button>
        </div>

        {/* Progress bar */}
        {(state === 'playing' || state === 'ended') && (
          <div style={{
            width: '100%', height: 4,
            background: 'rgba(255,255,255,0.15)',
            borderRadius: 2, marginBottom: 24, overflow: 'hidden',
          }}>
            <motion.div
              style={{
                height: '100%',
                background: 'linear-gradient(90deg, var(--rose), var(--gold))',
                borderRadius: 2,
                width: `${progress}%`,
                transition: 'width 0.3s linear',
              }}
            />
          </div>
        )}

        <AnimatePresence>
          {state === 'ended' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              style={{
                background: 'rgba(255,255,255,0.07)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: 16, padding: '24px 28px',
              }}
            >
              <p className="display-title" style={{
                fontSize: 36, color: 'var(--gold)', marginBottom: 8,
              }}>
                With all my love ❤️
              </p>
              <p style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 18, fontStyle: 'italic',
                color: 'rgba(255,255,255,0.7)',
              }}>
                That message was made just for you, Akka.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  )
}
