const LANG_MAP = {
  en: 'en-IN',
  hi: 'hi-IN',
  or: 'or-IN',
}

let cachedVoices = []
let activeId = null
const listeners = new Set()

function notifyListeners() {
  listeners.forEach((fn) => fn(activeId))
}

function loadVoices() {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return []
  const list = window.speechSynthesis.getVoices()
  if (list && list.length > 0) {
    cachedVoices = list
  }
  return cachedVoices
}

// Chrome loads speechSynthesis voices asynchronously
if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  loadVoices()
  window.speechSynthesis.onvoiceschanged = () => {
    loadVoices()
  }
}

function findVoiceForLang(lang) {
  const voices = loadVoices()
  const mapped = (LANG_MAP[lang] || 'en-IN').toLowerCase()
  const shortCode = (lang || 'en').toLowerCase()

  return (
    voices.find((v) => v.lang && v.lang.toLowerCase().startsWith(mapped)) ||
    voices.find((v) => v.lang && v.lang.toLowerCase().startsWith(shortCode)) ||
    null
  )
}

export function hasVoice(lang) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return false
  return Boolean(findVoiceForLang(lang))
}

export function subscribeSpeaking(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function stop() {
  activeId = null
  notifyListeners()
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel()
  }
}

export function speak(text, lang = 'en', id = null) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return false
  if (!text || !String(text).trim()) return false

  window.speechSynthesis.cancel()

  const utterance = new SpeechSynthesisUtterance(String(text))
  const mappedLang = LANG_MAP[lang] || 'en-IN'
  const voice = findVoiceForLang(lang)

  utterance.lang = mappedLang
  utterance.rate = 0.9
  if (voice) utterance.voice = voice

  activeId = id || text
  notifyListeners()

  utterance.onend = () => {
    if (activeId === (id || text)) {
      activeId = null
      notifyListeners()
    }
  }

  utterance.onerror = () => {
    if (activeId === (id || text)) {
      activeId = null
      notifyListeners()
    }
  }

  window.speechSynthesis.speak(utterance)
  return true
}





/*
  FILE: Browser text-to-speech utility wrapping window.speechSynthesis for English, Hindi, and Odia.
  CONTAINS: LANG_MAP, voice loader with onvoiceschanged, hasVoice, speak (rate 0.9), stop, and subscribeSpeaking listener helper.
  IMPORTS FROM: None.
  USED BY: src/components/SpeakButton.jsx, src/App.jsx.
*/

