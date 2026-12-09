import type { ReactNode } from 'react'

// Decorative hero illustrations (approved reference style: line art in brand purple on lavender,
// pink accent, check badge). One motif per insurance line; always aria-hidden.
const P = '#50216d'
const L = '#f6f2f8'
const K = '#b92b72'
const stroke = { stroke: P, strokeWidth: 2.6, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }

const motifs: Record<string, ReactNode> = {
  health: (
    <>
      <path d="M150 20c26 12 48 14 62 14v42c0 30-26 50-62 62-36-12-62-32-62-62V34c14 0 36-2 62-14Z" fill={L} {...stroke} />
      <path d="M150 54v40M130 74h40" stroke={K} strokeWidth={6} strokeLinecap="round" />
    </>
  ),
  dental: (
    <>
      <path d="M118 36c10-10 22-8 32-2 10-6 22-8 32 2 12 12 8 32 2 46-4 10-6 22-8 36-2 10-12 12-15 2-3-10-5-22-11-22s-8 12-11 22c-3 10-13 8-15-2-2-14-4-26-8-36-6-14-10-34 2-46Z" fill={L} {...stroke} />
      <path d="M140 52c6-4 14-4 20 0" stroke={K} strokeWidth={3} strokeLinecap="round" fill="none" />
    </>
  ),
  family: (
    <>
      <circle cx="122" cy="40" r="15" fill={L} {...stroke} />
      <path d="M96 130V88c0-14 12-24 26-24s26 10 26 24v42" fill={L} {...stroke} />
      <circle cx="180" cy="66" r="11" fill={L} {...stroke} />
      <path d="M162 130v-28c0-10 8-18 18-18s18 8 18 18v28" fill={L} {...stroke} />
      <path d="M148 98h14" stroke={K} strokeWidth={3} strokeLinecap="round" />
    </>
  ),
  accident: (
    <>
      <rect x="96" y="54" width="108" height="44" rx="22" transform="rotate(-24 150 76)" fill={L} {...stroke} />
      <path d="M137 63l26 26M163 63l-26 26" stroke={K} strokeWidth={3} strokeLinecap="round" transform="rotate(21 150 76)" />
      <circle cx="122" cy="88" r="2.6" fill={P} />
      <circle cx="178" cy="64" r="2.6" fill={P} />
    </>
  ),
  car: (
    <>
      <path d="M70 104V86l16-30c3-6 9-10 16-10h74c7 0 13 4 16 10l16 30v18c0 6-4 10-10 10H80c-6 0-10-4-10-10Z" fill={L} {...stroke} />
      <path d="M92 82l11-22h94l11 22Z" fill="#fff" {...stroke} />
      <circle cx="102" cy="114" r="14" fill="#fff" {...stroke} />
      <circle cx="198" cy="114" r="14" fill="#fff" {...stroke} />
      <path d="M78 94h12M210 94h12" stroke={K} strokeWidth={3} strokeLinecap="round" />
    </>
  ),
  motorcycle: (
    <>
      <circle cx="92" cy="106" r="24" fill="#fff" {...stroke} />
      <circle cx="208" cy="106" r="24" fill="#fff" {...stroke} />
      <path d="M92 106l34-38h42l18 22h-48l-12 16M186 90l22 16M168 68l-10-18h-16" fill="none" {...stroke} />
      <path d="M132 76h36" stroke={K} strokeWidth={6} strokeLinecap="round" />
    </>
  ),
  home: (
    <>
      <path d="M58 70L150 14l92 56M72 62v68h156V62" fill="none" {...stroke} />
      <path d="M84 66h132v64H84Z" fill={L} />
      <path d="M134 130V92h32v38M96 78h24v22H96ZM180 78h24v22h-24Z" fill="none" {...stroke} />
      <path d="M150 38v12M144 44h12" stroke={K} strokeWidth={2.6} strokeLinecap="round" />
    </>
  ),
  liability: (
    <>
      <path d="M150 18c24 10 44 12 58 12v40c0 30-24 50-58 62-34-12-58-32-58-62V30c14 0 34-2 58-12Z" fill={L} {...stroke} />
      <circle cx="150" cy="58" r="11" fill="#fff" {...stroke} />
      <path d="M128 100c4-12 12-18 22-18s18 6 22 18" fill="none" stroke={K} strokeWidth={2.6} strokeLinecap="round" />
    </>
  ),
  legal: (
    <>
      <path d="M150 22v100M112 130h76M100 40h100" fill="none" {...stroke} />
      <path d="M100 40l-22 44h44Z M200 40l-22 44h44Z" fill={L} {...stroke} />
      <path d="M78 84c0 12 10 20 22 20s22-8 22-20M178 84c0 12 10 20 22 20s22-8 22-20" fill={L} {...stroke} />
      <circle cx="150" cy="22" r="6" fill={K} />
    </>
  ),
  pension: (
    <>
      <path d="M70 130h162" stroke="#e1d6e6" strokeWidth={2} />
      <rect x="84" y="96" width="28" height="34" rx="4" fill={L} {...stroke} />
      <rect x="126" y="74" width="28" height="56" rx="4" fill={L} {...stroke} />
      <rect x="168" y="50" width="28" height="80" rx="4" fill={L} {...stroke} />
      <path d="M86 76l40-22 40 8 40-34" fill="none" stroke={K} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M194 26h14v14" fill="none" stroke={K} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  life: (
    <>
      <path d="M78 72c0-34 32-56 72-56s72 22 72 56c-12-8-24-8-36 0-12-8-24-8-36 0-12-8-24-8-36 0-12-8-24-8-36 0Z" fill={L} {...stroke} />
      <path d="M150 72v46c0 8-6 12-12 12s-12-4-12-10" fill="none" {...stroke} />
      <path d="M150 16v-4" stroke={K} strokeWidth={4} strokeLinecap="round" />
    </>
  ),
  travel: (
    <>
      <circle cx="132" cy="80" r="48" fill={L} {...stroke} />
      <path d="M84 80h96M132 32c-16 14-16 82 0 96M132 32c16 14 16 82 0 96" fill="none" stroke={P} strokeWidth={2} />
      <path d="M176 44l50-18c6-2 10 4 6 8l-34 26 4 24-8 4-10-20-20 8-6-6 16-12Z" fill="#fff" stroke={K} strokeWidth={2.6} strokeLinejoin="round" />
    </>
  ),
  pets: (
    <>
      <ellipse cx="150" cy="98" rx="30" ry="26" fill={L} {...stroke} />
      <ellipse cx="108" cy="66" rx="13" ry="17" fill={L} {...stroke} />
      <ellipse cx="134" cy="40" rx="13" ry="17" fill={L} {...stroke} />
      <ellipse cx="166" cy="40" rx="13" ry="17" fill={L} {...stroke} />
      <ellipse cx="192" cy="66" rx="13" ry="17" fill={L} {...stroke} />
      <path d="M140 100c6 6 14 6 20 0" stroke={K} strokeWidth={3} strokeLinecap="round" fill="none" />
    </>
  ),
  business: (
    <>
      <path d="M70 130h162" stroke="#e1d6e6" strokeWidth={2} />
      <rect x="96" y="30" width="66" height="100" rx="4" fill={L} {...stroke} />
      <rect x="162" y="64" width="46" height="66" rx="4" fill="#fff" {...stroke} />
      <path d="M110 48h12M136 48h12M110 68h12M136 68h12M110 88h12M136 88h12M176 82h18M176 100h18" stroke={P} strokeWidth={2.6} strokeLinecap="round" />
      <path d="M122 130v-20h14v20" fill="none" stroke={K} strokeWidth={2.6} strokeLinejoin="round" />
    </>
  ),
  cyber: (
    <>
      <rect x="82" y="30" width="136" height="84" rx="8" fill={L} {...stroke} />
      <path d="M66 124h168" {...stroke} />
      <rect x="132" y="70" width="36" height="28" rx="5" fill="#fff" {...stroke} />
      <path d="M140 70v-8a10 10 0 0 1 20 0v8" fill="none" stroke={K} strokeWidth={2.6} strokeLinecap="round" />
      <circle cx="150" cy="84" r="3" fill={K} />
    </>
  ),
  review: (
    <>
      <rect x="84" y="12" width="132" height="124" rx="10" fill={L} {...stroke} />
      <path d="M110 44h80M110 70h80M110 96h56" stroke="#c3a9cf" strokeWidth={3} strokeLinecap="round" />
      <path d="M100 44h0M100 70h0M100 96h0" stroke={K} strokeWidth={6} strokeLinecap="round" />
    </>
  ),
  welcome: (
    <>
      <rect x="104" y="28" width="92" height="92" rx="10" fill={L} {...stroke} />
      <path d="M150 50v48M126 74h48" stroke={K} strokeWidth={9} strokeLinecap="square" />
    </>
  ),
  place: (
    <>
      <path d="M70 120c30-14 52 6 80-4s52-14 80 2" fill="none" stroke="#e1d6e6" strokeWidth={2.4} strokeLinecap="round" />
      <path d="M150 128c-26-30-40-52-40-72a40 40 0 0 1 80 0c0 20-14 42-40 72Z" fill={L} {...stroke} />
      <circle cx="150" cy="56" r="13" fill="#fff" stroke={K} strokeWidth={2.6} />
    </>
  ),
}

const motifOf: Record<string, keyof typeof motifs> = {
  health: 'health',
  'supplementary-outpatient': 'health',
  'supplementary-hospital': 'health',
  'hospital-cash': 'health',
  'health-quote': 'health',
  'supplementary-dental': 'dental',
  'health-newborn': 'family',
  'colos-junior': 'family',
  'personal-accident': 'accident',
  'occupational-accident': 'accident',
  car: 'car',
  'car-quote': 'car',
  'motor-fleet': 'car',
  motorcycle: 'motorcycle',
  household: 'home',
  building: 'home',
  'rental-guarantee': 'home',
  liability: 'liability',
  'business-liability': 'liability',
  'legal-protection': 'legal',
  'business-legal': 'legal',
  'pillar-3a': 'pension',
  'pillar-3b': 'pension',
  'retirement-planning': 'pension',
  'vested-benefits': 'pension',
  'employer-pension': 'pension',
  'pension-assets-finder': 'pension',
  life: 'life',
  'income-protection': 'life',
  'sickness-allowance': 'life',
  travel: 'travel',
  'travel-quote': 'travel',
  pets: 'pets',
  'business-property': 'business',
  'cyber-insurance': 'cyber',
  'insurance-review': 'review',
  'cancellation-claims': 'review',
  'welcome-switzerland': 'welcome',
  lausanne: 'place',
}

export function hasIllustration(id: string) {
  return id in motifOf
}

export function Illustration({ id }: { id: string }) {
  const motif = motifs[motifOf[id] ?? 'review']
  return (
    <svg viewBox="0 0 300 150" fill="none" aria-hidden="true" focusable="false">
      <path d="M24 136H276" stroke="#e1d6e6" strokeWidth={2} />
      {motif}
      <circle cx="242" cy="106" r="26" fill={P} />
      <path d="M232 107l7 7 14-16" stroke="#fff" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
