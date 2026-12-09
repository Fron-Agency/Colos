import { Footer } from '@/components/footer'
import { localizedMetadata } from '@/lib/request-language'

export function generateMetadata() { return localizedMetadata('/contact') }

// The footer's contact-page variant renders the page header, contact details and enquiry form.
export default function Contact() {
  return (
    <main>
      <Footer contactPage />
    </main>
  )
}
