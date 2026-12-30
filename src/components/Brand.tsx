import { useId } from 'react'

import { cx } from '../lib/cx'

export function Logo({ className, dark, compact }: { className?: string; dark?: boolean; compact?: boolean }) {
  return (
    <span className={cx('inline-flex items-center', className)}>
      <img
        src="/images/logo-tropical.png"
        alt="Tropical Eats"
        width={720}
        height={387}
        className={cx(compact ? 'h-10' : 'h-12 md:h-[64px]', 'w-auto', dark && 'rounded-field bg-cream px-3 py-1.5')}
      />
      <span className="sr-only">, home</span>
    </span>
  )
}

/**
 * Text set on a circle, the hero's ring. `rotate` turns the whole ring so the
 * carousel can spin it between products.
 */
export function CurvedText({ text, radius = 440, size = 96, rotate = 0, className }: { text: string; radius?: number; size?: number; rotate?: number; className?: string }) {
  const id = useId().replace(/:/g, '')
  const d = radius * 2 + size * 2
  const c = d / 2
  return (
    <svg viewBox={`0 0 ${d} ${d}`} aria-hidden className={className} style={{ width: d, height: d }}>
      <defs>
        <path id={id} d={`M ${c - radius} ${c} a ${radius} ${radius} 0 1 1 ${radius * 2} 0 a ${radius} ${radius} 0 1 1 ${-radius * 2} 0`} />
      </defs>
      <g style={{ transform: `rotate(${rotate}deg)`, transformOrigin: 'center', transition: 'transform 1.1s var(--ease-out-soft)' }}>
        <text fill="var(--color-flame)" fontFamily="var(--font-serif)" fontSize={size} letterSpacing={size * 0.04}>
          <textPath href={`#${id}`} textLength={Math.PI * 2 * radius - size * 0.3} lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </g>
    </svg>
  )
}

/** The maroon hillside behind the hero jars. */
export function Hill({ className, height }: { className?: string; height?: number }) {
  return (
    <svg viewBox="0 0 1440 640" preserveAspectRatio="none" aria-hidden className={className} style={{ height }}>
      <path
        d="M70 640 C 92 540, 140 430, 250 352 L 640 78 C 712 26, 790 24, 860 72 L 1240 340 C 1312 392, 1350 520, 1372 640 Z"
        fill="var(--color-maroon)"
      />
    </svg>
  )
}
