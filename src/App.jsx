import { useEffect } from 'react'
import { AppProvider, useApp } from './context/AppContext'

import CinematicIntro    from './components/CinematicIntro'
import MusicPlayer       from './components/MusicPlayer'
import FloatingParticles from './components/FloatingParticles'

import HeroPage          from './pages/HeroPage'
import UnlockPage        from './pages/UnlockPage'
import CluePage          from './pages/CluePage'
import CountdownPage     from './pages/CountdownPage'
import MemoriesPage      from './pages/MemoriesPage'
import LetterPage        from './pages/LetterPage'
import VoiceNotePage     from './pages/VoiceNotePage'
import GiftPage          from './pages/GiftPage'
import NightWishPage     from './pages/NightWishPage'
import MemoryReelPage    from './pages/MemoryReelPage'
import FinalePage        from './pages/FinalePage'

function AppInner() {
  const { cinematicDone, isUnlocked, cluesSolved } = useApp()

  return (
    <>
      {/* Cinematic intro overlay */}
      <CinematicIntro />

      {/* Always-visible ambient elements */}
      <FloatingParticles />
      <MusicPlayer />

      {/* Page sections — always rendered, scroll-animated in */}
      <main>
        <HeroPage />
        <UnlockPage />

        {/* Gate: show clue page after name is entered */}
        {isUnlocked && <CluePage />}

        {/* Gate: show rest only after all clues are solved */}
        {isUnlocked && cluesSolved && (
          <>
            <CountdownPage />
            <MemoriesPage />
            <LetterPage />
            <VoiceNotePage />
            <GiftPage />
            <NightWishPage />
            <MemoryReelPage />
            <FinalePage />
          </>
        )}
      </main>
    </>
  )
}

export default function App() {
  return (
    <AppProvider>
      <AppInner />
    </AppProvider>
  )
}