import { Star, Quote } from 'lucide-react'

const reasons = [
  {
    number: '1',
    title: 'Options de couverture complètes',
    description:
      "Nos offres d'assurance offrent un large éventail d'options de couverture pour répondre à vos besoins individuels.",
  },
  {
    number: '2',
    title: 'Tarifs compétitifs et réductions',
    description:
      "Nous comprenons l'importance de l'abordabilité sans compromettre la qualité. Nos tarifs compétitifs sont conçus pour vous offrir un bon rapport qualité-prix.",
  },
  {
    number: '3',
    title: 'Service client exceptionnel',
    description:
      "Nous croyons en l'établissement de relations durables avec nos clients et notre service client reflète notre engagement à être là pour vous à chaque étape du processus.",
  },
]

const testimonials = [
  {
    name: 'Marie Dubois',
    role: 'Cliente depuis 2019',
    quote:
      "COLOS m'a offert une tranquillité d'esprit absolue. Leur service client est exceptionnel et les tarifs sont vraiment compétitifs pour la Suisse.",
    rating: 5,
    initials: 'MD',
  },
  {
    name: 'Thomas Müller',
    role: 'Client depuis 2021',
    quote:
      "En tant qu'expatrié en Suisse, trouver la bonne assurance était complexe. COLOS a tout simplifié — je recommande vivement!",
    rating: 5,
    initials: 'TM',
  },
  {
    name: 'Sofia Bernardi',
    role: 'Cliente depuis 2020',
    quote:
      "L'assurance pour animaux de compagnie de COLOS est parfaite pour mon chat. Des remboursements rapides et un service toujours à l'écoute.",
    rating: 5,
    initials: 'SB',
  },
]

export default function WhyUsSection() {
  return (
    <>
      {/* Why Choose Us */}
      <section id="why-us" className="py-20 bg-white" aria-labelledby="why-us-heading">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Left — Heading */}
            <div>
              <h2
                id="why-us-heading"
                className="font-serif text-4xl md:text-5xl font-bold text-[#1a1a1a] leading-tight text-balance"
              >
                Pourquoi nous{' '}
                <span className="text-[#E91E8C]">choisir&nbsp;?</span>
              </h2>
              <p className="font-sans text-gray-500 mt-4 leading-relaxed">
                Notre engagement est de vous offrir la meilleure protection au meilleur prix,
                avec un service humain et personnalisé.
              </p>

              {/* Metric badges */}
              <div className="flex gap-6 mt-10">
                {[
                  { value: '98%', label: 'Satisfaction client' },
                  { value: '24h', label: 'Temps de réponse' },
                ].map((m) => (
                  <div
                    key={m.label}
                    className="bg-[#f3f3f3] rounded-2xl px-6 py-4 text-center"
                  >
                    <div className="font-serif text-3xl font-bold text-[#3D006E]">
                      {m.value}
                    </div>
                    <div className="text-xs text-gray-500 font-sans mt-1">{m.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — Numbered reasons */}
            <div className="flex flex-col gap-8">
              {reasons.map((reason) => (
                <div
                  key={reason.number}
                  className="flex gap-5 group"
                  aria-label={`Raison ${reason.number}: ${reason.title}`}
                >
                  {/* Number */}
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[#E91E8C]/10 group-hover:bg-[#E91E8C] flex items-center justify-center transition-colors duration-300">
                    <span className="font-serif font-bold text-[#E91E8C] group-hover:text-white text-lg transition-colors duration-300">
                      {reason.number}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="pt-1">
                    <h3 className="font-sans font-bold text-[#1a1a1a] mb-2">
                      {reason.title}
                    </h3>
                    <p className="font-sans text-gray-500 text-sm leading-relaxed">
                      {reason.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section
        id="testimonials"
        className="py-20 bg-[#f3f3f3]"
        aria-labelledby="testimonials-heading"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-12">
            <h2
              id="testimonials-heading"
              className="font-serif text-4xl md:text-5xl font-bold text-[#E91E8C] italic"
            >
              Témoignages
            </h2>
            <p className="font-sans text-gray-500 mt-3 max-w-xl">
              Ce que nos clients disent de nous.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <article
                key={t.name}
                className="bg-white rounded-2xl p-7 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col gap-4"
                aria-label={`Témoignage de ${t.name}`}
              >
                {/* Quote icon */}
                <Quote
                  className="w-8 h-8 text-[#E91E8C]/30"
                  aria-hidden="true"
                />

                {/* Stars */}
                <div className="flex gap-0.5" aria-label={`Note: ${t.rating} étoiles sur 5`}>
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 text-[#E91E8C] fill-[#E91E8C]"
                      aria-hidden="true"
                    />
                  ))}
                </div>

                <p className="font-sans text-gray-600 text-sm leading-relaxed flex-1 italic">
                  &ldquo;{t.quote}&rdquo;
                </p>

                {/* Author */}
                <div className="flex items-center gap-3 pt-3 border-t border-gray-100">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#3D006E] to-[#E91E8C] flex items-center justify-center text-white font-bold text-sm font-sans">
                    {t.initials}
                  </div>
                  <div>
                    <div className="font-sans font-bold text-sm text-[#1a1a1a]">{t.name}</div>
                    <div className="font-sans text-xs text-gray-400">{t.role}</div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
