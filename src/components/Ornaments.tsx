/**
 * Hand-drawn SVG ornaments — bell, purna kumbham, dividers, kolam
 * and icons. All drawn in code, so
 * no image files are needed and they stay crisp at any size.
 */
import type { CSSProperties } from 'react'

type P = { className?: string; style?: CSSProperties }

/** Shared gradients — rendered once at the top of the app */
export function GoldDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="g-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F1DDA0" />
          <stop offset=".45" stopColor="#C9A55E" />
          <stop offset=".75" stopColor="#A9823D" />
          <stop offset="1" stopColor="#D9BC78" />
        </linearGradient>
        <linearGradient id="g-gold-h" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#A9823D" />
          <stop offset=".5" stopColor="#F1DDA0" />
          <stop offset="1" stopColor="#A9823D" />
        </linearGradient>
        <radialGradient id="g-flame" cx=".5" cy=".7" r=".6">
          <stop offset="0" stopColor="#FFF6D0" />
          <stop offset=".45" stopColor="#F7C25A" />
          <stop offset="1" stopColor="#D9682A" />
        </radialGradient>
        <radialGradient id="g-glow" cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#FFD98A" stopOpacity=".55" />
          <stop offset="1" stopColor="#FFD98A" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  )
}

/* ------------------------------------------------------------ */
/*  Lotus divider                                                */
/* ------------------------------------------------------------ */
export function Divider({ className, style }: P) {
  const petal = 'M0,0 C5,-6 5,-15 0,-22 C-5,-15 -5,-6 0,0Z'
  return (
    <svg viewBox="0 0 320 34" className={className} style={style} aria-hidden="true">
      <g stroke="#C5A15A" strokeWidth="1" fill="none">
        <path d="M8,22 H118 M202,22 H312" />
        <path d="M40,26 H118 M202,26 H280" opacity=".55" />
      </g>
      <g fill="url(#g-gold)">
        <path d="M6,22 l4,-3 l4,3 l-4,3z M306,22 l4,-3 l4,3 l-4,3z" />
        <circle cx="128" cy="22" r="2" />
        <circle cx="192" cy="22" r="2" />
        <g transform="translate(160 28)">
          {[-64, -32, 0, 32, 64].map((a) => (
            <path key={a} d={petal} transform={`rotate(${a}) scale(${a === 0 ? 1 : 0.86})`} stroke="#8C6A2C" strokeWidth=".5" />
          ))}
          <path d="M-18,0 H18" stroke="#C5A15A" strokeWidth="1.2" />
        </g>
      </g>
    </svg>
  )
}

/* ------------------------------------------------------------ */
/*  Small diamond-dot separator                                  */
/* ------------------------------------------------------------ */
export function DotRule({ className, style }: P) {
  return (
    <svg viewBox="0 0 120 10" className={className} style={style} aria-hidden="true">
      <path d="M0,5 H48 M72,5 H120" stroke="#C5A15A" strokeWidth=".8" />
      <path d="M60,0 L65,5 L60,10 L55,5Z" fill="url(#g-gold)" />
      <circle cx="51" cy="5" r="1.4" fill="#C5A15A" />
      <circle cx="69" cy="5" r="1.4" fill="#C5A15A" />
    </svg>
  )
}

/* ------------------------------------------------------------ */
/*  Purna kumbham — kalasam with mango leaves & coconut          */
/* ------------------------------------------------------------ */
export function Kumbham({ className, style }: P) {
  const leaf = 'M0,0 C5,-8 5,-22 0,-34 C-5,-22 -5,-8 0,0Z'
  return (
    <svg viewBox="0 0 120 130" className={className} style={style} aria-hidden="true">
      <g transform="translate(60 52)">
        {[-62, -36, -12, 12, 36, 62].map((a) => (
          <g key={a} transform={`rotate(${a})`}>
            <path d={leaf} fill="#4E5B2E" stroke="#C5A15A" strokeWidth=".7" />
            <path d="M0,-2 V-31" stroke="#C5A15A" strokeWidth=".5" />
          </g>
        ))}
      </g>
      <ellipse cx="60" cy="36" rx="13" ry="16" fill="#8A5A34" stroke="#C5A15A" strokeWidth=".8" />
      <path d="M53,24 C56,16 64,16 67,24" fill="none" stroke="#5E3A1E" strokeWidth="1.2" />
      <g fill="url(#g-gold)" stroke="#8C6A2C" strokeWidth=".6">
        <path d="M40,52 H80 L76,58 H44Z" />
        <path d="M46,58 H74 C74,64 72,66 70,68 H50 C48,66 46,64 46,58Z" />
        <path d="M50,68 H70 C92,74 100,92 92,108 C86,120 74,124 60,124 C46,124 34,120 28,108 C20,92 28,74 50,68Z" />
        <ellipse cx="60" cy="126" rx="18" ry="3" />
      </g>
      <path d="M36,90 Q60,100 84,90" fill="none" stroke="#7A1E2B" strokeWidth="1.4" />
      <path d="M33,98 Q60,110 87,98" fill="none" stroke="#8C6A2C" strokeWidth=".6" />
      <circle cx="60" cy="86" r="3" fill="#B3202E" />
      <path d="M60,74 V80" stroke="#B3202E" strokeWidth="1.2" />
      <path d="M38,80 C44,76 52,74 56,76" stroke="#FFF2C9" strokeWidth="1.2" fill="none" opacity=".55" />
    </svg>
  )
}

/* ------------------------------------------------------------ */
/*  Kolam / rangoli medallion (used as a faint watermark)        */
/* ------------------------------------------------------------ */
export function Kolam({ className, style }: P) {
  const loop = 'M0,-12 C16,-30 30,-52 0,-80 C-30,-52 -16,-30 0,-12Z'
  return (
    <svg viewBox="-100 -100 200 200" className={className} style={style} aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1.1">
        {Array.from({ length: 8 }, (_, i) => (
          <path key={i} d={loop} transform={`rotate(${i * 45})`} />
        ))}
        {Array.from({ length: 8 }, (_, i) => (
          <path key={`s${i}`} d="M0,-20 C8,-30 10,-40 0,-50 C-10,-40 -8,-30 0,-20Z" transform={`rotate(${i * 45 + 22.5})`} />
        ))}
        <circle r="10" />
        <circle r="92" strokeDasharray="1 6" strokeLinecap="round" strokeWidth="2" />
      </g>
      <g fill="currentColor">
        {Array.from({ length: 16 }, (_, i) => {
          const a = (i * Math.PI) / 8
          return <circle key={i} cx={Math.sin(a) * 64} cy={-Math.cos(a) * 64} r="1.8" />
        })}
        <circle r="3" />
      </g>
    </svg>
  )
}

/* ------------------------------------------------------------ */
/*  Small inline icons                                           */
/* ------------------------------------------------------------ */
export const Icon = {
  Pin: () => (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </svg>
  ),
  Calendar: () => (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="3.5" y="5" width="17" height="15.5" rx="2" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
    </svg>
  ),
  Share: () => (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
      <path d="M12 2.2a9.7 9.7 0 0 0-8.3 14.8L2.4 21.6l4.7-1.2A9.7 9.7 0 1 0 12 2.2Zm0 17.7a8 8 0 0 1-4.1-1.1l-.3-.2-2.8.7.8-2.7-.2-.3A8 8 0 1 1 12 19.9Zm4.4-6c-.2-.1-1.4-.7-1.7-.8-.2-.1-.4-.1-.5.1l-.8.9c-.1.2-.3.2-.5.1a6.6 6.6 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.5-.4h-.5a.9.9 0 0 0-.6.3 2.7 2.7 0 0 0-.9 2c0 1.2.9 2.4 1 2.5.1.2 1.7 2.7 4.2 3.8 1.6.7 2.2.7 3 .6.5-.1 1.4-.6 1.6-1.1.2-.6.2-1 .1-1.1l-.5-.4Z" />
    </svg>
  ),
  Print: () => (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M7 8V3.5h10V8M7 17H4.5V10a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v7H17" />
      <rect x="7" y="14" width="10" height="6.5" />
    </svg>
  ),
  Clock: () => (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </svg>
  ),
  Heart: () => (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M12 20.5s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.9c0 5.4-7.5 10-7.5 10z" />
    </svg>
  ),
  /** Two glasses raised in a toast — the reception */
  Cheers: () => (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <g transform="rotate(-16 8 13)">
        <path d="M5.4 5h5.2l-.5 5.2a2.1 2.1 0 0 1-4.2 0Z" />
        <path d="M8 12.4V20M5.6 20h4.8" />
      </g>
      <g transform="rotate(16 16 13)">
        <path d="M13.4 5h5.2l-.5 5.2a2.1 2.1 0 0 1-4.2 0Z" />
        <path d="M16 12.4V20M13.6 20h4.8" />
      </g>
      <path d="M12 1.6v1.8M9.6 2.6l.8 1.2M14.4 2.6l-.8 1.2" />
    </svg>
  ),
  Phone: () => (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M5 3.5h3.5l1.5 4-2 1.5a11 11 0 0 0 7 7l1.5-2 4 1.5V19a2 2 0 0 1-2 2A16.5 16.5 0 0 1 3 5.5a2 2 0 0 1 2-2Z" />
    </svg>
  ),
}
