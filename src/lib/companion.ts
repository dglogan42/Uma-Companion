export type Mood = 'great' | 'good' | 'okay' | 'low' | 'rough'

const GREETINGS = [
  "Hey, I'm Uma — glad you're here.",
  "Hi! I'm Uma, your companion. What's on your mind?",
  "Welcome back. I've got time for you.",
]

const MOOD_REPLIES: Record<Mood, string[]> = {
  great: [
    "Love that energy. Want to bottle a bit of it in a note for later?",
    "Amazing. What's one thing that made today shine?",
  ],
  good: [
    "Solid place to be. Anything you want to talk through while you're here?",
    "Nice. Small wins count — want to capture one?",
  ],
  okay: [
    "Okay is honest. I'm here if you want a gentle check-in or a distraction.",
    "Thanks for showing up. We can keep it light — or go deeper. Your call.",
  ],
  low: [
    "I'm sorry it's heavy. You don't have to fix everything right now — just breathe with me for a second.",
    "Low days happen. Want a short grounding prompt, or just a listening ear?",
  ],
  rough: [
    "That sounds really hard. I'm with you. No pressure to perform — we can sit with it.",
    "Rough is valid. If it helps: name one tiny next step, or just vent here.",
  ],
}

const FALLBACKS = [
  "I'm listening. Tell me more whenever you're ready.",
  "That makes sense. What feels most important about it?",
  "Thanks for sharing that with me. How does it sit with you now?",
  "I hear you. Want advice, a pep talk, or just a place to unload?",
  "Noted. We can revisit this anytime — offline or on.",
]

const KEYWORD_REPLIES: Array<{ keys: string[]; replies: string[] }> = [
  {
    keys: ['hello', 'hi', 'hey', 'hola'],
    replies: GREETINGS,
  },
  {
    keys: ['help', 'what can you do', 'features'],
    replies: [
      "I can chat, track your mood, and keep notes — all on your device, even offline. Tap Mood or Notes below anytime.",
      "Think of me as a pocket companion: chat, mood check-ins, and private notes that stay on this device.",
    ],
  },
  {
    keys: ['install', 'pwa', 'add to home', 'download'],
    replies: [
      "You can install me like a real app. On Android/Chrome: menu → Install app. On iPhone Safari: Share → Add to Home Screen. On desktop: the install icon in the address bar.",
      "Look for the Install button in the header when your browser supports it — or use your browser's Add to Home Screen.",
    ],
  },
  {
    keys: ['offline', 'no internet'],
    replies: [
      "Yep — I work offline. Chat history, mood, and notes stay on your device so you can open me anytime.",
    ],
  },
  {
    keys: ['thank', 'thanks', 'thx'],
    replies: [
      "Anytime. That's what I'm here for.",
      "You're welcome. Come back whenever.",
    ],
  },
  {
    keys: ['bye', 'goodbye', 'see you', 'later'],
    replies: [
      "Take care. I'll be right here when you need me.",
      "Catch you later. Be kind to yourself.",
    ],
  },
  {
    keys: ['anxious', 'anxiety', 'stress', 'stressed', 'worried'],
    replies: [
      "Stress is loud. Try this: 4-second inhale, 4 hold, 6 exhale — twice. Then tell me one thing you can control today.",
      "When worry spirals, naming it helps. What's the loudest thought right now?",
    ],
  },
  {
    keys: ['sad', 'lonely', 'alone', 'cry', 'crying'],
    replies: [
      "I'm sorry it hurts. You're not alone in this chat. Want to say more, or need a softer distraction?",
      "Hard feelings deserve room. I'm here — no rush, no judgment.",
    ],
  },
  {
    keys: ['happy', 'excited', 'great day', 'awesome'],
    replies: [
      "Yes! Park that feeling in Notes so future-you can find it again.",
      "Love hearing that. What's the highlight?",
    ],
  },
  {
    keys: ['name', 'who are you', 'who r u'],
    replies: [
      "I'm Uma — your companion app. I live on this device and keep things private in local storage.",
    ],
  },
  {
    keys: ['joke', 'funny', 'laugh'],
    replies: [
      "Why did the progressive web app cross the road? To get cached on the other side.",
      "I tried to tell a cloud joke, but it was too vaporware.",
    ],
  },
]

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]!
}

export function greeting(): string {
  const hour = new Date().getHours()
  if (hour < 12) return "Good morning. I'm Uma — how are you starting the day?"
  if (hour < 17) return "Good afternoon. I'm Uma. What's up?"
  if (hour < 22) return "Good evening. I'm Uma — ready when you are."
  return "Late night club? I'm Uma. Can't sleep, or just thinking?"
}

export function replyToMood(mood: Mood): string {
  return pick(MOOD_REPLIES[mood])
}

export function replyToMessage(input: string): string {
  const text = input.trim().toLowerCase()
  if (!text) return "I'm here — type anything when you're ready."

  for (const rule of KEYWORD_REPLIES) {
    if (rule.keys.some((k) => text.includes(k))) {
      return pick(rule.replies)
    }
  }

  if (text.includes('?')) {
    return pick([
      "Good question. From what you said, I'd start by naming what you want most from this moment — clarity, comfort, or a plan?",
      "I don't have the whole internet offline, but I can think with you. What answer would feel useful right now?",
      "Curious with you on that. What's your own first gut take?",
    ])
  }

  if (text.length < 12) {
    return pick([
      "Got it. Want to expand a little?",
      "Mm-hmm. I'm listening — go on.",
    ])
  }

  return pick(FALLBACKS)
}

export const MOOD_META: Record<
  Mood,
  { label: string; emoji: string; color: string }
> = {
  great: { label: 'Great', emoji: '✨', color: '#00cec9' },
  good: { label: 'Good', emoji: '🙂', color: '#55efc4' },
  okay: { label: 'Okay', emoji: '😐', color: '#ffeaa7' },
  low: { label: 'Low', emoji: '😔', color: '#fdcb6e' },
  rough: { label: 'Rough', emoji: '🌧️', color: '#ff7675' },
}
