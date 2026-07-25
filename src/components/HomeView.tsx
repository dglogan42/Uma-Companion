import type { MoodEntry } from './MoodView'
import type { Note } from './NotesView'
import { MOOD_META } from '../lib/companion'

interface Props {
  moodEntries: MoodEntry[]
  notes: Note[]
  online: boolean
  installed: boolean
  onNavigate: (view: 'chat' | 'mood' | 'notes') => void
}

export function HomeView({
  moodEntries,
  notes,
  online,
  installed,
  onNavigate,
}: Props) {
  const lastMood = moodEntries[0]
  const hour = new Date().getHours()
  const hello =
    hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening'

  return (
    <div className="home-view">
      <section className="hero-card">
        <div className="hero-avatar" aria-hidden>
          <span>U</span>
        </div>
        <div>
          <p className="eyebrow">Uma Companion</p>
          <h1>{hello}</h1>
          <p className="lede">
            Your offline-friendly companion for chat, mood, and notes — installable
            on iOS, Android, and desktop.
          </p>
        </div>
      </section>

      <div className="status-row">
        <span className={`pill ${online ? 'ok' : 'warn'}`}>
          {online ? 'Online' : 'Offline — still works'}
        </span>
        <span className={`pill ${installed ? 'ok' : 'info'}`}>
          {installed ? 'Installed app' : 'Browser tab'}
        </span>
      </div>

      <div className="quick-grid">
        <button type="button" className="quick" onClick={() => onNavigate('chat')}>
          <span className="q-icon">💬</span>
          <span>
            <strong>Chat</strong>
            <small>Talk with Uma</small>
          </span>
        </button>
        <button type="button" className="quick" onClick={() => onNavigate('mood')}>
          <span className="q-icon">🌈</span>
          <span>
            <strong>Mood</strong>
            <small>Quick check-in</small>
          </span>
        </button>
        <button type="button" className="quick" onClick={() => onNavigate('notes')}>
          <span className="q-icon">📝</span>
          <span>
            <strong>Notes</strong>
            <small>{notes.length} saved</small>
          </span>
        </button>
      </div>

      <section className="summary-card">
        <h2>Today</h2>
        {lastMood ? (
          <p>
            Last mood:{' '}
            <strong>
              {MOOD_META[lastMood.mood].emoji} {MOOD_META[lastMood.mood].label}
            </strong>{' '}
            <span className="muted">
              ·{' '}
              {new Date(lastMood.at).toLocaleTimeString([], {
                hour: 'numeric',
                minute: '2-digit',
              })}
            </span>
          </p>
        ) : (
          <p className="muted">No mood logged yet — tap Mood when you&apos;re ready.</p>
        )}
        {notes[0] && (
          <p className="clip">
            Latest note: <em>{notes[0].text}</em>
          </p>
        )}
      </section>

      <section className="install-tips">
        <h2>Install everywhere</h2>
        <ul>
          <li>
            <strong>iPhone / iPad:</strong> Safari → Share → Add to Home Screen
          </li>
          <li>
            <strong>Android:</strong> Chrome menu → Install app / Add to Home screen
          </li>
          <li>
            <strong>Desktop:</strong> Chrome / Edge / Firefox install icon in the address bar
          </li>
        </ul>
      </section>
    </div>
  )
}
