import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Politique de confidentialité — COLOS SA',
  description: 'Comment COLOS SA collecte, utilise et protège vos données personnelles.',
  alternates: {
    canonical: '/privacy',
  },
}

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-white">
      <div className="max-w-3xl mx-auto px-6 py-20">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-[#6B1A8A] hover:text-[#3D006E] mb-10 transition-colors"
        >
          ← Retour
        </Link>

        <h1 className="text-3xl font-bold text-[#3D006E] mb-2">Politique de confidentialité</h1>
        <p className="text-gray-500 text-sm mb-10">Dernière mise à jour : mai 2026</p>

        <section className="space-y-8 text-gray-700 text-sm leading-relaxed">
          <div>
            <h2 className="font-semibold text-[#3D006E] text-base mb-2">1. Responsable du traitement</h2>
            <p>
              Le responsable du traitement des données personnelles collectées via ce site est :
            </p>
            <p className="mt-2">
              <strong>COLOS SA</strong>
              <br />
              1902 Evionnaz, Suisse
              <br />
              <a href="mailto:info@colos.ch" className="text-[#C41578] hover:underline">
                info@colos.ch
              </a>
            </p>
          </div>

          <div>
            <h2 className="font-semibold text-[#3D006E] text-base mb-2">2. Données collectées</h2>
            <p>Nous collectons les données suivantes lorsque vous remplissez notre formulaire de contact ou de newsletter :</p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>Prénom et nom</li>
              <li>Adresse e-mail</li>
              <li>Numéro de téléphone (facultatif)</li>
            </ul>
            <p className="mt-2">
              Nous collectons également des données de navigation anonymisées (pages visitées, durée de
              visite) à des fins statistiques.
            </p>
          </div>

          <div>
            <h2 className="font-semibold text-[#3D006E] text-base mb-2">3. Finalités du traitement</h2>
            <p>Vos données sont utilisées pour :</p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>Répondre à vos demandes de contact ou de renseignements</li>
              <li>Vous envoyer notre newsletter (avec votre consentement)</li>
              <li>Améliorer nos services et l'expérience utilisateur</li>
            </ul>
          </div>

          <div>
            <h2 className="font-semibold text-[#3D006E] text-base mb-2">4. Base légale</h2>
            <p>
              Le traitement repose sur votre <strong>consentement explicite</strong> (art. 6 nLPD),
              donné lors de la soumission du formulaire. Vous pouvez retirer ce consentement à tout
              moment en nous contactant.
            </p>
          </div>

          <div>
            <h2 className="font-semibold text-[#3D006E] text-base mb-2">5. Conservation des données</h2>
            <p>
              Vos données sont conservées aussi longtemps que nécessaire aux finalités décrites
              ci-dessus, et au maximum 3 ans après votre dernier contact avec nous, sauf obligation
              légale contraire.
            </p>
          </div>

          <div>
            <h2 className="font-semibold text-[#3D006E] text-base mb-2">6. Partage des données</h2>
            <p>
              Nous ne vendons pas vos données personnelles. Elles peuvent être transmises à des
              prestataires techniques (hébergeur, service d'envoi d'e-mails) dans le strict cadre de
              l'exécution de nos services, sous contrat de confidentialité. Aucun transfert n'est
              effectué hors de Suisse ou de l'Espace économique européen sans garanties appropriées.
            </p>
          </div>

          <div>
            <h2 className="font-semibold text-[#3D006E] text-base mb-2">7. Vos droits</h2>
            <p>Conformément à la loi fédérale sur la protection des données (nLPD), vous disposez des droits suivants :</p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>Droit d'accès à vos données</li>
              <li>Droit de rectification en cas d'inexactitude</li>
              <li>Droit à l'effacement de vos données</li>
              <li>Droit à la portabilité de vos données</li>
              <li>Droit d'opposition au traitement</li>
            </ul>
            <p className="mt-2">
              Pour exercer ces droits, contactez-nous à{' '}
              <a href="mailto:info@colos.ch" className="text-[#C41578] hover:underline">
                info@colos.ch
              </a>
              .
            </p>
          </div>

          <div>
            <h2 className="font-semibold text-[#3D006E] text-base mb-2">8. Cookies</h2>
            <p>
              Ce site peut utiliser des cookies techniques nécessaires à son bon fonctionnement. Aucun
              cookie publicitaire ou de traçage tiers n'est utilisé sans votre consentement préalable.
            </p>
          </div>

          <div>
            <h2 className="font-semibold text-[#3D006E] text-base mb-2">9. Sécurité</h2>
            <p>
              Nous mettons en œuvre des mesures techniques et organisationnelles appropriées pour
              protéger vos données contre tout accès non autorisé, perte ou divulgation.
            </p>
          </div>

          <div>
            <h2 className="font-semibold text-[#3D006E] text-base mb-2">10. Modifications</h2>
            <p>
              Nous nous réservons le droit de modifier cette politique à tout moment. La version en
              vigueur est celle publiée sur cette page, avec la date de mise à jour indiquée en haut.
            </p>
          </div>
        </section>
      </div>
    </main>
  )
}
