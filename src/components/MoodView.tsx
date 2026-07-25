import { MOOD_META, replyToMood, type Mood } from '../lib/companion'

export interface MoodEntry {
  id: string
  mood: Mood
  note: string
  at: number
}

interface Props {
  entries: MoodEntry[]
  setEntries: React.Dispatch<React.SetStateAction<MoodEntry[]>>
  onLogged?: (reply: string) => void
}

const MOODS: Mood[] = ['great', 'good', 'okay', 'low', 'rough']

export function MoodView({ entries, setEntries, onLogged }: Props) {
  function log(mood: Mood) {
    const entry: MoodEntry = {
      id: `${Date.now()}`,
      mood,
      note: '',
      at: Date.now(),
    }
    setEntries((e) => [entry, ...e].slice(0, 50))
    onLogged?.(replyToMood(mood))
  }

  return (
    <div className="mood-view">
      <header className="panel-header">
        <h2>How are you?</h2>
        <p className="muted">Quick check-in — stays on this device.</p>
      </header>

      <div className="mood-grid" role="group" aria-label="Mood options">
        {MOODS.map((m) => {
          const meta = MOOD_META[m]
          return (
            <button
              key={m}
              type="button"
              className="mood-card"
              style={{ '--mood': meta.color } as React.CSSProperties}
              onClick={() => log(m)}
            >
              <span className="mood-emoji" aria-hidden>
                {meta.emoji}
              </span>
              <span>{meta.label}</span>
            </button>
          )
        })}
      </div>

      <section className="history">
        <h3>Recent</h3>
        {entries.length === 0 ? (
          <p className="muted empty">No check-ins yet. Tap a mood above.</p>
        ) : (
          <ul className="mood-list">
            {entries.slice(0, 12).map((e) => {
              const meta = MOOD_META[e.mood]
              return (
                <li key={e.id}>
                  <span className="dot" style={{ background: meta.color }} />
                  <span className="mood-label">
                    {meta.emoji} {meta.label}
                  </span>
                  <time dateTime={new Date(e.at).toISOString()}>
                    {new Date(e.at).toLocaleString([], {
                      month: 'short',
                      day: 'numeric',
                      hour: 'numeric',
                      minute: '2-digit',
                    })}
                  </time>
                </li>
              )
            })}
          </ul>
        )}
      </section>
    </div>
  )
}
