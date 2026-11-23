"use client"

import { existingTranslation, type Language } from "@/lib/translations"
import { Mail, Phone, MapPin, Send, ChevronDown, CheckCircle } from "lucide-react"
import { useState } from "react"
import { useToast } from "@/hooks/use-toast"
import { useLanguage } from "./app-shell"

export default function ContactSection() {
    const { lang } = useLanguage()
    const t = existingTranslation(lang).footer
    const contact = existingTranslation(lang).contact

    const { toast } = useToast()
    const [form, setForm] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        referralSource: '',
        subject: '',
        message: ''
    })
    const [subscribed, setSubscribed] = useState(false)

    const handleSubscribe = async (e: React.FormEvent) => {
        e.preventDefault()

        if (!form.email || !form.firstName) return

        try {
        const res = await fetch("/api/contact", {
            method: "POST",
            headers: {
            "Content-Type": "application/json",
            },
            body: JSON.stringify(form),
        })

        if (!res.ok) {
            throw new Error("Failed to submit form")
        }

        setSubscribed(true)
        toast({
            title: "Success!",
            description: "Your message has been sent successfully. We'll get back to you soon.",
        })
        setForm({
            firstName: '',
            lastName: '',
            email: '',
            phone: '',
            referralSource: '',
            subject: '',
            message: ''
        })
        } catch (error) {
        console.error(error)
        }
    }
    
    return (
    <section
      id="contact"
      className="py-36"
      aria-labelledby="contact-heading"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}  
        <div className="mb-8">
          <h1
            id="contact-heading"
            className="font-serif text-4xl md:text-5xl font-bold text-white mb-6"
          >
            Let's build something{" "}
            <span className="text-[#E91E8C] italic">great together</span>
          </h1>
          <h2 className="text-white/80 text-lg leading-relaxed max-w-3xl mx-auto mb-6">
            {contact.subtitle}
          </h2>
          <p className="text-white/80 text-lg leading-none">
            Whether you have a project in mind, need expert advice, or want to learn more about our services, we'd love to hear from you.
          </p>
        </div>

        <div className="flex flex-col-reverse lg:grid lg:grid-cols-3 gap-8">
          {/* Contact Info */}
          <div className="space-y-4">
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <Mail className="w-6 h-6 text-[#E91E8C] mb-4" />
              <h3 className="font-bold text-[#1a1a1a] mb-2">{t.emailPlaceholder}</h3>
              <p className="text-gray-600">info@colos.ch</p>    
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <Phone className="w-6 h-6 text-[#E91E8C] mb-4" />
              <h3 className="font-bold text-[#1a1a1a] mb-2">{t.phonePlaceholder}</h3>
              <a href="tel:+41215526022" className="text-gray-600 hover:underline">+41 21 552 60 22</a>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <MapPin className="w-6 h-6 text-[#E91E8C] mb-4" />
              <h3 className="font-bold text-[#1a1a1a] mb-2">{t.addressInfo}</h3>
              <p className="text-gray-600">
                Switzerland
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-3xl p-8 shadow-xl">
              {subscribed && (
                <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-green-900">Message sent successfully!</p>
                    <p className="text-sm text-green-700">Thank you for contacting us. We'll get back to you soon.</p>
                  </div>
                </div>
              )}
              <form onSubmit={handleSubscribe} className="space-y-5" noValidate>
                <div className="grid md:grid-cols-2 gap-5">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            {t.firstNamePlaceholder}
                        </label>
                        <input
                            type="text"
                            value={form.firstName}
                            onChange={(e) =>
                            setForm({
                                ...form,
                                firstName: e.target.value,
                            })
                            }
                            className="w-full border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#E91E8C]"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            {t.lastNamePlaceholder}
                        </label>
                        <input
                            type="text"
                            value={form.lastName}
                            onChange={(e) =>
                            setForm({
                                ...form,
                                lastName: e.target.value,
                            })
                            }
                            className="w-full border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#E91E8C]"
                        />
                    </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {t.emailInputLabel}
                    </label>
                    <input
                      type="email"
                      className="w-full border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#E91E8C]"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {t.phoneInputLabel}
                    </label>
                    <input
                      type="text"
                      className="w-full border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#E91E8C]"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value})}
                    />
                  </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            {t.referralSource}
                        </label>

                        <select
                            name="referralSource"
                            value={form.referralSource || ""}
                            onChange={(e) =>
                            setForm({
                                ...form,
                                referralSource: e.target.value,
                            })
                            }
                            className="w-full border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#E91E8C]"
                        >
                            <option value="">{t.referralOptions.select}</option>
                            <option value="Facebook">{t.referralOptions.facebook}</option>
                            <option value="Instagram">{t.referralOptions.instagram}</option>
                            <option value="Website">{t.referralOptions.website}</option>
                            <option value="Friend">{t.referralOptions.friend}</option>
                            <option value="Company">{t.referralOptions.company}</option>
                            <option value="Other">{t.referralOptions.other}</option>
                        </select>
                        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />

                    </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t.subject}
                  </label>
                  <input
                    type="text"
                    className="w-full border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#E91E8C]"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t.message}
                  </label>
                  <textarea
                    rows={6}
                    className="w-full border border-gray-200 rounded-lg px-4 py-3 resize-none focus:outline-none focus:ring-2 focus:ring-[#E91E8C]"
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 bg-[#E91E8C] hover:bg-[#c41578] text-white font-semibold px-8 py-3 rounded-lg transition-colors"
                >
                  {t.send}
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}