import { useEffect, useMemo, useState } from 'react'
import { ChatView, type ChatMessage } from './components/ChatView'
import { HomeView } from './components/HomeView'
import { InstallBanner } from './components/InstallBanner'
import { MoodView, type MoodEntry } from './components/MoodView'
import { NotesView, type Note } from './components/NotesView'
import { useLocalState } from './hooks/useLocalState'
import { usePwaInstall } from './hooks/usePwaInstall'
import './App.css'

type View = 'home' | 'chat' | 'mood' | 'notes'

function initialView(): View {
  try {
    const params = new URLSearchParams(window.location.search)
    const v = params.get('view')
    if (v === 'chat' || v === 'mood' || v === 'notes' || v === 'home') return v
  } catch {
    // ignore
  }
  return 'home'
}

function App() {
  const [view, setView] = useState<View>(initialView)
  const [messages, setMessages] = useLocalState<ChatMessage[]>('messages', [])
  const [moodEntries, setMoodEntries] = useLocalState<MoodEntry[]>('moods', [])
  const [notes, setNotes] = useLocalState<Note[]>('notes', [])
  const pwa = usePwaInstall()

  const title = useMemo(() => {
    switch (view) {
      case 'chat':
        return 'Chat'
      case 'mood':
        return 'Mood'
      case 'notes':
        return 'Notes'
      default:
        return 'Home'
    }
  }, [view])

  useEffect(() => {
    document.title = view === 'home' ? 'Uma Companion' : `${title} · Uma Companion`
  }, [title, view])

  function openChatWith(text: string) {
    setMessages((m) => [
      ...m,
      {
        id: `${Date.now()}-uma`,
        role: 'uma',
        text,
        at: Date.now(),
      },
    ])
    setView('chat')
  }

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header className="topbar">
        <button
          type="button"
          className="brand"
          onClick={() => setView('home')}
          aria-label="Uma Companion home"
        >
          <img src="/icons/icon-192.png" alt="" width={32} height={32} />
          <span>
            Uma
            <small>Companion</small>
          </span>
        </button>

        <div className="topbar-actions">
          {!pwa.online && (
            <span className="offline-chip" title="Working offline">
              Offline
            </span>
          )}
          {pwa.canInstall && !pwa.installed && (
            <button type="button" className="btn btn-ghost" onClick={pwa.promptInstall}>
              Install
            </button>
          )}
        </div>
      </header>

      <InstallBanner pwa={pwa} />

      <main id="main" className="main">
        {view === 'home' && (
          <HomeView
            moodEntries={moodEntries}
            notes={notes}
            online={pwa.online}
            installed={pwa.installed}
            onNavigate={setView}
          />
        )}
        {view === 'chat' && (
          <ChatView messages={messages} setMessages={setMessages} />
        )}
        {view === 'mood' && (
          <MoodView
            entries={moodEntries}
            setEntries={setMoodEntries}
            onLogged={openChatWith}
          />
        )}
        {view === 'notes' && <NotesView notes={notes} setNotes={setNotes} />}
      </main>

      <nav className="tabbar" aria-label="Primary">
        {(
          [
            ['home', 'Home', '⌂'],
            ['chat', 'Chat', '💬'],
            ['mood', 'Mood', '🌈'],
            ['notes', 'Notes', '📝'],
          ] as const
        ).map(([id, label, icon]) => (
          <button
            key={id}
            type="button"
            className={view === id ? 'active' : undefined}
            onClick={() => setView(id)}
            aria-current={view === id ? 'page' : undefined}
          >
            <span aria-hidden>{icon}</span>
            {label}
          </button>
        ))}
      </nav>
    </div>
  )
}

export default App
