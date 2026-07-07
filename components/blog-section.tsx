import Image from 'next/image'
import { ArrowRight, Clock } from 'lucide-react'

const posts = [
  {
    tag: 'Health Insurance',
    tagColor: 'bg-primary/10 text-primary',
    title: 'How to Switch Your Swiss Health Insurance Before the November Deadline',
    excerpt:
      'Every year, Swiss residents can save hundreds of francs by switching health insurer before 30 November. Here is your complete guide.',
    readTime: '5 min',
    date: 'Nov 12, 2025',
    image: '/images/blog-family.webp',
    imagePosition: 'object-[center_20%]',
  },
  {
    tag: 'Guide',
    tagColor: 'bg-emerald-500/10 text-emerald-600',
    title: 'Deductibles Explained: Which Franchise Is Right for You?',
    excerpt:
      'Choosing the right deductible can dramatically change your monthly premium. We break down the maths for every life situation.',
    readTime: '7 min',
    date: 'Oct 28, 2025',
    image: '/images/blog-home.webp',
    imagePosition: 'object-[center_35%]',
  },
  {
    tag: 'Expats',
    tagColor: 'bg-violet-500/10 text-violet-600',
    title: "Switzerland Health Insurance for Expats: Everything You Need to Know",
    excerpt:
      'Newly arrived in Switzerland? You have 3 months to pick a health insurer. We explain the rules, costs and the best options for expatriates.',
    readTime: '9 min',
    date: 'Oct 15, 2025',
    image: '/images/blog-travel.webp',
    imagePosition: 'object-[center_25%]',
  },
]

export function BlogSection() {
  return (
    <section className="py-24 lg:py-32 bg-background" id="blog">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 lg:mb-14">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-4">
              Guides & Insights
            </p>
            <h2 className="font-serif text-4xl lg:text-5xl text-foreground text-balance max-w-md">
              Insurance{' '}
              <span className="italic text-primary">made simple</span>
            </h2>
          </div>
          <a
            href="#"
            className="flex items-center gap-2 text-sm font-semibold text-primary hover:gap-3 transition-all"
          >
            Read all articles
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* Posts grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <a
              key={post.title}
              href="#"
              className="group bg-card rounded-3xl border border-border"
            >
              {/* Thumbnail */}
              <div className="h-56 rounded-t-3xl relative overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className={`object-cover ${post.imagePosition} transition-transform duration-500 group-hover:scale-105`}
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/0 to-black/0" />
                <span className={`absolute top-4 left-4 text-xs font-bold px-3 py-1.5 rounded-full ${post.tagColor} border border-current/20 z-10`}>
                  {post.tag}
                </span>
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col gap-3 flex-1">
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <span>{post.date}</span>
                  <span className="w-1 h-1 rounded-full bg-muted-foreground/50" />
                  <Clock className="w-3 h-3" />
                  <span>{post.readTime} read</span>
                </div>

                <h3 className="font-semibold text-foreground text-base leading-snug group-hover:text-primary transition-colors">
                  {post.title}
                </h3>

                <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                  {post.excerpt}
                </p>

                <div className="flex items-center gap-1 text-xs font-semibold text-primary group-hover:gap-2 transition-all mt-1">
                  Read article
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
