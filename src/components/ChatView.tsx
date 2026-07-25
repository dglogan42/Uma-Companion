import { useEffect, useRef, useState } from 'react'
import { greeting, replyToMessage } from '../lib/companion'

export interface ChatMessage {
  id: string
  role: 'user' | 'uma'
  text: string
  at: number
}

interface Props {
  messages: ChatMessage[]
  setMessages: React.Dispatch<React.SetStateAction<ChatMessage[]>>
}

function uid() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
}

export function ChatView({ messages, setMessages }: Props) {
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const endRef = useRef<HTMLDivElement>(null)
  const seeded = useRef(false)

  useEffect(() => {
    if (!seeded.current && messages.length === 0) {
      seeded.current = true
      setMessages([
        {
          id: uid(),
          role: 'uma',
          text: greeting(),
          at: Date.now(),
        },
      ])
    }
  }, [messages.length, setMessages])

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, typing])

  function send(text: string) {
    const trimmed = text.trim()
    if (!trimmed || typing) return

    const userMsg: ChatMessage = {
      id: uid(),
      role: 'user',
      text: trimmed,
      at: Date.now(),
    }
    setMessages((m) => [...m, userMsg])
    setInput('')
    setTyping(true)

    const delay = 450 + Math.min(900, trimmed.length * 12)
    window.setTimeout(() => {
      setMessages((m) => [
        ...m,
        {
          id: uid(),
          role: 'uma',
          text: replyToMessage(trimmed),
          at: Date.now(),
        },
      ])
      setTyping(false)
    }, delay)
  }

  return (
    <div className="chat-view">
      <div className="chat-stream" role="log" aria-live="polite">
        {messages.map((m) => (
          <div key={m.id} className={`bubble-row ${m.role}`}>
            {m.role === 'uma' && (
              <div className="avatar" aria-hidden>
                U
              </div>
            )}
            <div className={`bubble ${m.role}`}>
              <p>{m.text}</p>
              <time dateTime={new Date(m.at).toISOString()}>
                {new Date(m.at).toLocaleTimeString([], {
                  hour: 'numeric',
                  minute: '2-digit',
                })}
              </time>
            </div>
          </div>
        ))}
        {typing && (
          <div className="bubble-row uma">
            <div className="avatar" aria-hidden>
              U
            </div>
            <div className="bubble uma typing" aria-label="Uma is typing">
              <span />
              <span />
              <span />
            </div>
          </div>
        )}
        <div ref={endRef} />
      </div>

      <form
        className="composer"
        onSubmit={(e) => {
          e.preventDefault()
          send(input)
        }}
      >
        <label className="sr-only" htmlFor="chat-input">
          Message Uma
        </label>
        <input
          id="chat-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Message Uma…"
          autoComplete="off"
          enterKeyHint="send"
        />
        <button type="submit" className="btn btn-primary send" disabled={!input.trim() || typing}>
          Send
        </button>
      </form>
    </div>
  )
}
