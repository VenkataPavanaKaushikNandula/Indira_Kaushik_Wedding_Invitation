/**
 * Golden footprints for the Saptapadi steps.
 * Drawn in code, so they stay sharp on every screen and need no image files.
 * Uses the shared gold gradients from <GoldDefs /> in Ornaments.tsx.
 */
type P = { className?: string }

/* ------------------------------------------------------------ */
/*  A pair of golden footprints with a kumkum dot on each sole   */
/* ------------------------------------------------------------ */
export function Footprints({ className }: P) {
  const foot = (x: number, flip: boolean) => (
    <g transform={`translate(${x} 0) ${flip ? 'scale(-1 1)' : ''}`}>
      <path d="M0,16 C-8,16 -10,30 -9,40 C-8,52 -6,60 0,62 C6,60 8,52 8,42 C9,30 8,16 0,16Z" />
      <ellipse cx="-5.5" cy="9" rx="3.4" ry="4" />
      <ellipse cx="0.5" cy="6.5" rx="2.7" ry="3.2" />
      <ellipse cx="5" cy="7.5" rx="2.3" ry="2.7" />
      <ellipse cx="8.3" cy="10.5" rx="1.9" ry="2.2" />
      <ellipse cx="10.4" cy="14.5" rx="1.6" ry="1.8" />
      <circle cx="-0.5" cy="34" r="2.6" fill="#b3203a" stroke="none" />
    </g>
  )
  return (
    <svg viewBox="-24 0 48 66" className={className} aria-hidden="true">
      <g fill="url(#g-gold)" stroke="#8c6a2c" strokeWidth=".6">
        {foot(-9, true)}
        {foot(9, false)}
      </g>
    </svg>
  )
}
