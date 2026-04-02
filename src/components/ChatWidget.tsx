import { useCallback, useEffect, useId, useRef, useState } from 'react'
import { profile } from '../data/profile'
import { getAssistantReply } from '../lib/assistant'
import './ChatWidget.css'

type Msg = { id: string; role: 'user' | 'assistant'; text: string }

export function ChatWidget() {
  const panelId = useId()
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [messages, setMessages] = useState<Msg[]>([
    {
      id: 'welcome',
      role: 'assistant',
      text: `Hi! I'm a lightweight assistant for ${profile.name}'s portfolio. Ask about skills, projects, or how to reach out—I'll answer from this site's context, or use the demo brain if no API key is configured.`,
    },
  ])
  const listRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, open])

  const send = useCallback(async () => {
    const text = input.trim()
    if (!text || loading) return
    setInput('')
    const userMsg: Msg = { id: crypto.randomUUID(), role: 'user', text }
    setMessages((m) => [...m, userMsg])
    setLoading(true)
    try {
      const prior = messages.map(({ role, text }) => ({ role, text }))
      const reply = await getAssistantReply(text, prior)
      setMessages((m) => [...m, { id: crypto.randomUUID(), role: 'assistant', text: reply }])
    } finally {
      setLoading(false)
    }
  }, [input, loading, messages])

  return (
    <div className={`chat-widget ${open ? 'is-open' : ''}`}>
      <button
        type="button"
        className="chat-widget__fab"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((o) => !o)}
      >
        {open ? 'Close' : 'AI'}
      </button>
      <div id={panelId} className="chat-widget__panel" role="dialog" aria-label="AI chat">
        <header className="chat-widget__head">
          <span className="chat-widget__title">Portfolio assistant</span>
          <span className="chat-widget__hint">Demo + optional API</span>
        </header>
        <div ref={listRef} className="chat-widget__messages">
          {messages.map((m) => (
            <div key={m.id} className={`chat-widget__bubble chat-widget__bubble--${m.role}`}>
              {m.text}
            </div>
          ))}
          {loading && (
            <div className="chat-widget__bubble chat-widget__bubble--assistant chat-widget__typing">
              Thinking…
            </div>
          )}
        </div>
        <form
          className="chat-widget__form"
          onSubmit={(e) => {
            e.preventDefault()
            void send()
          }}
        >
          <label htmlFor="chat-input" className="visually-hidden">
            Message
          </label>
          <input
            id="chat-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask anything…"
            autoComplete="off"
            disabled={loading}
          />
          <button type="submit" disabled={loading || !input.trim()}>
            Send
          </button>
        </form>
      </div>
    </div>
  )
}
