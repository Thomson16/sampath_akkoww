import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { TypeAnimation } from 'react-type-animation'

const LETTER_LINES = [
  'Some people come into life as family, some as friends —',
  'but you came as both.',
  '',
  'You are my Udanpirava Akka, my support, my smile,',
  'and my strength.',
  '',
  'On this July 5, I wanted to give you something different.',
  'Not a simple wish — but a website filled',
  'with my love, memories, and gratitude.',
  '',
  'Thank you for being you, Akka.',
  '',
  'Happy Birthday ❤️',
]

export default function LetterPage() {
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true })
  const [started, setStarted] = useState(false)

  if (inView && !started) setStarted(true)

  return (
    <section
      id="letter"
      className="section-wrap"
      style={{ background: 'linear-gradient(160deg, #fff0f3, #fce4ec)' }}
      ref={ref}
    >
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        style={{ maxWidth: 680, width: '100%' }}
      >
        <p style={{
          fontSize: 11, letterSpacing: '0.25em',
          textTransform: 'uppercase', color: 'var(--rose)',
          marginBottom: 16, fontFamily: 'var(--font-body)',
          textAlign: 'center',
        }}>
          A Letter From The Heart
        </p>

        <div style={{
          background: '#fff',
          borderRadius: 24,
          padding: 'clamp(32px, 5vw, 56px)',
          boxShadow: '0 8px 50px rgba(232,64,90,0.08)',
          position: 'relative',
        }}>
          {/* Decorative quote mark */}
          <div style={{
            position: 'absolute', top: 20, left: 28,
            fontFamily: 'var(--font-serif)',
            fontSize: 80, color: 'var(--rose-pale)',
            lineHeight: 1, userSelect: 'none',
          }}>
            "
          </div>

          <h2 className="display-title" style={{
            fontSize: 'clamp(36px, 6vw, 52px)',
            color: 'var(--rose)',
            marginBottom: 32,
            textAlign: 'center',
          }}>
            Dear Akka 💌
          </h2>

          <div style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(17px, 2.5vw, 22px)',
            fontWeight: 300,
            lineHeight: 1.9,
            color: 'var(--ink)',
            minHeight: 300,
          }}>
            {started && (
              <TypeAnimation
                sequence={[
                  LETTER_LINES.join('\n'),
                ]}
                speed={70}
                style={{ whiteSpace: 'pre-line' }}
                cursor={true}
              />
            )}
          </div>

          <div style={{
            marginTop: 40, paddingTop: 28,
            borderTop: '1px solid var(--rose-pale)',
            display: 'flex', justifyContent: 'flex-end',
          }}>
            <div style={{ textAlign: 'right' }}>
              <p style={{
                fontFamily: 'var(--font-body)',
                fontSize: 13, color: 'var(--muted)',
                letterSpacing: '0.08em',
                marginBottom: 4,
              }}>
                With endless love,
              </p>
              <p className="display-title" style={{
                fontSize: 32, color: 'var(--rose)',
              }}>
                Thomson
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
