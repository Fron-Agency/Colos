import Image from 'next/image'
import { ArrowRight, Calendar } from 'lucide-react'

const posts = [
  {
    id: 1,
    title: "Naviguer l'esprit tranquille : l'importance de l'assurance voyage en Suisse",
    excerpt:
      "Découvrez pourquoi une assurance voyage est indispensable pour tout résident suisse qui part à l'étranger.",
    image: '/images/blog-travel.jpg',
    date: '15 Nov 2024',
    category: 'Voyage',
    href: '#',
  },
  {
    id: 2,
    title: 'Préserver votre avenir : votre partenaire de confiance en assurance',
    excerpt:
      "Comment choisir la bonne assurance-vie pour sécuriser l'avenir de votre famille en Suisse.",
    image: '/images/blog-family.jpg',
    date: '02 Oct 2024',
    category: 'Famille',
    href: '#',
  },
  {
    id: 3,
    title: "Gardien de votre paradis suisse : dévoiler l'essence de l'assurance de biens avec Colos",
    excerpt:
      "Tout ce que vous devez savoir sur la protection de votre domicile avec une assurance habitation adaptée.",
    image: '/images/blog-home.jpg',
    date: '18 Sep 2024',
    category: 'Habitation',
    href: '#',
  },
]

export default function BlogSection() {
  return (
    <section id="blog" className="py-20 bg-white" aria-labelledby="blog-heading">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-12">
          {/* Pink dash */}
          <div className="w-8 h-1 bg-[#E91E8C] rounded-full mb-5" aria-hidden="true" />
          <span className="text-xs font-bold tracking-widest uppercase text-gray-400 block mb-3">
            NOTRE BLOG
          </span>
          <h2
            id="blog-heading"
            className="font-serif text-4xl md:text-5xl font-bold text-[#1a1a1a] text-balance"
          >
            Dernières nouvelles &amp;{' '}
            <span className="text-[#E91E8C] italic">mises à jour</span>
          </h2>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {posts.map((post) => (
            <article
              key={post.id}
              className="group cursor-pointer"
              aria-label={post.title}
            >
              {/* Image */}
              <div className="overflow-hidden rounded-2xl mb-5 relative">
                <Image
                  src={post.image}
                  alt={post.title}
                  width={560}
                  height={320}
                  className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {/* Category badge */}
                <span className="absolute top-4 left-4 bg-[#E91E8C] text-white text-xs font-bold px-3 py-1 rounded-full">
                  {post.category}
                </span>
              </div>

              {/* Meta */}
              <div className="flex items-center gap-1.5 text-gray-400 text-xs font-sans mb-3">
                <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                <time dateTime={post.date}>{post.date}</time>
              </div>

              {/* Title */}
              <h3 className="font-sans font-bold text-[#1a1a1a] text-base leading-snug mb-3 group-hover:text-[#E91E8C] transition-colors duration-200">
                {post.title}
              </h3>

              {/* Excerpt */}
              <p className="font-sans text-gray-500 text-sm leading-relaxed mb-4">
                {post.excerpt}
              </p>

              {/* Read more */}
              <a
                href={post.href}
                className="inline-flex items-center gap-1.5 text-[#E91E8C] text-xs font-bold uppercase tracking-wide hover:gap-3 transition-all duration-200"
                aria-label={`Lire l'article: ${post.title}`}
              >
                Lire l&apos;article
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>

        {/* View all */}
        <div className="flex justify-center mt-12">
          <a
            href="#"
            className="inline-flex items-center gap-2 border-2 border-[#E91E8C] text-[#E91E8C] hover:bg-[#E91E8C] hover:text-white font-semibold px-8 py-3 rounded-md transition-all duration-200"
          >
            Voir tous les articles
          </a>
        </div>
      </div>
    </section>
  )
}
