import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useApp } from '../context/AppContext'
import { CLUES } from '../utils/clues'
import { burstConfetti } from '../utils/confetti'

export default function CluePage() {
  const { setCluesSolved } = useApp()
  const [idx,    setIdx]    = useState(0)
  const [input,  setInput]  = useState('')
  const [status, setStatus] = useState(null) // 'correct' | 'wrong'

  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true })
  const clue = CLUES[idx]

  const check = () => {
    const ans = input.trim().toLowerCase()
    if (ans === clue.answer.toLowerCase()) {
      setStatus('correct')
      burstConfetti()
      setTimeout(() => {
        if (idx + 1 < CLUES.length) {
          setIdx(idx + 1)
          setInput('')
          setStatus(null)
          // Smoothly scroll back to the clue card so the next
          // question is always in view, even on small screens
          document.getElementById('clue')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
        } else {
          setCluesSolved(true)
          setTimeout(() => {
            document.getElementById('countdown')?.scrollIntoView({ behavior: 'smooth' })
          }, 300)
        }
      }, 900)
    } else {
      setStatus('wrong')
      setTimeout(() => setStatus(null), 1600)
    }
  }

  return (
    <section
      id="clue"
      className="section-wrap"
      style={{
        background: 'linear-gradient(160deg, #1a0a38 0%, #2d1060 60%, #0d0520 100%)',
        color: '#fff',
      }}
      ref={ref}
    >
      {/* Star field */}
      {[...Array(40)].map((_, i) => (
        <span key={i} aria-hidden="true" style={{
          position: 'absolute',
          left: `${Math.random() * 100}%`,
          top:  `${Math.random() * 100}%`,
          width: 2, height: 2, borderRadius: '50%',
          background: '#fff',
          opacity: Math.random() * 0.5 + 0.1,
          animation: `twinkle ${2 + Math.random() * 4}s ease-in-out infinite`,
          animationDelay: `${Math.random() * 4}s`,
        }} />
      ))}

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        style={{ maxWidth: 560, width: '100%', textAlign: 'center', position: 'relative' }}
      >
        <p style={{
          fontSize: 11, letterSpacing: '0.25em',
          textTransform: 'uppercase', color: 'var(--rose-pale)',
          marginBottom: 16, fontFamily: 'var(--font-body)',
        }}>
          Secret Clue Challenge
        </p>

        <h2 className="serif-title" style={{
          fontSize: 'clamp(26px, 4vw, 38px)',
          color: '#fff', marginBottom: 36,
        }}>
          Answer to unlock Akka's gift 🎁
        </h2>

        {/* Progress dots */}
        <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginBottom: 32 }}>
          {CLUES.map((_, i) => (
            <div key={i} style={{
              width: i === idx ? 24 : 8,
              height: 8,
              borderRadius: 4,
              background: i < idx
                ? 'var(--rose-light)'
                : i === idx
                  ? 'var(--gold)'
                  : 'rgba(255,255,255,0.2)',
              transition: 'all 0.4s ease',
            }} />
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -60 }}
            transition={{ duration: 0.4 }}
            style={{
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.12)',
              borderRadius: 20,
              padding: '36px 32px',
              backdropFilter: 'blur(16px)',
            }}
          >
            <div style={{ fontSize: 40, marginBottom: 16 }}>{clue.emoji}</div>
            <p style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(18px, 3vw, 24px)',
              fontWeight: 300, fontStyle: 'italic',
              color: '#fff', marginBottom: 8, lineHeight: 1.5,
            }}>
              {clue.question}
            </p>
            <p style={{
              fontSize: 13, color: 'rgba(255,255,255,0.45)',
              marginBottom: 28, fontFamily: 'var(--font-body)',
            }}>
              {clue.hint}
            </p>

            <motion.input
              animate={status === 'wrong' ? { x: [-8, 8, -8, 8, 0] } : { x: 0 }}
              transition={{ duration: 0.4 }}
              type="text"
              placeholder="Type your answer here…"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && check()}
              style={{
                width: '100%',
                padding: '14px 18px',
                border: `1.5px solid ${
                  status === 'correct' ? '#4ade80'
                  : status === 'wrong'   ? 'var(--rose-light)'
                  : 'rgba(255,255,255,0.2)'
                }`,
                borderRadius: 12,
                background: 'rgba(255,255,255,0.07)',
                color: '#fff',
                fontFamily: 'var(--font-body)',
                fontSize: 16,
                outline: 'none',
                marginBottom: 16,
                transition: 'border-color 0.3s',
              }}
            />

            {status === 'wrong' && (
              <motion.p
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                style={{ color: '#fca5a5', fontSize: 14, marginBottom: 12 }}
              >
                ❌ Not quite, Akka 😄 Try again!
              </motion.p>
            )}
            {status === 'correct' && (
              <motion.p
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                style={{ color: '#4ade80', fontSize: 14, marginBottom: 12 }}
              >
                ✅ Correct! ❤️
              </motion.p>
            )}

            <motion.button
              whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
              onClick={check}
              style={{
                width: '100%', padding: '14px',
                background: 'linear-gradient(135deg, var(--rose), var(--rose-light))',
                color: '#fff', border: 'none', borderRadius: 12,
                fontFamily: 'var(--font-body)', fontSize: 15, fontWeight: 500,
                cursor: 'pointer',
              }}
            >
              Submit Answer
            </motion.button>
          </motion.div>
        </AnimatePresence>

        <p style={{
          marginTop: 20, fontSize: 13,
          color: 'rgba(255,255,255,0.35)',
          fontFamily: 'var(--font-body)',
        }}>
          Clue {idx + 1} of {CLUES.length}
        </p>
      </motion.div>
    </section>
  )
}
