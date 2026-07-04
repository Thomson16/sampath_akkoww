import { createContext, useContext, useState, useRef, useEffect } from 'react'
import { Howl } from 'howler'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [cinematicDone, setCinematicDone]   = useState(false)
  const [unlockedName,  setUnlockedName]    = useState('')
  const [isUnlocked,    setIsUnlocked]      = useState(false)
  const [cluesSolved,   setCluesSolved]     = useState(false)
  const [giftOpened,    setGiftOpened]      = useState(false)
  const [wishMade,      setWishMade]        = useState(false)
  const [isMusicOn,     setIsMusicOn]       = useState(false)

  const bgMusicRef = useRef(null)
  const isMusicOnRef = useRef(false)

  const initBgMusic = () => {
    if (!bgMusicRef.current) {
      bgMusicRef.current = new Howl({
        src: ['/music/bg-melody.mp3'],
        loop: true,
        volume: 0.28,
      })
    }
  }

  const toggleMusic = () => {
    initBgMusic()
    if (isMusicOnRef.current) {
      bgMusicRef.current.pause()
      isMusicOnRef.current = false
      setIsMusicOn(false)
    } else {
      bgMusicRef.current.play()
      isMusicOnRef.current = true
      setIsMusicOn(true)
    }
  }

  const startMusicOnce = () => {
    if (!isMusicOnRef.current) {
      initBgMusic()
      bgMusicRef.current.play()
      isMusicOnRef.current = true
      setIsMusicOn(true)
    }
  }

  // Browsers block autoplay until the user interacts with the page.
  // This catches the very first click/tap/keypress ANYWHERE on the
  // site (even before the cinematic intro is tapped) and starts the
  // music immediately, so it plays as early as possible.
  useEffect(() => {
    const startOnFirstInteraction = () => {
      startMusicOnce()
      window.removeEventListener('click', startOnFirstInteraction)
      window.removeEventListener('touchstart', startOnFirstInteraction)
      window.removeEventListener('keydown', startOnFirstInteraction)
    }
    window.addEventListener('click', startOnFirstInteraction)
    window.addEventListener('touchstart', startOnFirstInteraction)
    window.addEventListener('keydown', startOnFirstInteraction)
    return () => {
      window.removeEventListener('click', startOnFirstInteraction)
      window.removeEventListener('touchstart', startOnFirstInteraction)
      window.removeEventListener('keydown', startOnFirstInteraction)
    }
  }, [])

  return (
    <AppContext.Provider value={{
      cinematicDone, setCinematicDone,
      unlockedName,  setUnlockedName,
      isUnlocked,    setIsUnlocked,
      cluesSolved,   setCluesSolved,
      giftOpened,    setGiftOpened,
      wishMade,      setWishMade,
      isMusicOn,     toggleMusic, startMusicOnce,
    }}>
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => useContext(AppContext)