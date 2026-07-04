import { motion } from 'framer-motion'
import { useApp } from '../context/AppContext'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: [0.25, 0.46, 0.45, 0.94] },
})

export default function HeroPage() {
  const { toggleMusic, isMusicOn, startMusicOnce } = useApp()

  const handleOpen = () => {
    startMusicOnce()
    document.getElementById('unlock')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      className="section-wrap"
      style={{
        background: 'linear-gradient(160deg, #fff0f3 0%, #fce4ec 40%, #f3e5f5 100%)',
        minHeight: '100vh',
      }}
    >
      {/* Decorative petals */}
      {[...Array(6)].map((_, i) => (
        <div key={i} style={{
          position: 'absolute',
          width: `${180 + i * 40}px`,
          height: `${180 + i * 40}px`,
          borderRadius: '50%',
          border: '1px solid rgba(232,64,90,0.08)',
          left: '50%', top: '50%',
          transform: 'translate(-50%,-50%)',
          pointerEvents: 'none',
        }} />
      ))}

      <div style={{ maxWidth: 680, width: '100%', textAlign: 'center', position: 'relative' }}>
        <motion.p
          {...fadeUp(0.2)}
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: 11,
            letterSpacing: '0.25em',
            textTransform: 'uppercase',
            color: 'var(--rose)',
            marginBottom: 24,
          }}
        >
          A gift made with love
        </motion.p>

        <motion.h1
          {...fadeUp(0.4)}
          style={{ lineHeight: 1.15, marginBottom: 12 }}
        >
          <span style={{
            display: 'block',
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(28px, 5vw, 44px)',
            fontWeight: 300,
            color: 'var(--ink)',
            letterSpacing: '0.04em',
          }}>
            Happy Birthday
          </span>
          <span className="display-title" style={{
            fontSize: 'clamp(52px, 12vw, 96px)',
            color: 'var(--rose)',
            display: 'block',
            marginTop: 4,
          }}>
            My Udanpirava Akka
          </span>
        </motion.h1>

        <motion.p
          {...fadeUp(0.6)}
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(18px, 3vw, 26px)',
            fontWeight: 300,
            fontStyle: 'italic',
            color: 'var(--muted)',
            marginBottom: 8,
          }}
        >
          July 5 ✨
        </motion.p>

        <motion.p
          {...fadeUp(0.8)}
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: 'clamp(15px, 2.5vw, 18px)',
            color: 'var(--muted)',
            lineHeight: 1.8,
            maxWidth: 480,
            margin: '0 auto 40px',
          }}
        >
          This is not just a website — this is my heart, my memories,
          and my love for you.
        </motion.p>

        <motion.div
          {...fadeUp(1.0)}
          style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}
        >
          <motion.button
            whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
            onClick={handleOpen}
            style={{
              padding: '14px 32px',
              background: 'var(--rose)',
              color: '#fff',
              border: 'none',
              borderRadius: 50,
              fontFamily: 'var(--font-body)',
              fontSize: 15,
              fontWeight: 500,
              cursor: 'pointer',
              letterSpacing: '0.02em',
            }}
          >
            Open Surprise 🎁
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
            onClick={toggleMusic}
            style={{
              padding: '14px 32px',
              background: 'transparent',
              color: 'var(--rose)',
              border: '1.5px solid var(--rose)',
              borderRadius: 50,
              fontFamily: 'var(--font-body)',
              fontSize: 15,
              fontWeight: 500,
              cursor: 'pointer',
              letterSpacing: '0.02em',
            }}
          >
            {isMusicOn ? 'Pause Music 🔇' : 'Play Music 🎵'}
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
