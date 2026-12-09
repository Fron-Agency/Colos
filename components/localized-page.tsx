"use client"

import type { ReactNode } from 'react'
import HomePage from '@/components/home/home-page'

// Homepage (V9 design): own header, sections, request form and footer.
// `reviews`: the server-rendered company rating (components/google-rating.tsx).
export default function Home({ reviews }: { reviews?: ReactNode }) {
  return <HomePage reviews={reviews} />
}
