import { useCallback, useEffect, useState } from 'react'
import { wedding } from './config/wedding'
import { has, prefersReducedMotion } from './lib/helpers'
import { LangProvider } from './lib/i18n'
import { Cover } from './components/Cover'
import { GoldDefs } from './components/Ornaments'
import { Banner, Celebrate, Footer, Hero, Invitation, Mantram, Rituals, SaveTheDate, Venue } from './components/Sections'
import { Contact, Gifts } from './components/Extras'
import { Reception } from './components/Reception'
import { Rsvp } from './components/Rsvp'
import { Petals } from './components/Petals'
import { BottomNav, LangToggle } from './components/Nav'
import { useScrollReveal } from './components/Premium'

export default function App() {
  // ?open skips the cover (handy for testing or linking straight to RSVP)
  const skip = typeof window !== 'undefined' && /[?&]open\b/.test(window.location.search)
  const [opened, setOpened] = useState(skip) // invitation visible
  const [coverGone, setCoverGone] = useState(skip)
  const [showPetals, setShowPetals] = useState(false)

  useScrollReveal(opened)

  // the rose petals begin as the Srinivasa Kalyanam picture fades in
  useEffect(() => {
    if (!opened || prefersReducedMotion() || !wedding.features.floatingPetals) return
    const id = window.setTimeout(() => setShowPetals(true), 450)
    return () => window.clearTimeout(id)
  }, [opened])
  const petalsDone = useCallback(() => setShowPetals(false), [])

  return (
    <LangProvider>
      <GoldDefs />
      {has(wedding.images.backdrop) && (
        <div className="backdrop" style={{ backgroundImage: `url(${wedding.images.backdrop})` }} aria-hidden="true" />
      )}
      <LangToggle />
      {!coverGone && <Cover onTap={() => setOpened(true)} onOpen={() => setCoverGone(true)} />}
      {showPetals && <Petals onDone={petalsDone} />}

      <main className={`page ${opened ? 'is-revealed' : ''}`} aria-hidden={!opened}>
        <div className="card">
          <Banner />
          <div className="card-inner">
            <Mantram />
          </div>
          <Hero />
          <div className="card-inner">
            <Invitation />
            <SaveTheDate />
            <Reception />
            <Venue />
            <Rsvp />
            <Contact />
            <Gifts />
            <Celebrate />
            <Rituals />
            <Footer />
          </div>
        </div>
      </main>
      {opened && <BottomNav />}
    </LangProvider>
  )
}
