'use client'

import { useState } from 'react'
import { Send, Sparkles, Bot, User, ArrowRight } from 'lucide-react'

type Message = {
  role: 'assistant' | 'user'
  text: string
}

const initialMessages: Message[] = [
  {
    role: 'assistant',
    text: "Hi, I'm Clara, your COLOS AI insurance advisor. I'll help you find the perfect health insurance plan in under 2 minutes. Where do you live in Switzerland?",
  },
]

const chatFlow: { question: string; options?: string[] }[] = [
  { question: "Great! And how old are you?", options: ['Under 25', '25–40', '41–55', '55+'] },
  { question: "Do you have a family or dependants to cover?", options: ['Just myself', 'Me + partner', 'Family with kids'] },
  { question: "Are you interested in supplementary insurance (e.g. dental, vision)?", options: ['Yes, definitely', 'Maybe later', 'No, just basic'] },
  { question: "Perfect! Based on your profile, I've found 3 great plans that could save you up to CHF 840/year. Shall I show you the full comparison?" , options: ['Show me the plans', 'Talk to an advisor'] },
]

export function AIAdvisor() {
  const [messages, setMessages] = useState<Message[]>(initialMessages)
  const [step, setStep] = useState(0)
  const [inputValue, setInputValue] = useState('')
  const [isDone, setIsDone] = useState(false)

  const handleOption = (option: string) => {
    const userMsg: Message = { role: 'user', text: option }
    const nextStep = step + 1

    if (nextStep < chatFlow.length) {
      const aiMsg: Message = { role: 'assistant', text: chatFlow[nextStep].question }
      setMessages((prev) => [...prev, userMsg, aiMsg])
      setStep(nextStep)
    } else {
      setMessages((prev) => [...prev, userMsg])
      setIsDone(true)
    }
  }

  const handleInput = (e: React.FormEvent) => {
    e.preventDefault()
    if (!inputValue.trim()) return

    const userMsg: Message = { role: 'user', text: inputValue }
    const nextStep = step + 1
    setInputValue('')

    if (nextStep < chatFlow.length) {
      const aiMsg: Message = { role: 'assistant', text: chatFlow[nextStep].question }
      setMessages((prev) => [...prev, userMsg, aiMsg])
      setStep(nextStep)
    } else {
      setMessages((prev) => [...prev, userMsg])
      setIsDone(true)
    }
  }

  const currentOptions = !isDone && step < chatFlow.length ? chatFlow[step].options : undefined

  return (
    <section className="py-24 lg:py-32 bg-foreground" id="ai-advisor">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Copy */}
          <div>
            <div className="inline-flex items-center gap-2 bg-white/10 text-white/80 text-xs font-semibold px-4 py-1.5 rounded-full mb-6 border border-white/20">
              <Sparkles className="w-3 h-3" />
              Powered by AI
            </div>
            <h2 className="font-serif text-4xl lg:text-5xl text-white text-balance mb-6 leading-tight">
              Meet{' '}
              <span className="italic" style={{ color: '#0057FF' }}>Clara</span>
              {', '}your AI<br className="hidden lg:block" /> Insurance Advisor
            </h2>
            <p className="text-white/60 text-lg leading-relaxed mb-8 max-w-md">
              Clara guides you through a quick, conversational process to understand your needs and instantly match you with the best Swiss insurance plans.
            </p>

            <div className="flex flex-col gap-4">
              {[
                'Personalized recommendations in 2 minutes',
                'Compares all 9 major Swiss insurers',
                'Available 24/7 — no appointment needed',
                'Hands off to a human advisor when needed',
              ].map((point) => (
                <div key={point} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                  </div>
                  <p className="text-white/70 text-sm leading-relaxed">{point}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Chat UI */}
          <div className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden">
            {/* Chat header */}
            <div className="flex items-center gap-3 px-6 py-4 border-b border-white/10 bg-white/5">
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                  <Bot className="w-5 h-5 text-white" />
                </div>
                <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-green-400 border-2 border-foreground" />
              </div>
              <div>
                <p className="text-white font-semibold text-sm">Clara</p>
                <p className="text-white/50 text-xs">COLOS AI Advisor · Online</p>
              </div>
              <div className="ml-auto flex gap-1">
                {[1,2,3].map((i) => (
                  <div key={i} className="w-2 h-2 rounded-full bg-white/20" />
                ))}
              </div>
            </div>

            {/* Messages */}
            <div className="flex flex-col gap-4 p-6 max-h-72 overflow-y-auto">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
                >
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 ${
                      msg.role === 'assistant' ? 'bg-primary' : 'bg-white/20'
                    }`}
                  >
                    {msg.role === 'assistant' ? (
                      <Bot className="w-3.5 h-3.5 text-white" />
                    ) : (
                      <User className="w-3.5 h-3.5 text-white" />
                    )}
                  </div>
                  <div
                    className={`max-w-[80%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                      msg.role === 'assistant'
                        ? 'bg-white/10 text-white/90 rounded-tl-sm'
                        : 'bg-primary text-white rounded-tr-sm'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}

              {isDone && (
                <div className="flex justify-center pt-2">
                  <a
                    href="#compare"
                    className="inline-flex items-center gap-2 bg-primary text-white text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-primary/90 transition-all"
                  >
                    See my personalized plans
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              )}
            </div>

            {/* Quick reply options */}
            {currentOptions && !isDone && (
              <div className="flex flex-wrap gap-2 px-6 pb-3">
                {currentOptions.map((opt) => (
                  <button
                    key={opt}
                    onClick={() => handleOption(opt)}
                    className="text-xs font-medium text-white/80 border border-white/20 px-3 py-1.5 rounded-full hover:bg-white/10 hover:text-white transition-all"
                  >
                    {opt}
                  </button>
                ))}
              </div>
            )}

            {/* Text input */}
            {!isDone && (
              <form
                onSubmit={handleInput}
                className="flex items-center gap-3 px-4 py-4 border-t border-white/10"
              >
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Type your answer..."
                  className="flex-1 bg-white/10 text-white placeholder:text-white/30 text-sm px-4 py-2.5 rounded-xl border border-white/20 focus:outline-none focus:border-primary focus:bg-white/15 transition-all"
                />
                <button
                  type="submit"
                  className="w-9 h-9 bg-primary rounded-xl flex items-center justify-center hover:bg-primary/90 transition-all flex-shrink-0"
                  aria-label="Send message"
                >
                  <Send className="w-4 h-4 text-white" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
