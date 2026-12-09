'use client'

import { useState } from 'react'

const labels = {
  fr: ['Copier le modèle', 'Modèle copié'],
  de: ['Vorlage kopieren', 'Vorlage kopiert'],
  en: ['Copy template', 'Template copied'],
  it: ['Copiare il modello', 'Modello copiato'],
} as const

export function CopyButton({ text, lang, className }: { text: string; lang: keyof typeof labels; className?: string }) {
  const [copied, setCopied] = useState(false)
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text)
          setCopied(true)
          setTimeout(() => setCopied(false), 2500)
        } catch {
          /* Clipboard can be unavailable; the text stays selectable. */
        }
      }}
      className={className ?? "rounded-full border border-[#3D006E] px-4 py-2 text-sm font-semibold text-[#3D006E] hover:bg-[#3D006E] hover:text-white"}
    >
      <span aria-live="polite">{labels[lang][copied ? 1 : 0]}</span>
    </button>
  )
}
