import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './fonts.css'
import './index.css'
import './v2.css'
import App from './App.tsx'
import { applyLocaleFromUrl, ensureWebSession, isInsideTelegram } from './telegram'

applyLocaleFromUrl()

// Installable app (PWA) for the website; not used inside the Telegram Mini App.
if ('serviceWorker' in navigator && !isInsideTelegram()) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/app/sw.js', { scope: '/app/' }).catch(() => {})
  })
}

ensureWebSession().finally(() => {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <BrowserRouter basename="/app">
        <App />
      </BrowserRouter>
    </StrictMode>,
  )
})
