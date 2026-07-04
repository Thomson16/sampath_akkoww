import { motion } from 'framer-motion'
import { useApp } from '../context/AppContext'

export default function MusicPlayer() {
  const { isMusicOn, toggleMusic } = useApp()

  return (
    <motion.button
      onClick={toggleMusic}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: 'spring', stiffness: 200 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      title={isMusicOn ? 'Pause music' : 'Play music'}
      style={{
        position: 'fixed', bottom: 28, right: 28, zIndex: 1000,
        width: 52, height: 52,
        borderRadius: '50%',
        border: 'none',
        background: isMusicOn
          ? 'linear-gradient(135deg, var(--rose), var(--rose-light))'
          : 'rgba(255,255,255,0.85)',
        backdropFilter: 'blur(12px)',
        boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
        cursor: 'pointer',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        gap: 2,
        transition: 'background 0.3s',
      }}
    >
      {isMusicOn ? (
        /* animated bars */
        <div style={{ display: 'flex', gap: 2, alignItems: 'flex-end', height: 20 }}>
          {[1,2,3,4].map(i => (
            <span key={i} style={{
              display: 'block',
              width: 3,
              height: '100%',
              background: '#fff',
              borderRadius: 2,
              transformOrigin: 'bottom',
              animation: `wave-bar ${0.6 + i * 0.1}s ease-in-out infinite`,
              animationDelay: `${i * 0.1}s`,
            }} />
          ))}
        </div>
      ) : (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <path d="M9 18V5l12-2v13" stroke="var(--rose)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          <circle cx="6" cy="18" r="3" stroke="var(--rose)" strokeWidth="1.5"/>
          <circle cx="18" cy="16" r="3" stroke="var(--rose)" strokeWidth="1.5"/>
        </svg>
      )}
    </motion.button>
  )
}
