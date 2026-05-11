'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'

const topics = [
  'budgeting on a tight salary',
  'paying off student loans',
  'building an emergency fund',
  'starting to invest',
  'halal investing options',
  'saving for a wedding',
  'where your money actually goes',
]

export default function Home() {
  const [topicIndex, setTopicIndex] = useState(0)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false)
      setTimeout(() => {
        setTopicIndex(i => (i + 1) % topics.length)
        setVisible(true)
      }, 350)
    }, 2800)
    return () => clearInterval(interval)
  }, [])

  return (
    <main className="min-h-screen flex flex-col">

      {/* Nav */}
      <nav className="flex items-center justify-between px-6 py-5 max-w-5xl mx-auto w-full">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-flora-purple flex items-center justify-center">
            <span className="text-white text-xs">🌿</span>
          </div>
          <span className="font-display text-flora-ink text-lg tracking-tight">Flora</span>
        </div>
        <Link
          href="/chat"
          className="text-sm font-medium text-flora-purple hover:text-white hover:bg-flora-purple border border-flora-purple rounded-full px-5 py-2 transition-all duration-200"
        >
          Start chatting
        </Link>
      </nav>

      {/* Hero */}
      <section className="flex-1 flex flex-col items-center justify-center text-center px-6 py-20 max-w-3xl mx-auto w-full">

        {/* Pill badge */}
        <div className="inline-flex items-center gap-2 bg-flora-purple-light text-flora-purple text-xs font-medium px-4 py-1.5 rounded-full mb-8 animate-fade-up opacity-0-start">
          <span className="w-1.5 h-1.5 rounded-full bg-flora-teal inline-block"></span>
          Free to use · No judgment · Built for you
        </div>

        {/* Headline */}
        <h1
          className="font-display text-5xl md:text-6xl text-flora-ink leading-tight mb-6 animate-fade-up opacity-0-start"
          style={{ animationDelay: '100ms' }}
        >
          Finally, a money coach<br />
          <span className="text-flora-purple">who gets it.</span>
        </h1>

        {/* Rotating subhead */}
        <p
          className="text-lg text-gray-500 mb-3 animate-fade-up opacity-0-start"
          style={{ animationDelay: '200ms' }}
        >
          Ask Flora anything about
        </p>
        <div className="h-8 mb-10 flex items-center justify-center">
          <p
            className="text-lg font-medium text-flora-purple transition-opacity duration-300"
            style={{ opacity: visible ? 1 : 0 }}
          >
            {topics[topicIndex]}
          </p>
        </div>

        {/* CTA */}
        <div
          className="flex flex-col sm:flex-row gap-3 items-center animate-fade-up opacity-0-start"
          style={{ animationDelay: '300ms' }}
        >
          <Link
            href="/chat"
            className="bg-flora-purple text-white font-medium px-8 py-3.5 rounded-full hover:bg-opacity-90 transition-all duration-200 hover:scale-105 active:scale-100 shadow-lg shadow-flora-purple/20"
          >
            Chat with Flora — it&apos;s free
          </Link>
          <span className="text-sm text-gray-400">No sign-up needed</span>
        </div>
      </section>

      {/* Social proof strip */}
      <section className="border-t border-flora-purple/10 bg-white/60 backdrop-blur-sm">
        <div className="max-w-4xl mx-auto px-6 py-10 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
          {[
            { emoji: '💸', title: 'Budgeting', desc: 'See where your money goes without dread' },
            { emoji: '🌙', title: 'Halal investing', desc: 'Guidance built in — not an afterthought' },
            { emoji: '🎯', title: 'Big goals', desc: 'Weddings, travel, your first investment' },
          ].map(({ emoji, title, desc }) => (
            <div key={title} className="flex flex-col items-center gap-2">
              <span className="text-2xl">{emoji}</span>
              <p className="font-medium text-flora-ink text-sm">{title}</p>
              <p className="text-xs text-gray-500 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Quote */}
      <section className="py-16 px-6">
        <div className="max-w-2xl mx-auto text-center">
          <p className="font-display text-2xl text-flora-ink leading-relaxed mb-4">
            &ldquo;I built Flora because I couldn&apos;t find a money coach that spoke to me — as a woman, as a Muslim, as someone who started with nothing.&rdquo;
          </p>
          <p className="text-sm text-gray-400">— Flora&apos;s founder</p>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 px-6 bg-flora-purple">
        <div className="max-w-xl mx-auto text-center">
          <h2 className="font-display text-3xl text-white mb-4">
            Your financial glow-up starts here.
          </h2>
          <p className="text-flora-purple-light text-sm mb-8">
            No judgment. No jargon. Just Flora.
          </p>
          <Link
            href="/chat"
            className="inline-block bg-white text-flora-purple font-medium px-8 py-3.5 rounded-full hover:bg-flora-mist transition-all duration-200 hover:scale-105"
          >
            Start chatting — it&apos;s free
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-6 px-6 text-center text-xs text-gray-400 border-t border-flora-purple/10">
        <p>Flora provides general financial education, not personalized advice. For major decisions, consult a licensed advisor.</p>
        <p className="mt-1">© {new Date().getFullYear()} Flora · Built with care on the West Coast 🌿</p>
      </footer>

    </main>
  )
}
