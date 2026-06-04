"use client"

import { useLanguage } from "@/components/app-shell"
import Footer from "@/components/footer"
import BlogSection from "@/components/blog-section"

export default function Blog() {
  const { lang } = useLanguage()

  return (
    <main
      className="min-h-screen"
      style={{
        background:
          "linear-gradient(110deg, #3D006E 0%, #6B1A8A 35%, #A855C8 60%, #e8d5f0 80%, #f5eef8 100%)",
      }}
    >
        <div className="py-24">
          <BlogSection lang={lang} showViewAllBtn={false}/>
        </div>
        <Footer lang={lang} />
    </main>
  )
}