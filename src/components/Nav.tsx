import { wedding } from '../config/wedding'
import { hasReception, pageUrl, whatsappShareUrl } from '../lib/helpers'
import { useLang } from '../lib/i18n'
import { Icon } from './Ornaments'

/** English / తెలుగు tabs, fixed at the top of the screen */
export function LangToggle() {
  const { lang, setLang } = useLang()
  return (
    <div className="lang-toggle" role="group" aria-label="Language · భాష">
      <button type="button" aria-pressed={lang === 'en'} onClick={() => setLang('en')}>
        English
      </button>
      <button type="button" className="te-label" aria-pressed={lang === 'te'} onClick={() => setLang('te')}>
        తెలుగు
      </button>
    </div>
  )
}

/** Quick links fixed at the bottom of the screen */
export function BottomNav() {
  const { t } = useLang()
  return (
    <nav className="bottom-nav no-print" aria-label={t('Invitation menu', 'ఆహ్వాన మెనూ')}>
      <a href="#save-the-date">
        <Icon.Clock />
        <span>{t('Muhurtham', 'ముహూర్తం')}</span>
      </a>
      {hasReception() && (
        <a href="#reception">
          <Icon.Cheers />
          <span>{t('Reception', 'రిసెప్షన్')}</span>
        </a>
      )}
      <a href="#venue">
        <Icon.Pin />
        <span>{t('Venue', 'వేదిక')}</span>
      </a>
      {wedding.rsvp.enabled && (
        <a href="#rsvp" className="nav-rsvp">
          <Icon.Heart />
          <span>{t('RSVP', 'హాజరు')}</span>
        </a>
      )}
      {wedding.features.whatsappShare && (
        <a href={whatsappShareUrl(pageUrl())} target="_blank" rel="noopener noreferrer">
          <Icon.Share />
          <span>{t('Share', 'పంపండి')}</span>
        </a>
      )}
    </nav>
  )
}
