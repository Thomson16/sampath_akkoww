import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useApp } from '../context/AppContext'

export default function UnlockPage() {
  const { setUnlockedName, setIsUnlocked } = useApp()
  const [input, setInput] = useState('')
  const [status, setStatus] = useState(null) // 'error' | null

  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true })

  const handleUnlock = () => {
    const name = input.trim()
    if (!name) {
      setStatus('error')
      setTimeout(() => setStatus(null), 1800)
      return
    }
    setUnlockedName(name)
    setIsUnlocked(true)
    setTimeout(() => {
      document.getElementById('clue')?.scrollIntoView({ behavior: 'smooth' })
    }, 600)
  }

  const handleKey = (e) => { if (e.key === 'Enter') handleUnlock() }

  return (
    <section
      id="unlock"
      className="section-wrap"
      style={{ background: 'var(--cream)' }}
      ref={ref}
    >
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        style={{
          maxWidth: 520,
          width: '100%',
          textAlign: 'center',
        }}
      >
        <p style={{
          fontSize: 11, letterSpacing: '0.25em',
          textTransform: 'uppercase', color: 'var(--rose)',
          marginBottom: 16, fontFamily: 'var(--font-body)',
        }}>
          Secret Entry
        </p>

        <h2 className="serif-title" style={{
          fontSize: 'clamp(28px, 5vw, 44px)',
          color: 'var(--ink)', marginBottom: 12,
        }}>
          Only my special Akka<br />can open this 🔐
        </h2>

        <p style={{
          color: 'var(--muted)', marginBottom: 40,
          fontSize: 16, lineHeight: 1.7,
          fontFamily: 'var(--font-body)',
        }}>
          Enter your name to unlock the memories waiting for you.
        </p>

        <motion.input
          animate={status === 'error' ? { x: [-8, 8, -8, 8, 0] } : { x: 0 }}
          transition={{ duration: 0.4 }}
          type="text"
          placeholder="Enter your name, Akka ❤️"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKey}
          style={{
            width: '100%',
            padding: '16px 22px',
            border: `1.5px solid ${status === 'error' ? 'var(--rose)' : 'rgba(232,64,90,0.2)'}`,
            borderRadius: 14,
            fontFamily: 'var(--font-body)',
            fontSize: 16,
            color: 'var(--ink)',
            background: '#fff',
            outline: 'none',
            marginBottom: 16,
            transition: 'border-color 0.2s',
          }}
        />

        {status === 'error' && (
          <p style={{ color: 'var(--rose)', fontSize: 14, marginBottom: 12 }}>
            Please enter your name, Akka ❤️
          </p>
        )}

        <motion.button
          whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
          onClick={handleUnlock}
          style={{
            width: '100%',
            padding: '15px',
            background: 'linear-gradient(135deg, var(--rose), var(--rose-light))',
            color: '#fff',
            border: 'none',
            borderRadius: 14,
            fontFamily: 'var(--font-body)',
            fontSize: 16,
            fontWeight: 500,
            cursor: 'pointer',
            letterSpacing: '0.02em',
          }}
        >
          Unlock Memories ✨
        </motion.button>
      </motion.div>
    </section>
  )
}
