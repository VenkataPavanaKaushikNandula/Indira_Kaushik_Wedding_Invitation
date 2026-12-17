import { useEffect, useMemo } from 'react'

/**
 * A shower of real-looking rose petals as the invitation fades in.
 *
 * Each petal is three nested layers so the motions combine naturally:
 *   fall  — drifts down the screen with a little wind
 *   sway  — rocks side to side like a leaf in still air
 *   spin  — tumbles in 3D, so the petal flashes its lighter underside
 * Petals come in three depths (near / mid / far) for a sense of space.
 */

const TONES = ['rose-crimson', 'rose-deep', 'rose-pink', 'rose-crimson', 'rose-deep', 'rose-blush', 'marigold'] as const

/** small seeded random, so the shower looks the same on every render */
function rng(seed: number) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

type Props = { onDone?: () => void }

export function Petals({ onDone }: Props) {
  const petals = useMemo(() => {
    const small = typeof window !== 'undefined' && window.innerWidth < 700
    const count = small ? 36 : 50
    const r = rng(7)
    return Array.from({ length: count }, (_, i) => {
      const depth = r() // 0 far … 1 near
      const layer = depth > 0.72 ? 'near' : depth > 0.3 ? 'mid' : 'far'
      const size = layer === 'near' ? 22 + r() * 10 : layer === 'mid' ? 14 + r() * 7 : 8 + r() * 5
      return {
        layer,
        left: r() * 104 - 2,
        size,
        // the first petals arrive quickly, the rest trickle in over ~5 s
        delay: i < 14 ? r() * 0.7 : 0.5 + r() * 5,
        fall: (layer === 'near' ? 6.5 : layer === 'mid' ? 8.5 : 11) + r() * 3,
        drift: (r() * 2 - 0.6) * (layer === 'far' ? 40 : 90),
        sway: 14 + r() * 26,
        swayDur: 1.8 + r() * 1.6,
        spinDur: 2.2 + r() * 3,
        ax: (r() * 2 - 1).toFixed(2),
        ay: (0.4 + r() * 0.6).toFixed(2),
        start: Math.round(r() * 360),
        tone: TONES[Math.floor(r() * TONES.length)],
      }
    })
  }, [])

  // unmount once the last petal has fallen
  useEffect(() => {
    if (!onDone) return
    const last = Math.max(...petals.map((p) => p.delay + p.fall))
    const id = window.setTimeout(onDone, (last + 0.5) * 1000)
    return () => window.clearTimeout(id)
  }, [petals, onDone])

  return (
    <div className="petals" aria-hidden="true">
      <svg width="0" height="0" style={{ position: 'absolute' }}>
        <defs>
          <radialGradient id="rose-crimson" cx="50%" cy="88%" r="85%">
            <stop offset="0" stopColor="#f6d2c4" />
            <stop offset="0.28" stopColor="#d2404f" />
            <stop offset="0.75" stopColor="#a3122a" />
            <stop offset="1" stopColor="#6e0a1c" />
          </radialGradient>
          <radialGradient id="rose-deep" cx="50%" cy="90%" r="85%">
            <stop offset="0" stopColor="#e9a3a2" />
            <stop offset="0.3" stopColor="#b51f37" />
            <stop offset="0.8" stopColor="#7c0d22" />
            <stop offset="1" stopColor="#520617" />
          </radialGradient>
          <radialGradient id="rose-pink" cx="50%" cy="88%" r="85%">
            <stop offset="0" stopColor="#fff1ec" />
            <stop offset="0.35" stopColor="#f39aa8" />
            <stop offset="0.85" stopColor="#d9546e" />
            <stop offset="1" stopColor="#b8344f" />
          </radialGradient>
          <radialGradient id="rose-blush" cx="50%" cy="88%" r="85%">
            <stop offset="0" stopColor="#fffaf3" />
            <stop offset="0.4" stopColor="#fbd3cf" />
            <stop offset="1" stopColor="#ec9aa0" />
          </radialGradient>
          <radialGradient id="marigold" cx="50%" cy="88%" r="85%">
            <stop offset="0" stopColor="#ffe9a8" />
            <stop offset="0.45" stopColor="#f6a524" />
            <stop offset="1" stopColor="#d46a0c" />
          </radialGradient>
          <linearGradient id="petal-sheen" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity="0.45" />
            <stop offset="0.45" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>

      {petals.map((p, i) => (
        <span
          key={i}
          className={`petal-fall ${p.layer}`}
          style={
            {
              left: `${p.left}%`,
              animationDelay: `${p.delay}s`,
              animationDuration: `${p.fall}s`,
              '--drift': `${p.drift}px`,
            } as React.CSSProperties
          }
        >
          <span
            className="petal-sway"
            style={{ '--sway': `${p.sway}px`, animationDuration: `${p.swayDur}s` } as React.CSSProperties}
          >
            <span
              className="petal-spin"
              style={
                {
                  animationDuration: `${p.spinDur}s`,
                  '--ax': p.ax,
                  '--ay': p.ay,
                  '--start': `${p.start}deg`,
                } as React.CSSProperties
              }
            >
              <svg viewBox="0 0 24 26" width={p.size} height={p.size * 1.08}>
                {/* a rose petal: broad rounded top with a soft notch, narrowing to the base */}
                <path
                  d="M12 3.2C10.4 1.2 7.3 0.4 4.6 1.9 1.4 3.7 0.2 7.9 1.3 12.2c1.3 5.2 5.6 9.9 10.7 12.6 5.1-2.7 9.4-7.4 10.7-12.6 1.1-4.3-0.1-8.5-3.3-10.3C16.7 0.4 13.6 1.2 12 3.2Z"
                  fill={`url(#${p.tone})`}
                />
                <path
                  d="M12 3.2C10.4 1.2 7.3 0.4 4.6 1.9 1.4 3.7 0.2 7.9 1.3 12.2 2 15 3.6 17.6 5.6 19.7 4.5 14 6.5 7 12 3.2Z"
                  fill="url(#petal-sheen)"
                />
                <path d="M12 24.4C11.6 18 11.7 10 12 4.6" stroke="#5a0614" strokeOpacity="0.16" strokeWidth="0.5" fill="none" />
              </svg>
            </span>
          </span>
        </span>
      ))}
    </div>
  )
}
