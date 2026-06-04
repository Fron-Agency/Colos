"use client"

import Image from 'next/image'
import { ArrowRight, Calendar } from 'lucide-react'
import translations from '@/lib/translations'
import Link from 'next/link'
import { useLanguage } from './app-shell'

interface BlogSectionProps {
  showViewAllBtn?: boolean
  asH1: boolean
}

export default function BlogSection({ showViewAllBtn = true, asH1 }: BlogSectionProps) {
  const { lang } = useLanguage()
  const locale = translations[lang].blog
  const posts = locale.posts
  return (
    <section id="blog" className="py-20 bg-white" aria-labelledby="blog-heading">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        { asH1 ? (
        <div className="mb-12">
          {/* Pink dash */}
          <div className="w-8 h-1 bg-[#E91E8C] rounded-full mb-5" aria-hidden="true" />
          <span className="text-xs font-bold tracking-widest uppercase text-gray-400 block mb-3">
            {locale.headerLabel}
          </span>
          <h1
            id="blog-heading"
            className="font-serif text-4xl md:text-5xl font-bold text-[#1a1a1a] text-balance"
          >
            {locale.headingPrefix}{' '}
            <span className="text-[#E91E8C] italic">{locale.headingHighlight}</span>
            {locale.headingSuffix ? ` ${locale.headingSuffix}` : ''}
          </h1>
          <h2 className="font-sans text-lg text-gray-500 mt-4 max-w-2xl">
            {locale.subtitle}
          </h2>
        </div>
        ) : (
        <div className="mb-12">
          {/* Pink dash */}
          <div className="w-8 h-1 bg-[#E91E8C] rounded-full mb-5" aria-hidden="true" />
          <span className="text-xs font-bold tracking-widest uppercase text-gray-400 block mb-3">
            {locale.headerLabel}
          </span>
          <h5
            id="blog-heading"
            className="font-serif text-4xl md:text-5xl font-bold text-[#1a1a1a] text-balance"
          >
            {locale.headingPrefix}{' '}
            <span className="text-[#E91E8C] italic">{locale.headingHighlight}</span>
            {locale.headingSuffix ? ` ${locale.headingSuffix}` : ''}
          </h5>
          <p className="font-sans text-lg text-gray-500 mt-4 max-w-2xl">
            {locale.subtitle}
          </p>
        </div>
        )}


        {/* Cards */}
        <Link href="/blog" className="grid md:grid-cols-3 gap-8">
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
                  sizes="(max-width: 768px) 100vw, 560px"
                  className="w-full aspect-[16/9] object-cover group-hover:scale-105 transition-transform duration-500"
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
              <p className="font-sans font-bold text-[#1a1a1a] text-base leading-snug mb-3 group-hover:text-[#E91E8C] transition-colors duration-200">
                {post.title}
              </p>

              {/* Excerpt */}
              <p className="font-sans text-gray-500 text-sm leading-relaxed mb-4">
                {post.excerpt}
              </p>

              {/* Read more */}
              <span
                className="inline-flex items-center gap-1.5 text-[#E91E8C] text-xs font-bold uppercase tracking-wide"
                aria-label={`${locale.readArticle}: ${post.title}`}
              >
                {locale.readArticle}
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </article>
          ))}
        </Link>

        {/* View all */}
        {showViewAllBtn && (
          <Link href="/blog" className="flex justify-center mt-12">
            <span
              className="inline-flex items-center gap-2 border-2 hover:bg-[#E91E8C] hover:text-white hover:border-none border-[#E91E8C] text-[#E91E8C] font-semibold px-8 py-3 rounded-md"
            >
              {locale.viewAll}
            </span>
          </Link>
        )}

      </div>
    </section>
  )
}
