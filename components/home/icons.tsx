import type { ReactNode } from 'react'

// Line icons of the V9 homepage design (24px grid, stroke 1.65).
const paths = {
  arrow: <path d="M4 12h15m-6-6 6 6-6 6" />,
  check: <path d="m5 12 4 4L19 6" />,
  health: (
    <>
      <path d="M12 21S3 15 3 8a4.5 4.5 0 0 1 9-1 4.5 4.5 0 0 1 9 1c0 7-9 13-9 13Z" />
      <path d="M8 12h3l1-3 2 6 1-3h2" />
    </>
  ),
  shieldPlus: (
    <>
      <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
      <path d="M12 8v8m-4-4h8" />
    </>
  ),
  car: <path d="m5 8 2-5h10l2 5M4 17v3m16-3v3M3 9h18v8H3zM6 13h2m8 0h2" />,
  home: <path d="m2 11 10-8 10 8M5 9v12h14V9M9 21v-7h6v7" />,
  shieldCheck: (
    <>
      <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
      <path d="m8 12 3 3 5-6" />
    </>
  ),
  growth: <path d="M3 21h18M5 17v-5m7 5V7m7 10V3M3 9l7-5 5 2 6-4" />,
} satisfies Record<string, ReactNode>

export type IconName = keyof typeof paths

export function Icon({ name }: { name: IconName }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  )
}
