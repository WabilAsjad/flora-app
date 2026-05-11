'use client'

import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'

type Message = {
  role: 'user' | 'assistant'
  content: string
}

const QUICK_PROMPTS = [
  { label: '💸 budgeting 101', text: 'How do I start budgeting on a tight income?' },
  { label: '🎓 student loans', text: 'How do student loans work and when do I have to pay them back?' },
  { label: '📈 investing basics', text: 'What is a Roth IRA and should I open one in my 20s?' },
  { label: '🌙 halal investing', text: 'How do I start investing in a halal way?' },
  { label: '🏦 emergency fund', text: 'How do I build an emergency fund as a college student?' },
  { label: '💳 credit score', text: 'How do I build credit from scratch?' },
]

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  // Auto-resize textarea
  useEffect(() => {
    const ta = textareaRef.current
    if (!ta) return
    ta.style.height = 'auto'
    ta.style.height = Math.min(ta.scrollHeight, 120) + 'px'
  }, [input])

  async function sendMessage(text?: string) {
    const content = (text ?? input).trim()
    if (!content || loading) return

    setInput('')
    const newMessages: Message[] = [...messages, { role: 'user', content }]
    setMessages(newMessages)
    setLoading(true)

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: newMessages }),
      })

      const data = await res.json()
      const reply = data.message || "I had a little hiccup — try asking again! 💙"

      setMessages(prev => [...prev, { role: 'assistant', content: reply }])
    } catch {
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: "Oops, something went wrong on my end. Try again in a moment! 💙"
      }])
    } finally {
      setLoading(false)
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  const isEmpty = messages.length === 0

  return (
    <div className="flex flex-col h-screen bg-flora-mist">

      {/* Header */}
      <header className="flex items-center justify-between px-4 py-3 border-b border-flora-purple/10 bg-white/80 backdrop-blur-sm">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-7 h-7 rounded-full bg-flora-purple flex items-center justify-center group-hover:scale-110 transition-transform">
            <span className="text-white text-xs">🌿</span>
          </div>
          <span className="font-display text-flora-ink text-lg tracking-tight">Flora</span>
        </Link>
        <div className="flex items-center gap-2 text-xs text-flora-teal font-medium">
          <span className="w-1.5 h-1.5 rounded-full bg-flora-teal animate-pulse inline-block"></span>
          Online
        </div>
      </header>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-6">
        <div className="max-w-2xl mx-auto flex flex-col gap-4">

          {/* Empty state */}
          {isEmpty && (
            <div className="flex flex-col items-center text-center py-8 gap-6 animate-fade-in">
              <div className="w-16 h-16 rounded-full bg-flora-purple-light flex items-center justify-center text-2xl">
                🌿
              </div>
              <div>
                <h2 className="font-display text-2xl text-flora-ink mb-2">Hey, I&apos;m Flora</h2>
                <p className="text-gray-500 text-sm max-w-sm leading-relaxed">
                  Your money coach — no judgment, no jargon. Ask me anything about budgeting, saving, investing, or building your financial confidence.
                </p>
              </div>

              {/* Quick prompts */}
              <div className="flex flex-wrap gap-2 justify-center max-w-md">
                {QUICK_PROMPTS.map(({ label, text }) => (
                  <button
                    key={label}
                    onClick={() => sendMessage(text)}
                    className="text-xs px-3 py-1.5 rounded-full border border-flora-purple/20 bg-white text-flora-purple hover:bg-flora-purple-light hover:border-flora-purple/40 transition-all duration-150"
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Message list */}
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-fade-up opacity-0-start`}
              style={{ animationFillMode: 'forwards' }}
            >
              {msg.role === 'assistant' && (
                <div className="w-8 h-8 rounded-full bg-flora-purple-light flex items-center justify-center flex-shrink-0 mt-0.5 text-sm">
                  🌿
                </div>
              )}
              <div
                className={`max-w-[80%] px-4 py-3 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${
                  msg.role === 'user'
                    ? 'bg-flora-purple text-white rounded-br-sm'
                    : 'bg-white text-flora-ink rounded-bl-sm shadow-sm shadow-flora-purple/5 border border-flora-purple/5'
                }`}
              >
                {msg.content}
              </div>
            </div>
          ))}

          {/* Typing indicator */}
          {loading && (
            <div className="flex gap-3 justify-start animate-fade-in">
              <div className="w-8 h-8 rounded-full bg-flora-purple-light flex items-center justify-center flex-shrink-0 text-sm">
                🌿
              </div>
              <div className="bg-white px-4 py-3.5 rounded-2xl rounded-bl-sm shadow-sm border border-flora-purple/5 flex gap-1.5 items-center">
                <span className="typing-dot w-2 h-2 rounded-full bg-flora-purple-mid inline-block"></span>
                <span className="typing-dot w-2 h-2 rounded-full bg-flora-purple-mid inline-block"></span>
                <span className="typing-dot w-2 h-2 rounded-full bg-flora-purple-mid inline-block"></span>
              </div>
            </div>
          )}

          <div ref={bottomRef} />
        </div>
      </div>

      {/* Quick prompts (persistent, shown after first message) */}
      {!isEmpty && (
        <div className="px-4 py-2 max-w-2xl mx-auto w-full">
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
            {QUICK_PROMPTS.slice(0, 4).map(({ label, text }) => (
              <button
                key={label}
                onClick={() => sendMessage(text)}
                disabled={loading}
                className="text-xs px-3 py-1.5 rounded-full border border-flora-purple/20 bg-white text-flora-purple hover:bg-flora-purple-light whitespace-nowrap transition-all duration-150 disabled:opacity-40"
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input area */}
      <div className="px-4 pb-4 pt-2 max-w-2xl mx-auto w-full">
        <div className="flex gap-2 items-end bg-white rounded-2xl border border-flora-purple/15 shadow-sm shadow-flora-purple/5 px-4 py-3 focus-within:border-flora-purple/40 transition-colors">
          <textarea
            ref={textareaRef}
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask Flora anything about money..."
            rows={1}
            disabled={loading}
            className="flex-1 resize-none bg-transparent text-sm text-flora-ink placeholder:text-gray-400 outline-none leading-relaxed disabled:opacity-60"
          />
          <button
            onClick={() => sendMessage()}
            disabled={loading || !input.trim()}
            className="w-8 h-8 rounded-full bg-flora-purple flex items-center justify-center flex-shrink-0 hover:bg-opacity-90 disabled:opacity-30 transition-all duration-150 hover:scale-105 active:scale-100"
            aria-label="Send message"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M7 12V2M7 2L3 6M7 2L11 6" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
        <p className="text-center text-xs text-gray-400 mt-2">
          General education only — not personalized financial advice
        </p>
      </div>

    </div>
  )
}
