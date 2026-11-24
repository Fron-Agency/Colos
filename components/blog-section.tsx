'use client'

import Image from 'next/image'
import { ArrowRight, Clock } from 'lucide-react'
import Link from '@/components/localized-link'
import { existingTranslation } from '@/lib/translations'
import { useLanguage } from './app-shell'

const tagColors = [
  'bg-primary/10 text-primary',
  'bg-emerald-500/10 text-emerald-600',
  'bg-violet-500/10 text-violet-600',
]

const imagePositions = [
  'object-[center_20%]',
  'object-[center_35%]',
  'object-[center_25%]',
]

export function BlogSection() {
  const { lang } = useLanguage()
  const t = existingTranslation(lang).blog

  return (
    <section className="py-24 lg:py-32 bg-background" id="blog">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 lg:mb-14">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-4">
              {t.headerLabel}
            </p>
            <h2 className="font-serif text-4xl lg:text-5xl text-foreground text-balance max-w-md">
              {t.headingPrefix}{' '}
              <span className="italic text-primary">{t.headingHighlight}</span>
              {t.headingSuffix}
            </h2>
          </div>
        </div>

        {/* Posts grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.posts.map((post, index) => (
            <article
              key={post.id}
              className="group relative bg-card rounded-3xl border border-border"
            >
              {/* Thumbnail */}
              <div className="h-56 rounded-t-3xl relative overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className={`object-cover ${imagePositions[index % imagePositions.length]} transition-transform duration-500 group-hover:scale-105`}
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/0 to-black/0" />
                <span className={`absolute top-4 left-4 text-xs font-bold px-3 py-1.5 rounded-full ${tagColors[index % tagColors.length]} border border-current/20 z-10`}>
                  {post.category}
                </span>
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col gap-3 flex-1">
                {post.date && post.readTime && (
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span>{post.date}</span>
                    <span className="w-1 h-1 rounded-full bg-muted-foreground/50" />
                    <Clock className="w-3 h-3" />
                    <span>{post.readTime} {t.readTimeSuffix}</span>
                  </div>
                )}

                <h3 className="font-semibold text-foreground text-base leading-snug group-hover:text-primary transition-colors">
                  <Link href={post.href} className="after:absolute after:inset-0">
                    {post.title}
                  </Link>
                </h3>

                <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                  {post.excerpt}
                </p>

                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                  {t.readArticle}
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </span>


              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
