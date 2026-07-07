import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Mentions Légales — COLOS SA, Courtier Assurance FINMA',
  description:
    "Mentions légales de COLOS SA (CHE-298.621.528), courtier en assurances enregistré FINMA (F01459929), domicilié à Evionnaz, Suisse. Informations réglementaires complètes.",
  alternates: {
    canonical: '/impressum',
  },
  robots: {
    index: true,
    follow: false,
  },
}

export default function ImpressumPage() {
  return (
    <main className="min-h-screen bg-white">
      <div className="max-w-3xl mx-auto px-6 py-20">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-[#6B1A8A] hover:text-[#3D006E] mb-10 transition-colors"
        >
          ← Retour
        </Link>

        <h1 className="text-3xl font-bold text-[#3D006E] mb-2">Impressum</h1>
        <p className="text-gray-500 text-sm mb-10">Mentions légales</p>

        <section className="space-y-8 text-gray-700 text-sm leading-relaxed">
          <div>
            <h2 className="font-semibold text-[#3D006E] text-base mb-2">Responsable du site</h2>
            <p>COLOS SA</p>
            <p>1902 Evionnaz</p>
            <p>Suisse</p>
          </div>

          <div>
            <h2 className="font-semibold text-[#3D006E] text-base mb-2">Contact</h2>
            <p>
              Téléphone:{' '}
              <a href="tel:+41 21 552 60 22" className="text-[#C41578] hover:underline">
                +41 21 552 60 22
              </a>
            </p>
            <p>
              Email:{' '}
              <a href="mailto:info@colos.ch" className="text-[#C41578] hover:underline">
                info@colos.ch
              </a>
            </p>
          </div>

          <div>
            <h2 className="font-semibold text-[#3D006E] text-base mb-2">Identification légale</h2>
            <p>Forme juridique : Société Anonyme (SA)</p>
            <p>Numéro UID : CHE-298.621.528</p>
            <p>Registre FINMA : F01459929</p>
          </div>

          <div>
            <h2 className="font-semibold text-[#3D006E] text-base mb-2">Autorité de surveillance</h2>
            <p>
              COLOS SA est enregistrée auprès de la{' '}
              <strong>FINMA</strong> (Autorité fédérale de surveillance des marchés financiers) en
              tant qu'intermédiaire d'assurance.
            </p>
            <p className="mt-1">
              FINMA, Laupenstrasse 27, 3003 Berne —{' '}
              <a
                href="https://www.finma.ch"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#C41578] hover:underline"
              >
                www.finma.ch
              </a>
            </p>
          </div>

          <div>
            <h2 className="font-semibold text-[#3D006E] text-base mb-2">Limitation de responsabilité</h2>
            <p>
              Les informations publiées sur ce site sont fournies à titre purement informatif. COLOS SA
              s'efforce d'en assurer l'exactitude mais ne peut garantir l'absence d'erreurs ou
              d'omissions. COLOS SA décline toute responsabilité pour les dommages directs ou indirects
              résultant de l'utilisation de ce site.
            </p>
          </div>

          <div>
            <h2 className="font-semibold text-[#3D006E] text-base mb-2">Propriété intellectuelle</h2>
            <p>
              Tous les contenus de ce site (textes, images, logos, graphiques) sont la propriété de
              COLOS SA ou sont utilisés avec l'autorisation de leurs titulaires. Toute reproduction,
              même partielle, est interdite sans accord écrit préalable.
            </p>
          </div>

          <div>
            <h2 className="font-semibold text-[#3D006E] text-base mb-2">Droit applicable</h2>
            <p>
              Ce site est soumis au droit suisse. En cas de litige, les tribunaux du canton du Valais
              sont compétents.
            </p>
          </div>
        </section>
      </div>
    </main>
  )
}
