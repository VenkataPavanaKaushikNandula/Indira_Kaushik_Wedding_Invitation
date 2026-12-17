import { wedding } from '../config/wedding'
import { has } from '../lib/helpers'
import { useLang } from '../lib/i18n'
import { Divider, Icon } from './Ornaments'

const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, '')}`

/* ------------------------------------------------------------ */
/*  Contact — right after the RSVP, with a Call button each      */
/* ------------------------------------------------------------ */
export function Contact() {
  const { t } = useLang()
  const people = wedding.contacts.filter((c) => has(c.phone))
  if (!people.length) return null
  return (
    <section className="section contact" id="contact" aria-labelledby="contact-heading">
      <p className="contact-lead" id="contact-heading">
        {t('For any information, please reach out to', 'ఏదైనా సమాచారం కోసం దయచేసి సంప్రదించండి')}
      </p>
      <div className="contact-list">
        {people.map((c) => (
          <div key={c.phone} className="contact-card">
            <div>
              <p className="contact-name">{t(c.name, c.nameTelugu)}</p>
              <p className="contact-phone">{c.phone.replace(/^\+1\s*/, '')}</p>
            </div>
            <a className="pill solid contact-call" href={telHref(c.phone)} aria-label={`${t('Call', 'కాల్ చేయండి')} ${c.name}`}>
              <Icon.Phone /> {t('Call', 'కాల్')}
            </a>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ------------------------------------------------------------ */
/*  Gifts                                                        */
/* ------------------------------------------------------------ */
const GiftIcon = () => (
  <svg viewBox="0 0 48 48" aria-hidden="true" className="gift-icon">
    <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
      <rect x="8" y="20" width="32" height="22" rx="2" />
      <rect x="5" y="13" width="38" height="8" rx="2" />
      <path d="M24 13v29" />
      <path d="M24 13c-3-7-12-8-12-3 0 3 5 3 12 3zM24 13c3-7 12-8 12-3 0 3-5 3-12 3z" />
    </g>
  </svg>
)

export function Gifts() {
  const { t } = useLang()
  const g = wedding.gifts
  if (!g.enabled) return null
  return (
    <section className="section gifts" id="gifts" aria-labelledby="gifts-heading">
      <p className="gifts-eyebrow">{t(g.eyebrow, g.eyebrowTelugu)}</p>
      <GiftIcon />
      <h2 id="gifts-heading" className="gifts-title">
        {t(g.title, g.titleTelugu)}
      </h2>
      <Divider className="divider" />
      <p className="gifts-text">{t(g.text, g.textTelugu)}</p>
      {has(g.buttonUrl) && (
        <a className="pill solid gifts-btn" href={g.buttonUrl} target="_blank" rel="noopener noreferrer">
          {t(g.buttonLabel, g.buttonLabelTelugu)}
        </a>
      )}
      {has(g.email) && (
        <p className="gifts-email">
          {t(g.emailNote, g.emailNoteTelugu)}
          <a href={`mailto:${g.email}`}>{g.email}</a>
        </p>
      )}
    </section>
  )
}
