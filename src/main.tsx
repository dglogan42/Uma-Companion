import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { registerSW } from 'virtual:pwa-register'
import './index.css'
import App from './App.tsx'

registerSW({
  immediate: true,
  onRegisteredSW(swUrl, registration) {
    if (import.meta.env.DEV) {
      console.info('[Uma PWA] service worker registered', swUrl, registration)
    }
  },
  onOfflineReady() {
    if (import.meta.env.DEV) {
      console.info('[Uma PWA] ready to work offline')
    }
  },
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
