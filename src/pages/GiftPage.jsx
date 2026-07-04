import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useApp } from '../context/AppContext'
import { heartBurst } from '../utils/confetti'

export default function GiftPage() {
  const { giftOpened, setGiftOpened } = useApp()
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true })

  const handleOpen = () => {
    if (giftOpened) return
    setGiftOpened(true)
    heartBurst()
    setTimeout(heartBurst, 800)
  }

  return (
    <section
      id="gift"
      className="section-wrap"
      style={{ background: 'linear-gradient(160deg, #fce4ec, #fff0f3, #e8eaf6)' }}
      ref={ref}
    >
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        style={{ maxWidth: 600, width: '100%', textAlign: 'center' }}
      >
        <p style={{
          fontSize: 11, letterSpacing: '0.25em',
          textTransform: 'uppercase', color: 'var(--rose)',
          marginBottom: 16, fontFamily: 'var(--font-body)',
        }}>
          A Secret Gift
        </p>
        <h2 className="serif-title" style={{
          fontSize: 'clamp(26px, 4vw, 40px)',
          color: 'var(--ink)', marginBottom: 12,
        }}>
          {giftOpened ? 'You opened it! ❤️' : 'A surprise awaits you, Akka 🎁'}
        </h2>
        <p style={{
          color: 'var(--muted)', fontSize: 16, marginBottom: 48,
          fontFamily: 'var(--font-body)',
        }}>
          {giftOpened ? '' : 'Click the gift box to open your birthday surprise'}
        </p>

        {/* Gift Box */}
        {!giftOpened && (
          <motion.div
            onClick={handleOpen}
            whileHover={{ y: -8 }}
            style={{
              cursor: 'pointer',
              display: 'inline-block',
              position: 'relative',
              marginBottom: 48,
            }}
          >
            <div style={{ width: 160, height: 160, position: 'relative', margin: '0 auto' }}>
              {/* Lid */}
              <motion.div style={{
                position: 'absolute', top: 0, left: -8,
                width: 176, height: 52,
                background: 'var(--rose)',
                borderRadius: 12,
                zIndex: 2,
              }} />
              {/* Body */}
              <div style={{
                position: 'absolute', bottom: 0, left: 0,
                width: 160, height: 118,
                background: '#e8405a',
                borderRadius: '0 0 16px 16px',
              }} />
              {/* Ribbon vertical */}
              <div style={{
                position: 'absolute', left: '50%', top: 0,
                transform: 'translateX(-50%)',
                width: 28, height: '100%',
                background: 'var(--gold)',
                zIndex: 3,
              }} />
              {/* Ribbon horizontal */}
              <div style={{
                position: 'absolute', top: 18, left: 0,
                width: '100%', height: 18,
                background: 'var(--gold)',
                zIndex: 3,
              }} />
              {/* Bow */}
              <div style={{ position: 'absolute', top: -14, left: '50%', transform: 'translateX(-50%)', zIndex: 4 }}>
                <div style={{ display: 'flex', gap: 0 }}>
                  <div style={{
                    width: 28, height: 20,
                    background: 'var(--gold)',
                    borderRadius: '50% 0 0 50%',
                    transform: 'rotate(-20deg)',
                  }} />
                  <div style={{
                    width: 28, height: 20,
                    background: 'var(--gold)',
                    borderRadius: '0 50% 50% 0',
                    transform: 'rotate(20deg)',
                  }} />
                </div>
              </div>
            </div>

            {/* Pulse rings */}
            <motion.span
              animate={{ scale: [1, 1.5], opacity: [0.5, 0] }}
              transition={{ duration: 1.8, repeat: Infinity }}
              style={{
                position: 'absolute', inset: -20,
                borderRadius: 20,
                border: '2px solid var(--rose-light)',
                display: 'block',
                pointerEvents: 'none',
              }}
            />
          </motion.div>
        )}

        {/* Message card */}
        <AnimatePresence>
          {giftOpened && (
            <motion.div
              initial={{ opacity: 0, scale: 0.7, y: 30 }}
              animate={{ opacity: 1, scale: 1,   y: 0  }}
              transition={{ duration: 0.7, type: 'spring', stiffness: 120 }}
              style={{
                background: '#fff',
                borderRadius: 24,
                padding: 'clamp(28px, 5vw, 48px)',
                boxShadow: '0 12px 60px rgba(232,64,90,0.15)',
                textAlign: 'left',
              }}
            >
              <h3 className="display-title" style={{
                fontSize: 'clamp(32px, 6vw, 52px)',
                color: 'var(--rose)',
                textAlign: 'center',
                marginBottom: 28,
              }}>
                Dear Sambath Akka ❤️
              </h3>

              {[
                'HEY SOTTA SAMPATH akkawww intha birthday unnaku life long memory aaa irukum nu nenaikiren da',
                '🌹 Every smile you gave,Every word you spoke',
                'Every memory we shared...',
                'Will always have a special place in my heart. ❤️',
                'Whatever wants to you ask me.... I am there for you Sampath',
                'This website is not just a birthday gift — it is a collection of my gratitude, memories, and love for you.',
              ].map((para, i) => (
                <p key={i} style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: 'clamp(16px, 2.5vw, 20px)',
                  fontWeight: 300,
                  lineHeight: 1.9,
                  color: 'var(--ink)',
                  marginBottom: 18,
                }}>
                  {para}
                </p>
              ))}

              <div style={{ textAlign: 'center', marginTop: 32, paddingTop: 28, borderTop: '1px solid var(--rose-pale)' }}>
                <p className="serif-title" style={{ fontSize: 22, color: 'var(--rose)', marginBottom: 8 }}>
                  🎂 Happy Birthday My Udanpirava Akka 🎂
                </p>
                <p className="display-title" style={{ fontSize: 36, color: 'var(--rose)' }}>
                  Thomson
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  )
}
