import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useApp } from '../context/AppContext'
import { getRandomWish } from '../utils/wishes'
import { burstConfetti } from '../utils/confetti'

export default function NightWishPage() {
  const { wishMade, setWishMade } = useApp()
  const [wish,       setWish]       = useState('')
  const [showSecret, setShowSecret] = useState(false)

  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true })

  const handleWish = () => {
    setWish(getRandomWish())
    setWishMade(true)
    burstConfetti()
  }

  return (
    <section
      id="night"
      className="section-wrap"
      style={{
        background: 'radial-gradient(ellipse at top, #3a0ca3 0%, #10002b 50%, #000 100%)',
        color: '#fff', position: 'relative', overflow: 'hidden',
      }}
      ref={ref}
    >
      {/* Stars */}
      {[...Array(60)].map((_, i) => (
        <span key={i} aria-hidden="true" style={{
          position: 'absolute',
          left: `${Math.random() * 100}%`,
          top:  `${Math.random() * 100}%`,
          width: `${1 + Math.random() * 2}px`,
          height: `${1 + Math.random() * 2}px`,
          borderRadius: '50%', background: '#fff',
          opacity: Math.random() * 0.6 + 0.1,
          animation: `twinkle ${2 + Math.random() * 5}s ease-in-out infinite`,
          animationDelay: `${Math.random() * 5}s`,
        }} />
      ))}

      {/* Moon */}
      <div style={{
        position: 'absolute', top: 50, right: '8%',
        fontSize: 'clamp(60px, 10vw, 90px)',
        animation: 'moonFloat 6s ease-in-out infinite',
        filter: 'drop-shadow(0 0 20px rgba(255,255,180,0.4))',
      }}>
        🌙
      </div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.9 }}
        style={{ maxWidth: 600, width: '100%', textAlign: 'center', position: 'relative' }}
      >
        <p style={{
          fontSize: 11, letterSpacing: '0.25em',
          textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)',
          marginBottom: 16, fontFamily: 'var(--font-body)',
        }}>
          Under The Stars
        </p>

        <h2 className="serif-title" style={{
          fontSize: 'clamp(28px, 5vw, 44px)',
          color: '#fff', marginBottom: 16,
        }}>
          🌌 Make A Birthday Wish
        </h2>

        <p style={{
          color: 'rgba(255,255,255,0.55)',
          fontSize: 17, marginBottom: 48,
          fontFamily: 'var(--font-body)', lineHeight: 1.8,
        }}>
          Akka, click below and make one beautiful wish ✨
        </p>

        {!wishMade ? (
          <motion.button
            whileHover={{ scale: 1.06, boxShadow: '0 0 40px rgba(245,200,66,0.5)' }}
            whileTap={{ scale: 0.95 }}
            onClick={handleWish}
            style={{
              padding: '18px 48px',
              background: 'var(--gold)',
              color: '#1a0a38',
              border: 'none', borderRadius: 50,
              fontFamily: 'var(--font-body)',
              fontSize: 17, fontWeight: 600,
              cursor: 'pointer', letterSpacing: '0.02em',
              boxShadow: '0 0 24px rgba(245,200,66,0.35)',
            }}
          >
            Make A Wish ✨
          </motion.button>
        ) : (
          <AnimatePresence>
            <motion.p
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(20px, 3vw, 28px)',
                fontStyle: 'italic',
                color: 'var(--gold)',
                lineHeight: 1.6,
                marginBottom: 40,
              }}
            >
              {wish}
            </motion.p>
          </AnimatePresence>
        )}

        {wishMade && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            style={{ marginTop: 32 }}
          >
            <motion.button
              whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
              onClick={() => setShowSecret(true)}
              style={{
                padding: '14px 36px',
                background: 'rgba(255,255,255,0.08)',
                border: '1px solid rgba(255,255,255,0.2)',
                color: '#fff',
                borderRadius: 50, cursor: 'pointer',
                fontFamily: 'var(--font-body)', fontSize: 15,
              }}
            >
              🔒 One Last Secret
            </motion.button>
          </motion.div>
        )}

        <AnimatePresence>
          {showSecret && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              style={{
                marginTop: 40,
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: 20, padding: '32px 28px',
              }}
            >
              <h3 className="display-title" style={{
                fontSize: 40, color: 'var(--gold)', marginBottom: 20,
              }}>
                ❤️ Dear Sampath Akka ❤️
              </h3>
              <p style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(16px, 2.5vw, 20px)',
                fontStyle: 'italic',
                color: 'rgba(255,255,255,0.8)',
                lineHeight: 1.9,
              }}>
                This website may have an ending…<br /><br />
                malathi intha website matum tha 
                <br />mudithu but na vacha pasam illa.....<br /><br />
                eapo lam pasikutho apom lam sapadu kudutha da...<br /><br />
                clg oru nalu class la pasikuthu nu sonna <br />
                next second sir kitta solli canteen kutitu pona da<br />
                ana enna paisa illama canteen ponom 😁<br />
                ealam oru best memories la... illa 😍😂 <br /><br />
                Your are my best part of my life.<br />
                akkka illatha koraiya netha da thethuvachi iruka💖<br /><br />

                Happy Birthday 🎂<br /><br />
                Forever,<br />
                Thomson ❤️
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  )
}
