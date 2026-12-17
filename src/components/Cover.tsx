import { useEffect, useState } from 'react'
import { wedding } from '../config/wedding'
import { couple, has, prefersReducedMotion } from '../lib/helpers'
import { useLang } from '../lib/i18n'

/** onTap: the invitation starts fading in underneath; onOpen: animation finished */
type Props = { onTap: () => void; onOpen: () => void }

/**
 * Tap-to-open first screen. The artwork is split in two along the empty
 * space between the hands; on tap the halves glide apart to reveal the
 * invitation underneath.
 */
export function Cover({ onTap, onOpen }: Props) {
  const [opening, setOpening] = useState(false)
  const tx = wedding.text
  const { t } = useLang()
  const names = couple()
    .map((p) => t(p.displayName || p.fullName, p.displayNameTelugu || p.fullNameTelugu))
    .filter(has)
    .join(' & ')
  const img = wedding.images.intro
  const art = has(img) ? { backgroundImage: `url(${img})` } : undefined

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [])

  const open = () => {
    if (opening) return
    setOpening(true)
    onTap()
    window.setTimeout(onOpen, prefersReducedMotion() ? 300 : 1500)
  }

  return (
    <div
      className={`intro ${opening ? 'is-opening' : ''} ${has(img) ? '' : 'no-art'}`}
      role="dialog"
      aria-modal="true"
      aria-label={t(tx.heading, tx.headingTelugu)}
      onClick={open}
    >
      <div className="intro-stage">
        <div className="intro-half top" style={art} aria-hidden="true" />
        <div className="intro-half bottom" style={art} aria-hidden="true" />

        <div className="intro-center">
          {/* the click bubbles up to the whole screen's handler */}
          <button type="button" className="intro-btn">
            {t(tx.openButton || 'Tap to Open', tx.openButtonTelugu)}
          </button>
          {has(names) && <p className="intro-sub">{names}</p>}
        </div>
      </div>
    </div>
  )
}
