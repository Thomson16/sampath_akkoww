import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useCountdown } from '../hooks/useCountdown'

const pad = n => String(n).padStart(2, '0')

function Unit({ value, label }) {
  return (
    <div style={{ textAlign: 'center' }}>
      <div style={{
        background: '#fff',
        borderRadius: 16,
        padding: '20px 28px',
        minWidth: 100,
        boxShadow: '0 4px 24px rgba(232,64,90,0.10)',
      }}>
        <span style={{
          display: 'block',
          fontFamily: 'var(--font-serif)',
          fontSize: 'clamp(36px, 6vw, 56px)',
          fontWeight: 300,
          color: 'var(--rose)',
          lineHeight: 1,
        }}>
          {pad(value)}
        </span>
      </div>
      <p style={{
        marginTop: 10,
        fontFamily: 'var(--font-body)',
        fontSize: 12,
        letterSpacing: '0.18em',
        textTransform: 'uppercase',
        color: 'var(--muted)',
      }}>
        {label}
      </p>
    </div>
  )
}

export default function CountdownPage() {
  const { days, hours, minutes, seconds, isBirthday } = useCountdown()
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true })

  return (
    <section
      id="countdown"
      className="section-wrap"
      style={{ background: 'linear-gradient(160deg, #fce4ec, #fff0f3, #f3e5f5)' }}
      ref={ref}
    >
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        style={{ textAlign: 'center', maxWidth: 700, width: '100%' }}
      >
        <p style={{
          fontSize: 11, letterSpacing: '0.25em',
          textTransform: 'uppercase', color: 'var(--rose)',
          marginBottom: 16, fontFamily: 'var(--font-body)',
        }}>
          {isBirthday ? '🎉 Today is the day!' : 'Counting down to'}
        </p>

        <h2 className="serif-title" style={{
          fontSize: 'clamp(28px, 5vw, 44px)',
          color: 'var(--ink)', marginBottom: 48,
        }}>
          {isBirthday ? 'Happy Birthday Akka! 🎂' : 'July 5 — Akka\'s Birthday 🎂'}
        </h2>

        {isBirthday ? (
          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(48px, 10vw, 80px)',
              color: 'var(--rose)',
            }}
          >
            Happy Birthday!
          </motion.div>
        ) : (
          <div style={{
            display: 'flex', gap: 20,
            justifyContent: 'center', flexWrap: 'wrap',
          }}>
            <Unit value={days}    label="Days"    />
            <Unit value={hours}   label="Hours"   />
            <Unit value={minutes} label="Minutes" />
            <Unit value={seconds} label="Seconds" />
          </div>
        )}
      </motion.div>
    </section>
  )
}
