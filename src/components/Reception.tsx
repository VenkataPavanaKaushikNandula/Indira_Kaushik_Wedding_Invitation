import { wedding } from '../config/wedding'
import { has, hasReception } from '../lib/helpers'
import { useLang } from '../lib/i18n'
import { Icon } from './Ornaments'
import { SectionTitle } from './Sections'

/* ------------------------------------------------------------ */
/*  Reception — an evening on a flower-decked stage              */
/* ------------------------------------------------------------ */
export function Reception() {
  const { t } = useLang()
  const r = wedding.reception
  if (!hasReception()) return null
  return (
    <section className="section reception" id="reception" aria-labelledby="reception-heading">
      <SectionTitle id="reception-heading" title={t(r.eventName, r.eventNameTelugu)} sub={t(r.tagline, r.taglineTelugu)} />

      <div className="rx-layout">
        <div className="rx-frame">
          {has(r.image) ? (
            <img
              className="rx-image"
              src={r.image}
              alt={t('Kaushik and Indira dancing together', 'కలిసి నృత్యం చేస్తున్న కౌశిక్ & ఇందిర')}
              loading="lazy"
            />
          ) : (
            <ReceptionScene label={t('A couple exchanging garlands on a lamp-lit reception stage', 'దీపాల వెలుగులో పూలదండలు మార్చుకుంటున్న వధూవరులు')} />
          )}
        </div>

        <div className="rx-details">
          <dl className="rx-facts">
            <div>
              <dt>
                <Icon.Calendar /> {t('Date', 'తేదీ')}
              </dt>
              <dd>{t(r.dateDisplay, r.dateDisplayTelugu)}</dd>
            </div>
            <div>
              <dt>
                <Icon.Clock /> {t('Time', 'సమయం')}
              </dt>
              <dd>
                {t(r.timeDisplay, r.timeDisplayTelugu)}
                <small>{t(wedding.ceremony.timeZoneName, wedding.ceremony.timeZoneNameTelugu)}</small>
              </dd>
            </div>
            {has(r.food) && (
              <div>
                <dt>
                  <Icon.Heart /> {t('Dinner', 'విందు')}
                </dt>
                <dd>
                  {t(r.food, r.foodTelugu)}
                </dd>
              </div>
            )}
            <div>
              <dt>
                <Icon.Pin /> {t('Venue', 'వేదిక')}
              </dt>
              <dd>
                <strong>{t(r.venueName, r.venueNameTelugu)}</strong>
                {has(r.hall) && <span className="rx-hall">{t(r.hall, r.hallTelugu)}</span>}
                <a className="rx-where" href="#venue">
                  {t('Address & directions below', 'చిరునామా, దారి క్రింద')}
                </a>
              </dd>
            </div>
          </dl>

          {wedding.rsvp.enabled && (
            <a className="rx-rsvp no-print" href="#rsvp">
              <Icon.Heart /> {t('RSVP for the reception', 'రిసెప్షన్‌కు మీ రాకను తెలియజేయండి')}
            </a>
          )}
        </div>
      </div>

    </section>
  )
}

/* ------------------------------------------------------------ */
/*  The animated reception stage (drawn in SVG, animated in CSS) */
/* ------------------------------------------------------------ */
const CX = 200
const CY = 150
const R = 105

/** marigold & jasmine flowers along the arch */
function archFlowers() {
  const out: { x: number; y: number; c: string; r: number }[] = []
  const colors = ['#f59e1b', '#f7c53c', '#e9761a', '#fff6e4']
  let k = 0
  // the two legs
  for (let y = 292; y > CY; y -= 7.5) {
    out.push({ x: CX - R, y, c: colors[k % 4], r: k % 4 === 3 ? 2.8 : 3.6 })
    out.push({ x: CX + R, y, c: colors[k % 4], r: k % 4 === 3 ? 2.8 : 3.6 })
    k++
  }
  // the curve
  const steps = Math.round((Math.PI * R) / 7.5)
  for (let i = 0; i <= steps; i++) {
    const a = Math.PI - (i / steps) * Math.PI
    out.push({ x: CX + R * Math.cos(a), y: CY - R * Math.sin(a), c: colors[(k + i) % 4], r: (k + i) % 4 === 3 ? 2.8 : 3.6 })
  }
  return out
}
const FLOWERS = archFlowers()

/** toranam of mango leaves across the arch */
const LEAVES = Array.from({ length: 11 }, (_, i) => {
  const x = 140 + i * 12
  const sag = Math.sin((i / 10) * Math.PI) * 7
  return { x, y: 70 + sag, d: (i % 3) * 0.35 }
})

const BULB_STRANDS = Array.from({ length: 11 }, (_, i) => ({
  x: 22 + i * 35.6,
  len: 70 + ((i * 37) % 60),
}))

const BOKEH = [
  [40, 200, 9], [70, 120, 5], [338, 210, 8], [360, 110, 6], [320, 60, 4], [60, 60, 4],
  [24, 270, 6], [376, 270, 7], [140, 30, 3], [262, 24, 3], [100, 240, 4], [300, 250, 4],
]

const FALLING = Array.from({ length: 12 }, (_, i) => ({
  x: 40 + ((i * 53) % 320),
  delay: -(i * 0.9),
  dur: 7 + (i % 4),
  c: ['#c8203c', '#e9566e', '#f59e1b', '#a3122a', '#fff3e4'][i % 5],
}))

function Lamp({ x }: { x: number }) {
  return (
    <g className="rx-lamp" transform={`translate(${x} 0)`}>
      <ellipse cx="0" cy="214" rx="34" ry="26" fill="url(#rx-lampglow)" className="rx-lampglow" />
      {/* brass kuthu vilakku */}
      <path d="M-15 262h30l-4-6h-22z" fill="url(#rx-brass)" />
      <path d="M-9 256h18l-3-5h-12z" fill="url(#rx-brass)" />
      <rect x="-2" y="226" width="4" height="26" fill="url(#rx-brass)" />
      <circle cx="0" cy="238" r="3" fill="url(#rx-brass)" />
      <path d="M-14 222q14 9 28 0l-3 5q-11 5-22 0z" fill="url(#rx-brass)" />
      <path d="M-3 222q3-12 6 0" fill="url(#rx-brass)" />
      <path d="M-1.5 212l1.5-6 1.5 6z" fill="url(#rx-brass)" />
      {/* three flames */}
      {[-11, 0, 11].map((fx, i) => (
        <g key={fx} transform={`translate(${fx} ${i === 1 ? 211 : 218})`}>
          <path className="rx-flame" style={{ animationDelay: `${-i * 0.37}s` }} d="M0 0c-2.6-2-3.2-5.4 0-10 3.2 4.6 2.6 8 0 10z" fill="url(#rx-flame)" />
        </g>
      ))}
    </g>
  )
}

function Bell({ x, y, delay }: { x: number; y: number; delay: number }) {
  return (
    <g className="rx-bell" style={{ animationDelay: `${delay}s` }}>
      <line x1={x} y1={y} x2={x} y2={y + 26} stroke="#d9b468" strokeWidth="1" strokeDasharray="2 1.5" />
      <path d={`M${x - 7} ${y + 40}q0-14 7-14t7 14z`} fill="url(#rx-brass)" />
      <rect x={x - 8.5} y={y + 39} width="17" height="2.4" rx="1.2" fill="#b58a32" />
      <circle cx={x} cy={y + 43} r="1.8" fill="#8a6420" />
    </g>
  )
}

function ReceptionScene({ label }: { label: string }) {
  return (
    <svg className="rx-scene" viewBox="0 0 400 320" role="img" aria-label={label}>
      <defs>
        <radialGradient id="rx-sky" cx="50%" cy="55%" r="75%">
          <stop offset="0" stopColor="#8a2434" />
          <stop offset="0.5" stopColor="#4c0d1b" />
          <stop offset="1" stopColor="#1e050b" />
        </radialGradient>
        <radialGradient id="rx-halo" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#fff3cf" stopOpacity="0.95" />
          <stop offset="0.35" stopColor="#f7c66b" stopOpacity="0.7" />
          <stop offset="0.7" stopColor="#d9822b" stopOpacity="0.22" />
          <stop offset="1" stopColor="#d9822b" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="rx-lampglow" cx="50%" cy="40%" r="50%">
          <stop offset="0" stopColor="#ffd36b" stopOpacity="0.55" />
          <stop offset="1" stopColor="#ffb02e" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="rx-flame" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#fff7d6" />
          <stop offset="0.45" stopColor="#ffc93c" />
          <stop offset="1" stopColor="#ef6a1a" />
        </linearGradient>
        <linearGradient id="rx-brass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fbe3a0" />
          <stop offset="0.5" stopColor="#c99a3c" />
          <stop offset="1" stopColor="#7c5617" />
        </linearGradient>
        <linearGradient id="rx-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe6a3" />
          <stop offset="0.5" stopColor="#d6a647" />
          <stop offset="1" stopColor="#8c6420" />
        </linearGradient>
        <linearGradient id="rx-leaf" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6c9a3a" />
          <stop offset="1" stopColor="#2f5a1d" />
        </linearGradient>
        <linearGradient id="rx-groom" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3b1219" />
          <stop offset="1" stopColor="#24080e" />
        </linearGradient>
        <linearGradient id="rx-bride" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5a0d1f" />
          <stop offset="1" stopColor="#2c0611" />
        </linearGradient>
        <linearGradient id="rx-stage" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6a1426" />
          <stop offset="1" stopColor="#2d0710" />
        </linearGradient>
        <radialGradient id="rx-vignette" cx="50%" cy="50%" r="70%">
          <stop offset="0.6" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.55" />
        </radialGradient>
        <filter id="rx-soft" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="2.2" />
        </filter>
        <filter id="rx-rim" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="0" stdDeviation="1.6" floodColor="#ffcf7a" floodOpacity="0.75" />
        </filter>
      </defs>

      <rect width="400" height="320" fill="url(#rx-sky)" />

      {/* soft out-of-focus lights */}
      {BOKEH.map(([x, y, r], i) => (
        <circle
          key={i}
          className="rx-bokeh"
          style={{ animationDelay: `${-i * 0.7}s` }}
          cx={x}
          cy={y}
          r={r}
          fill="#ffcf73"
          filter="url(#rx-soft)"
        />
      ))}

      {/* string-light curtain */}
      {BULB_STRANDS.map((s, i) => (
        <g key={i}>
          <line x1={s.x} y1="0" x2={s.x} y2={s.len} stroke="#c9a35a" strokeOpacity="0.28" strokeWidth="0.6" />
          {Array.from({ length: Math.floor(s.len / 13) }, (_, k) => (
            <circle
              key={k}
              className="rx-bulb"
              style={{ animationDelay: `${-((i * 7 + k * 3) % 11) * 0.23}s` }}
              cx={s.x}
              cy={8 + k * 13}
              r="1.6"
              fill="#fff0b8"
            />
          ))}
        </g>
      ))}

      {/* the glow behind the couple */}
      <circle className="rx-halo" cx={CX} cy="190" r="96" fill="url(#rx-halo)" />

      {/* sparkles */}
      {[
        [150, 118], [252, 112], [130, 186], [272, 178], [200, 98], [170, 240], [236, 236],
      ].map(([x, y], i) => (
        <path
          key={i}
          className="rx-spark"
          style={{ animationDelay: `${-i * 0.55}s` }}
          d={`M${x} ${y - 4}l1 3 3 1-3 1-1 3-1-3-3-1 3-1z`}
          fill="#fff6d8"
        />
      ))}

      {/* gold arch */}
      <path
        d={`M${CX - R} 296V${CY}a${R} ${R} 0 0 1 ${2 * R} 0V296`}
        fill="none"
        stroke="url(#rx-gold)"
        strokeWidth="9"
      />
      <path
        d={`M${CX - R + 9} 296V${CY}a${R - 9} ${R - 9} 0 0 1 ${2 * (R - 9)} 0V296`}
        fill="none"
        stroke="#e7c27a"
        strokeOpacity="0.5"
        strokeWidth="1"
      />
      {FLOWERS.map((f, i) => (
        <circle key={i} cx={f.x} cy={f.y} r={f.r} fill={f.c} />
      ))}
      {/* kalasam crowning the arch */}
      <g transform={`translate(${CX} ${CY - R - 4})`}>
        <path d="M-7 0q0-9 7-9t7 9z" fill="url(#rx-brass)" />
        <path d="M-2-9q2-9 4 0z" fill="#e2b54d" />
        <circle cy="-13" r="2.2" fill="#ffd56a" />
      </g>

      {/* mango-leaf toranam */}
      <path d={`M134 70Q${CX} 86 266 70`} fill="none" stroke="#d9b468" strokeWidth="1" />
      {LEAVES.map((l, i) => (
        <g key={i} className="rx-leaf" style={{ animationDelay: `${-l.d - i * 0.2}s` }}>
          <path d={`M${l.x} ${l.y}c-4 6-4 14 0 20 4-6 4-14 0-20z`} fill="url(#rx-leaf)" />
          <path d={`M${l.x} ${l.y + 1}v18`} stroke="#9cc46a" strokeOpacity="0.5" strokeWidth="0.5" />
          {i % 2 === 0 && <circle cx={l.x + 6} cy={l.y + 2} r="2.6" fill="#f59e1b" />}
        </g>
      ))}

      {/* hanging marigold strings */}
      {[118, 282].map((x, s) => (
        <g key={x} className="rx-string" style={{ animationDelay: `${-s * 1.3}s` }}>
          {Array.from({ length: 15 }, (_, k) => (
            <circle key={k} cx={x} cy={110 + k * 7.6} r={k % 5 === 4 ? 2.4 : 3.1} fill={k % 5 === 4 ? '#fff6e4' : k % 2 ? '#f7c53c' : '#e9761a'} />
          ))}
          <path d={`M${x - 3} 228q3 8 6 0z`} fill="#c8203c" />
        </g>
      ))}

      <Bell x={109} y={98} delay={0} />
      <Bell x={291} y={98} delay={-1.6} />

      {/* stage */}
      <rect x="60" y="262" width="280" height="24" rx="2" fill="url(#rx-stage)" />
      <rect x="60" y="261" width="280" height="2.5" fill="url(#rx-gold)" />
      {Array.from({ length: 35 }, (_, i) => (
        <circle key={i} cx={64 + i * 8} cy="285" r="3.4" fill={['#e9761a', '#f7c53c', '#c8203c', '#fff6e4'][i % 4]} />
      ))}
      {/* rangoli on the floor */}
      <ellipse cx={CX} cy="304" rx="70" ry="10" fill="none" stroke="#f3d48e" strokeOpacity="0.55" strokeDasharray="1 4" strokeLinecap="round" strokeWidth="2" />
      <ellipse cx={CX} cy="304" rx="44" ry="6" fill="none" stroke="#e9761a" strokeOpacity="0.6" strokeDasharray="1 5" strokeLinecap="round" strokeWidth="2.4" />

      <Lamp x={84} />
      <Lamp x={316} />

      {/* the couple, backlit, exchanging garlands */}
      <g className="rx-couple" filter="url(#rx-rim)">
        {/* groom — silk kurta, pancha with gold border, kanduva over the shoulder */}
        <g className="rx-groom">
          <ellipse cx="176" cy="150" rx="9" ry="10.5" fill="url(#rx-groom)" />
          <path d="M184.6 148.5l3 4.2-3 .9z" fill="url(#rx-groom)" />
          <path d="M168 143q8-9 16-2-6-2-16 2z" fill="#14040a" />
          <rect x="172" y="159" width="7" height="8" fill="url(#rx-groom)" />
          <path d="M160 170q16-6 30 0l-3 44h-24z" fill="url(#rx-groom)" />
          <path d="M163 214h24l4 46h-32z" fill="url(#rx-groom)" />
          <path d="M159 255h32l.6 5h-33.2z" fill="#d6a647" />
          <path d="M175 216l1 44" stroke="#d6a647" strokeOpacity="0.55" strokeWidth="0.8" />
          <path d="M162 171l24 42" stroke="#e2b54d" strokeWidth="3" strokeOpacity="0.9" />
          <path d="M186 174q8 6 14 14" stroke="url(#rx-groom)" strokeWidth="6" strokeLinecap="round" fill="none" />
          <ellipse cx="167" cy="261" rx="6" ry="2" fill="#14040a" />
          <ellipse cx="184" cy="261" rx="6" ry="2" fill="#14040a" />
          {/* his garland */}
          <path d="M164 170q11 46 22 0" fill="none" stroke="#c8203c" strokeWidth="4.2" strokeLinecap="round" strokeDasharray="0 4.6" />
          <path d="M166 171q9 38 18 0" fill="none" stroke="#fff3e4" strokeWidth="2.6" strokeLinecap="round" strokeDasharray="0 3.6" />
        </g>

        {/* bride — silk saree with zari border, jasmine poola jada down her back */}
        <g className="rx-bride">
          <ellipse cx="224" cy="154" rx="8.5" ry="10" fill="url(#rx-bride)" />
          <path d="M215.8 152.6l-2.8 4 2.8.9z" fill="url(#rx-bride)" />
          <path d="M218 147q6-8 14 0" fill="#14040a" />
          <circle cx="232" cy="153" r="5" fill="#14040a" />
          {/* the braid with jasmine */}
          {Array.from({ length: 12 }, (_, k) => (
            <g key={k}>
              <ellipse cx={234 + k * 0.45} cy={160 + k * 6.4} rx={3.2 - k * 0.12} ry="3.6" fill="#14040a" />
              <circle cx={236.2 + k * 0.45} cy={160 + k * 6.4} r="1.5" fill="#fff8ec" />
            </g>
          ))}
          <path d="M234 239q1 6 2 9" stroke="#c8203c" strokeWidth="2" strokeLinecap="round" />
          <rect x="220.5" y="163" width="7" height="8" fill="url(#rx-bride)" />
          <path d="M211 174q13-6 26 0l-2 32h-22z" fill="url(#rx-bride)" />
          <path d="M213 206h22l9 54h-40z" fill="url(#rx-bride)" />
          <path d="M204 254h40l.8 6h-41.6z" fill="#d6a647" />
          {/* pallu over the shoulder, with its gold edge */}
          <path d="M235 174q-10 18-21 36" stroke="#d6a647" strokeWidth="2.4" fill="none" />
          <path d="M219 214q8 18 6 46" stroke="#d6a647" strokeOpacity="0.5" strokeWidth="0.8" fill="none" />
          <path d="M214 178q-8 6-14 12" stroke="url(#rx-bride)" strokeWidth="5.5" strokeLinecap="round" fill="none" />
          {/* her garland */}
          <path d="M213 174q11 44 22 0" fill="none" stroke="#c8203c" strokeWidth="4.2" strokeLinecap="round" strokeDasharray="0 4.6" />
          <path d="M215 175q9 36 18 0" fill="none" stroke="#fff3e4" strokeWidth="2.6" strokeLinecap="round" strokeDasharray="0 3.6" />
        </g>

        {/* the garland held between them */}
        <g className="rx-exchange">
          <path d="M199 188q1.5 42 1.5 44 0 1.5 0 0 0-2 0-44" fill="none" />
          <path d="M199 188q1 40 1.5 40t1.5-40" fill="none" stroke="#f59e1b" strokeWidth="4.4" strokeLinecap="round" strokeDasharray="0 4.6" />
          <path d="M199.5 190q1 34 1 34t1-34" fill="none" stroke="#fff3e4" strokeWidth="2.4" strokeLinecap="round" strokeDasharray="0 3.6" />
          <circle cx="200.5" cy="231" r="3.4" fill="#c8203c" />
        </g>
      </g>

      {/* petals drifting through the scene */}
      {FALLING.map((p, i) => (
        <path
          key={i}
          className="rx-petal"
          style={{ animationDelay: `${p.delay}s`, animationDuration: `${p.dur}s` }}
          d={`M${p.x} -8c-2.4-1.6-4.6 0.4-3.6 3 0.8 2 2.4 3.6 3.6 4.4 1.2-0.8 2.8-2.4 3.6-4.4 1-2.6-1.2-4.6-3.6-3z`}
          fill={p.c}
        />
      ))}

      <rect width="400" height="320" fill="url(#rx-vignette)" pointerEvents="none" />
    </svg>
  )
}
