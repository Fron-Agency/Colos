import Homepage from '@/components/homepage'

export const metadata = {
  title: 'Insurance broker in Switzerland | COLOS SA',
  description: 'Review your insurance cover with COLOS SA in Switzerland and request personal advice.',
  alternates: { canonical: '/en', languages: { 'fr-CH': '/', 'de-CH': '/de', 'en-CH': '/en' } },
  openGraph: { title: 'Insurance broker in Switzerland | COLOS SA', locale: 'en_CH', url: '/en' },
}

export default function Page() {
  return <Homepage lang="en" />
}
