import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { TypeAnimation } from 'react-type-animation'
import { grandFinaleConfetti } from '../utils/confetti'
import HeartRain from '../components/HeartRain'

const MESSAGE = `Years will pass.
Photos may fade.
Places may change.
But the memories we created together
will always remain in my heart.
You are loved.
You are appreciated.
You are important.
You are my Udanpirava Akka — forever.
With endless love,
Thomson ❤️`

export default function FinalePage() {
  const [overlayOpen, setOverlayOpen] = useState(false)
  const [showHeartRain, setShowHeartRain] = useState(false)
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true })

  const handleCelebrate = () => {
    setOverlayOpen(true)
    grandFinaleConfetti()
    setShowHeartRain(true)
    setTimeout(() => setShowHeartRain(false), 7000)
  }

  return (
    <>
      {showHeartRain && <HeartRain count={50} duration={5000} />}
      <section
        className="section-wrap"
        style={{
          background: 'linear-gradient(160deg, #fff0f3, #fce4ec, #ede7f6)',
          minHeight: '80vh',
        }}
        ref={ref}
      >
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9 }}
          style={{ textAlign: 'center', maxWidth: 680, width: '100%' }}
        >
          <h2 className="serif-title" style={{
            fontSize: 'clamp(22px, 4vw, 36px)',
            color: 'var(--muted)', marginBottom: 12, fontWeight: 300,
          }}>
            Some gifts are bought with money…
          </h2>
          <h1 className="display-title" style={{
            fontSize: 'clamp(36px, 7vw, 64px)',
            color: 'var(--rose)', marginBottom: 48, lineHeight: 1.2,
          }}>
            But this was made with love ❤️
          </h1>

          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 8px 40px rgba(232,64,90,0.35)' }}
            whileTap={{ scale: 0.96 }}
            onClick={handleCelebrate}
            style={{
              padding: '18px 52px',
              background: 'linear-gradient(135deg, var(--rose), var(--rose-light))',
              color: '#fff',
              border: 'none', borderRadius: 50,
              fontFamily: 'var(--font-body)',
              fontSize: 18, fontWeight: 600,
              cursor: 'pointer', letterSpacing: '0.02em',
            }}
          >
            Celebrate Birthday 🎆
          </motion.button>
        </motion.div>
      </section>

      {/* Grand Finale Overlay */}
      <AnimatePresence>
        {overlayOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed', inset: 0, zIndex: 9000,
              background: 'radial-gradient(ellipse at center, #2b1055, #000)',
              display: 'flex', justifyContent: 'center', alignItems: 'center',
              overflowY: 'auto', padding: '40px 24px',
            }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, type: 'spring', stiffness: 100 }}
              style={{ textAlign: 'center', maxWidth: 700, width: '100%', color: '#fff' }}
            >
              <motion.div
                initial={{ y: -100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 120, delay: 0.2 }}
                style={{
                  fontSize: 80,
                  animation: 'crownBounce 3s ease-in-out infinite',
                  marginBottom: 24,
                }}
              >
                👑
              </motion.div>

              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.5, type: 'spring' }}
                style={{
                  width: 200, height: 200,
                  borderRadius: '50%',
                  overflow: 'hidden',
                  margin: '0 auto 28px',
                  border: '5px solid var(--gold)',
                  animation: 'glowPulse 2.5s ease-in-out infinite',
                  background: 'linear-gradient(135deg, #fce4ec, #f3e5f5)',
                }}
              >
                <img
                  src="/images/akka10.jpg"
                  alt="Akka"
                  style={{ width: '100%', height: '154%', objectFit: 'fill' }}
                  onError={e => { e.target.style.display = 'none' }}
                />
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="display-title"
                style={{ fontSize: 'clamp(40px, 8vw, 64px)', color: 'var(--gold)', marginBottom: 8 }}
              >
                Happy Birthday Akka ❤️
              </motion.h1>
              <motion.h2
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9 }}
                className="serif-title"
                style={{ fontSize: 22, color: 'rgba(255,255,255,0.6)', marginBottom: 36, fontWeight: 300 }}
              >
                Queen of Our Family
              </motion.h2>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.1 }}
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: 'clamp(16px, 2.5vw, 20px)',
                  fontStyle: 'italic',
                  lineHeight: 2,
                  color: 'rgba(255,255,255,0.85)',
                  marginBottom: 40,
                  whiteSpace: 'pre-line',
                  minHeight: 260,
                }}
              >
                <TypeAnimation
                  sequence={[MESSAGE]}
                  speed={65}
                  cursor={false}
                />
              </motion.div>

              <motion.button
                whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.96 }}
                onClick={() => setOverlayOpen(false)}
                style={{
                  padding: '15px 40px',
                  background: 'var(--rose)',
                  color: '#fff', border: 'none', borderRadius: 50,
                  fontFamily: 'var(--font-body)', fontSize: 16, fontWeight: 500,
                  cursor: 'pointer',
                }}
              >
                Close With Love ❤️
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}