import { Fragment, useEffect, useState, type ReactNode } from 'react'
import qrcode from 'qrcode-generator'
import { wedding } from '../config/wedding'
import {
  canMakeCalendar,
  couple,
  downloadIcs,
  filled,
  googleCalendarUrl,
  has,
  hasReception,
  pageUrl,
  receptionEvent,
  weddingEvent,
  whatsappShareUrl,
} from '../lib/helpers'
import { useLang } from '../lib/i18n'
import { Divider, DotRule, Icon, Kolam, Kumbham } from './Ornaments'
import { Footprints } from './Decor'

const img = wedding.images
type Person = ReturnType<typeof couple>[number]

/* ------------------------------------------------------------ */
export function SectionTitle({ title, sub, id }: { title: string; sub?: string; id?: string }) {
  if (!has(title)) return null
  return (
    <header className="section-title">
      <h2 id={id}>{title}</h2>
      {has(sub) && <p className="eyebrow">{sub}</p>}
      <Divider className="divider" />
    </header>
  )
}

/* ------------------------------------------------------------ */
/*  Banner — Srinivasa Kalyanam fades in under a soft gold light */
/* ------------------------------------------------------------ */
export function Banner() {
  const { t } = useLang()
  const tx = wedding.text
  if (!has(img.banner)) return null
  return (
    <div className="banner">
      <p className="banner-text">
        {t(tx.auspicious, tx.auspiciousTelugu)
          .split('·')
          .map((w) => w.trim())
          .filter(Boolean)
          .map((w, i) => (
            <Fragment key={w}>
              {i > 0 && <i aria-hidden="true">✦</i>}
              <span>{w}</span>
            </Fragment>
          ))}
      </p>
      <div className="banner-frame">
        <div
          className="banner-art"
          role="img"
          aria-label={t('Sri Rama parivaram at the divine wedding', 'శ్రీ సీతారాముల కళ్యాణం – శ్రీరామ పరివారం')}
          style={{ backgroundImage: `url(${img.banner})` }}
        />
        <span className="banner-sheen" aria-hidden="true" />
      </div>
    </div>
  )
}

/* ------------------------------------------------------------ */
/*  Mantram — the shlokas at the start                           */
/* ------------------------------------------------------------ */
export function Mantram() {
  const { isTe } = useLang()
  const shlokas = wedding.text.shlokas
  if (!shlokas.length) return null
  return (
    <section className="section mantram" aria-label={isTe ? 'శ్లోకములు' : 'Shlokas'}>
      {has(img.ganesha) ? (
        <img className="kalasam ganesha" src={img.ganesha} alt={isTe ? 'శ్రీ గణేశుడు' : 'Lord Ganesha'} />
      ) : has(img.kalasam) ? (
        <img className="kalasam" src={img.kalasam} alt="" />
      ) : (
        <Kumbham className="kumbham" />
      )}
      {!isTe && shlokas.map((s, i) => (
        <p key={i} className="shloka">
          {s.english.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </p>
      ))}
    </section>
  )
}

/* ------------------------------------------------------------ */
/*  Hero — names, date and place                                 */
/*  Phone: written in the sky of the picture.                    */
/*  Laptop: words on the left, the picture framed on the right.  */
/* ------------------------------------------------------------ */
export function Hero() {
  const { t } = useLang()
  const tx = wedding.text
  const c = wedding.ceremony
  const v = wedding.venue
  const [first, second] = couple()
  const short = (p: Person) => t(p.displayName || p.fullName, p.displayNameTelugu || p.fullNameTelugu)
  const place = t(filled([v.city, v.state]).join(', '), v.placeTelugu)
  return (
    <header className="hero hero-plain" id="home">
      <div className="hero-copy">
        <p className="hero-heading">{t(tx.heading, tx.headingTelugu)}</p>
        <h1 className="hero-names">
          {has(short(first)) && <span>{short(first)}</span>}
          {has(short(first)) && has(short(second)) && <i>&amp;</i>}
          {has(short(second)) && <span>{short(second)}</span>}
        </h1>
        <DotRule className="hero-rule" />
        {has(c.dateDisplay) && <p className="hero-date">{t(c.dateDisplay, c.dateDisplayTelugu)}</p>}
        {has(place) && <p className="hero-place">{place}</p>}
      </div>
      {has(img.hero) && (
        <img
          className="hero-couple"
          src={img.hero}
          alt={t('The bride and groom walking around the sacred fire', 'హోమ గుండం చుట్టూ నడుస్తున్న వధూవరులు')}
        />
      )}
    </header>
  )
}

/* ------------------------------------------------------------ */
/*  Invitation — worded like the printed card                    */
/* ------------------------------------------------------------ */
/**
 * The invitation letter — one block, one font, one size, like a printed
 * శుభలేఖ. The Telugu wording is shown exactly as written in wedding.ts.
 */
export function Invitation() {
  const { t, isTe } = useLang()
  const tx = wedding.text
  const c = wedding.ceremony
  return (
    <section className="section invitation" id="invite" aria-labelledby="invite-heading">
      {has(img.kolam) ? (
        <img className="kolam-watermark kolam-img" src={img.kolam} alt="" aria-hidden="true" />
      ) : (
        <Kolam className="kolam-watermark" />
      )}
      <div className={`patrika ${isTe ? '' : 'patrika-en'}${has(img.floralCorner) ? ' has-flowers' : ''}`}>
        {has(img.floralCorner) && (
          <>
            <img className="p-flowers left" src={img.floralCorner} alt="" aria-hidden="true" />
            <img className="p-flowers right" src={img.floralCorner} alt="" aria-hidden="true" />
          </>
        )}
        <p className="p-auspicious">
          {t(tx.auspicious, tx.auspiciousTelugu)
            .split('·')
            .map((w) => (
              <span key={w}>{w.trim()}</span>
            ))}
        </p>
        {isTe &&
          tx.shlokas.map((sh, i) => (
            <p key={i} className="p-shloka">
              {sh.telugu.map((l) => (
                <span key={l}>{l}</span>
              ))}
            </p>
          ))}

        <h2 id="invite-heading" className="p-title">
          {t(tx.heading, tx.headingTelugu)}
        </h2>
        <p className="p-strong">{t(tx.invocation, tx.invocationTelugu)}</p>

        {isTe && has(c.panchangamTelugu) && (
          <p className="p-lines p-panchangam">
            {c.panchangamTelugu.map((l) => (
              <span key={l}>{l}</span>
            ))}
          </p>
        )}

        {tx.letter.map((line, i) => {
          if (line.kind === 'name') {
            const n = isTe ? line.te : line.en
            return (
              <p key={i} className="p-namerow">
                {has(n.before) && <small>{n.before} </small>}
                <b className="p-name">{n.name}</b>
                {has(n.after) && <small> {n.after}</small>}
              </p>
            )
          }
          if (line.kind === 'hosts') {
            const h = isTe ? line.te : line.en
            return (
              <div key={i} className="p-hosts">
                <p className="p-hosts-lead">{h.lead}</p>
                <div className="p-hosts-groups">
                  {h.groups.map((g) => (
                    <div key={g.label}>
                      <p className="p-hosts-label">{g.label}</p>
                      {g.names.map((n) => (
                        <p key={n} className="p-hosts-name">
                          {n}
                        </p>
                      ))}
                    </div>
                  ))}
                </div>
                <p className="p-hosts-couple">{h.couple}</p>
              </div>
            )
          }
          if (line.kind === 'lines')
            return (
              <p key={i} className={`p-lines p-block ${line.signature ? 'p-signature' : ''}`}>
                {(isTe ? line.te : line.en).map((l, k) => (k === 0 && !line.signature ? <b key={l}>{l}</b> : <span key={l}>{l}</span>))}
              </p>
            )
          return (
            <p key={i} className={line.kind === 'strong' ? 'p-strong' : undefined}>
              {isTe ? line.te : line.en}
            </p>
          )
        })}

        <p className="p-strong p-blessing">{t(tx.closingBlessing, tx.closingBlessingTelugu)}</p>
      </div>

      {has(img.couplePhoto) && <img className="couple-photo" src={img.couplePhoto} alt="" />}
    </section>
  )
}

/* ------------------------------------------------------------ */
/*  Muhurtham — Sumuhurtham, venue and lunch, as on the card,    */
/*  on the temple-and-banana frame                               */
/* ------------------------------------------------------------ */
/* ------------------------------------------------------------ */
/*  Countdown                                                    */
/* ------------------------------------------------------------ */
function Countdown() {
  const { t } = useLang()
  const target = new Date(wedding.ceremony.muhurthamISO).getTime()
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(id)
  }, [])
  if (!wedding.features.countdown || Number.isNaN(target)) return null
  const diff = target - now
  if (diff <= 0) return <p className="countdown-done">{t('Today we celebrate!', 'ఈ రోజే శుభ ముహూర్తం!')}</p>
  const cells: [number, string][] = [
    [Math.floor(diff / 86_400_000), t('Days', 'రోజులు')],
    [Math.floor((diff % 86_400_000) / 3_600_000), t('Hours', 'గంటలు')],
    [Math.floor((diff % 3_600_000) / 60_000), t('Minutes', 'నిమిషాలు')],
    [Math.floor((diff % 60_000) / 1000), t('Seconds', 'సెకన్లు')],
  ]
  return (
    <div className="countdown" role="timer" aria-label={t('Countdown to the muhurtham', 'శుభ ముహూర్తానికి కౌంట్‌డౌన్')}>
      {cells.map(([n, label]) => (
        <div key={label} className="count-cell">
          <span className="count-num">{String(n).padStart(2, '0')}</span>
          <span className="count-label">{label}</span>
        </div>
      ))}
    </div>
  )
}

/* ------------------------------------------------------------ */
/*  Save the Date — marquee sign, Sita & Rama on the kolam,     */
/*  names, countdown and calendar                                */
/* ------------------------------------------------------------ */
export function SaveTheDate() {
  const { t } = useLang()
  const c = wedding.ceremony
  const url = pageUrl()
  const [first, second] = couple()
  const short = (p: Person) => t(p.displayName || p.fullName, p.displayNameTelugu || p.fullNameTelugu)
  return (
    <section className="section save-date" id="save-the-date" aria-labelledby="save-date-heading">
      {has(img.kalasam) && (
        <>
          <img className="std-kalasam left" src={img.kalasam} alt="" aria-hidden="true" />
          <img className="std-kalasam right" src={img.kalasam} alt="" aria-hidden="true" />
        </>
      )}

      <div className="marquee">
        <h2 id="save-date-heading">{t('Save the Date', 'ఈ తేదీ గుర్తుంచుకోండి')}</h2>
      </div>

      {has(img.saveTheDateCouple) && (
        <div className="std-stage">
          {has(img.kolam) && <img className="std-kolam" src={img.kolam} alt="" aria-hidden="true" />}
          <img className="std-couple" src={img.saveTheDateCouple} alt={t('Sita and Rama', 'సీతారాములు')} loading="lazy" />
        </div>
      )}

      <p className="std-names">
        <span>{short(first)}</span>
        <i>&amp;</i>
        <span>{short(second)}</span>
      </p>
      <p className="std-tagline">{t('are tying the knot forever…', 'ఏడడుగుల బంధంతో ఒక్కటవుతున్నారు…')}</p>
      <p className="std-date">
        {t(c.dateDisplay, c.dateDisplayTelugu)} · {t(c.muhurthamTime, c.muhurthamTimeTelugu)}
      </p>

      <Countdown />

      {wedding.features.addToCalendar && canMakeCalendar() && (
        <div className="pill-row no-print">
          <a className="pill solid" href={googleCalendarUrl(url)} target="_blank" rel="noopener noreferrer">
            <Icon.Calendar /> {t('Google Calendar', 'గూగుల్ క్యాలెండర్')}
          </a>
          <button type="button" className="pill" onClick={() => downloadIcs(url)}>
            <Icon.Calendar /> Apple / Outlook
          </button>
          {hasReception() && (
            <button type="button" className="pill" onClick={() => downloadIcs(url, [weddingEvent(), receptionEvent()])}>
              <Icon.Calendar /> {t('Both events', 'రెండు వేడుకలూ')}
            </button>
          )}
        </div>
      )}
    </section>
  )
}

/* ------------------------------------------------------------ */
/*  Saptapadi — seven golden footprints leading to the mandapam  */
/* ------------------------------------------------------------ */
function Saptapadi() {
  const { t, isTe } = useLang()
  const sp = wedding.saptapadi
  if (!sp.steps.length) return null
  return (
    <div className="saptapadi step-reveal" id="saptapadi" role="region" aria-labelledby="saptapadi-heading">
      <div
        className={`sp-hero ${has(img.saptapadiHero) ? 'has-art' : ''}`}
        style={has(img.saptapadiHero) ? { backgroundImage: `url(${img.saptapadiHero})` } : undefined}
      >
        <SectionTitle id="saptapadi-heading" title={t(sp.title, sp.titleTelugu)} sub={sp.subtitle} />
      </div>
      <p className="sp-intro">{t(sp.intro, sp.introTelugu)}</p>

      <ol className="sp-path">
        {sp.steps.map((st, i) => (
          <li key={st.ordinal} className="sp-step step-reveal" style={{ ['--i' as string]: i }}>
            <div className="sp-foot" aria-hidden="true">
              <Footprints className="sp-foot-svg" />
              <span>{i + 1}</span>
            </div>
            <div className="sp-card">
              <p className="sp-ordinal">
                {st.ordinalTelugu} · {st.ordinal}
              </p>
              <h3>{t(st.heading, st.headingTelugu)}</h3>
              <p className="sp-mantra">{t(st.mantra, st.mantraTelugu)}</p>
              <p className="sp-text">{isTe ? st.textTelugu : st.text}</p>
              <p className="sp-text-alt">{isTe ? st.text : st.textTelugu}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="sp-end step-reveal">
        {has(img.homa) && (
          <img
            className="homa"
            src={img.homa}
            alt={t('The sacred fire in a carved homa kundam', 'హోమ గుండంలో అగ్ని')}
            loading="lazy"
          />
        )}
        <p className="homa-caption">{t('With the sacred fire as our witness', 'అగ్ని సాక్షిగా')}</p>
        <p className="sp-closing">{t(sp.closing, sp.closingTelugu)}</p>
        <p className="sp-note">{t(sp.note, sp.noteTelugu)}</p>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------ */
/*  Venue & directions                                           */
/* ------------------------------------------------------------ */
export function Venue() {
  const { t, tl } = useLang()
  const v = wedding.venue
  const c = wedding.ceremony
  const r = wedding.reception
  const url = pageUrl()
  const places = [
    {
      key: 'wedding',
      event: t('Wedding · Muhurtham', 'వివాహం · ముహూర్తం'),
      when: `${t(c.dateDisplay, c.dateDisplayTelugu)} · ${t(c.muhurthamTime, c.muhurthamTimeTelugu)}`,
      extra: has(c.lunchLine) ? t(c.lunchLine, c.lunchLineTelugu) : '',
      name: t(v.name, v.nameTelugu),
      hall: '',
      note: '',
      address: tl(v.addressLines, v.addressLinesTelugu).filter((l) => !/^(United States|అమెరికా)$/.test(l)).join(', '),
      directions: v.directionsUrl || v.mapsUrl,
      calendar: canMakeCalendar() ? googleCalendarUrl(url) : '',
    },
    ...(hasReception()
      ? [
          {
            key: 'reception',
            event: t(r.eventName, r.eventNameTelugu),
            when: `${t(r.dateDisplay, r.dateDisplayTelugu)} · ${t(r.timeDisplay, r.timeDisplayTelugu)}`,
            extra: has(r.food) ? t(r.food, r.foodTelugu) : '',
            name: t(r.venueName, r.venueNameTelugu),
            hall: has(r.hall) ? t(r.hall, r.hallTelugu) : '',
            note: has(r.arrivalNote) ? t(r.arrivalNote, r.arrivalNoteTelugu) : '',
            address: tl(r.addressLines, r.addressLinesTelugu).filter((l) => !/^(United States|అమెరికా)$/.test(l)).join(', '),
            directions: r.directionsUrl || r.mapsUrl,
            calendar: googleCalendarUrl(url, receptionEvent()),
          },
        ]
      : []),
  ].filter((p) => has(p.name))
  if (!places.length) return null
  return (
    <section
      className={`section venue${has(img.venue) ? ' venue-bg' : ''}`}
      id="venue"
      aria-labelledby="venue-heading"
      style={has(img.venue) ? ({ '--venue-bg': `url(${new URL(img.venue, document.baseURI).href})` } as React.CSSProperties) : undefined}
    >
      <SectionTitle id="venue-heading" title={t(places.length > 1 ? 'Venues' : 'Venue', 'వేదికలు')} />
      <div className="places">
        {places.map((p) => (
          <article key={p.key} className="place">
            <p className="place-event">{p.event}</p>
            <p className="place-when">{p.when}</p>
            {has(p.extra) && <p className="place-extra">{p.extra}</p>}
            <h3 className="place-name">{p.name}</h3>
            {has(p.hall) && <p className="place-hall">{p.hall}</p>}
            <p className="place-address">{keepTogether(p.address)}</p>
            {has(p.note) && <p className="place-note">{keepTogether(p.note)}</p>}
            <div className="place-actions no-print">
              {has(p.directions) && (
                <a className="pill solid" href={p.directions} target="_blank" rel="noopener noreferrer">
                  <Icon.Pin /> {t('Directions', 'దారి')}
                </a>
              )}
              {wedding.features.addToCalendar && has(p.calendar) && (
                <a className="pill" href={p.calendar} target="_blank" rel="noopener noreferrer">
                  <Icon.Calendar /> {t('Calendar', 'క్యాలెండర్')}
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

/* ------------------------------------------------------------ */
/** Never break a number like 404-2 at its hyphen */
const keepTogether = (s: string) => s.replace(/(\d)-(\d)/g, '$1-\u2060$2')

/* ------------------------------------------------------------ */
/*  "We can't wait to celebrate with you" — after the Gifts      */
/* ------------------------------------------------------------ */
export function Celebrate() {
  const { t, tl } = useLang()
  const tx = wedding.text
  return (
    <section className="section celebrate" aria-label={t('With love', 'ప్రేమతో')}>
      <Divider className="divider" />
      <p className="closing-lines">
        {tl(tx.finalLines, tx.finalLinesTelugu).map((l) => (
          <span key={l}>{l}</span>
        ))}
      </p>
      <p className="closing-from">
        <span>{t(tx.fromLabel, tx.fromLabelTelugu)}</span>
        <b>{t(tx.fromFamilies, tx.fromFamiliesTelugu)}</b>
      </p>
      <Divider className="divider" />
    </section>
  )
}

/* ------------------------------------------------------------ */
/*  Rituals — the meaning of each step of a Telugu wedding       */
/* ------------------------------------------------------------ */
export function Rituals() {
  const { t, isTe } = useLang()
  const r = wedding.rituals
  if (!r.steps.length) return null
  return (
    <section className="section rituals" id="rituals" aria-labelledby="rituals-heading">
      <SectionTitle id="rituals-heading" title={t(r.title, r.titleTelugu)} sub={t(r.subtitle, r.subtitleTelugu)} />

      <div className="blessing-poem">
        {has(r.poemImage) && <img className="poem-feet" src={r.poemImage} alt="" loading="lazy" />}
        <p className="poem-lines">
          {(isTe ? r.poemTelugu : r.poem).map((l) => (
            <span key={l}>{l}</span>
          ))}
        </p>
      </div>

      <ol className="ritual-grid">
        {r.steps.map((st, i) => (
          <li key={st.name} className="ritual">
            <span className="ritual-num">{i + 1}</span>
            <img src={st.image} alt="" loading="lazy" />
            <h3>{t(st.name, st.nameTelugu)}</h3>
            <p>{t(st.meaning, st.meaningTelugu)}</p>
          </li>
        ))}
      </ol>

      {has(r.feature.image) && (
        <div className="ritual-feature">
          <img src={r.feature.image} alt={t('Sita and Rama at talambralu', 'సీతారాముల తలంబ్రాలు')} loading="lazy" />
          <div>
            <h3>{t(r.feature.title, r.feature.titleTelugu)}</h3>
            <p className="poem-lines">
              {(isTe ? r.feature.linesTelugu : r.feature.lines).map((l) => (
                <span key={l}>{l}</span>
              ))}
            </p>
          </div>
        </div>
      )}

      <Saptapadi />
    </section>
  )
}

/* ------------------------------------------------------------ */
/*  Footer                                                       */
/* ------------------------------------------------------------ */
function QrCode({ url }: { url: string }) {
  const qr = qrcode(0, 'M')
  qr.addData(url)
  qr.make()
  const svg = qr.createSvgTag({ cellSize: 4, margin: 2, scalable: true })
  return <div className="qr" role="img" aria-label="QR code" dangerouslySetInnerHTML={{ __html: svg }} />
}

function Pill({ children, ...rest }: { children: ReactNode } & React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a className="pill" {...rest}>
      {children}
    </a>
  )
}

export function Footer() {
  const { t } = useLang()
  const tx = wedding.text
  const f = wedding.features
  const url = pageUrl()
  return (
    <footer className="section footer">
      <p className="final-blessing">{t(tx.closingBlessing, tx.closingBlessingTelugu)}</p>

      <div className="pill-row footer-actions no-print">
        {f.whatsappShare && (
          <Pill href={whatsappShareUrl(url)} target="_blank" rel="noopener noreferrer">
            <Icon.Share /> {t('Share on WhatsApp', 'వాట్సాప్‌లో పంపండి')}
          </Pill>
        )}
        {f.downloadPdf && (
          <Pill
            href="#"
            onClick={(e) => {
              e.preventDefault()
              window.print()
            }}
          >
            <Icon.Print /> {t('Save as PDF', 'PDF గా సేవ్ చేయండి')}
          </Pill>
        )}
      </div>

      {f.qrCode && url.startsWith('http') && (
        <div className="qr-wrap">
          <QrCode url={url} />
          <p className="small-note">{t('Scan to open this invitation', 'ఈ ఆహ్వానాన్ని తెరవడానికి స్కాన్ చేయండి')}</p>
        </div>
      )}

      <Divider className="divider footer-divider" />
    </footer>
  )
}
