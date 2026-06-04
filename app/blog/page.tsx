import type { Metadata } from 'next'
import Footer from "@/components/footer"
import BlogSection from "@/components/blog-section"

export const metadata: Metadata = {
  title: 'COLOS Blog',
  description: 'In blog page of COLOS SA you can check out newest blogs',
  alternates: {
    canonical: '/blog',
  },
}

export default function Blog() {
  return (
    <main
      className="min-h-screen"
      style={{
        background:
          "linear-gradient(110deg, #3D006E 0%, #6B1A8A 35%, #A855C8 60%, #e8d5f0 80%, #f5eef8 100%)",
      }}
    >
        <div className="py-24">
          <BlogSection showViewAllBtn={false} asH1={true} />
        </div>
        <Footer />
    </main>
  )
}