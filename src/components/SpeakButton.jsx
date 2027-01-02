import { useEffect, useId, useState } from 'react'
import { Volume2, VolumeX } from 'lucide-react'
import { useLanguage } from '../i18n/translations'
import { hasVoice, speak, stop, subscribeSpeaking } from '../utils/speak'

export default function SpeakButton({ text }) {
  const { lang, t } = useLanguage()
  const buttonId = useId()
  const [speaking, setSpeaking] = useState(false)
  const [noVoiceMsg, setNoVoiceMsg] = useState(false)

  useEffect(() => {
    const unsubscribe = subscribeSpeaking((activeId) => {
      setSpeaking(activeId === buttonId)
    })
    return unsubscribe
  }, [buttonId])

  useEffect(() => {
    setNoVoiceMsg(false)
  }, [lang])

  useEffect(() => {
    if (!noVoiceMsg) return
    const timer = setTimeout(() => setNoVoiceMsg(false), 3500)
    return () => clearTimeout(timer)
  }, [noVoiceMsg])

  function handleClick(e) {
    e.stopPropagation()

    if (speaking) {
      stop()
      return
    }

    if (!hasVoice(lang)) {
      setNoVoiceMsg(true)
      return
    }

    setNoVoiceMsg(false)
    speak(text, lang, buttonId)
  }

  return (
    <div className="relative inline-flex shrink-0 items-center">
      <button
        type="button"
        onClick={handleClick}
        aria-label="Read aloud"
        title={speaking ? t('stopReading') : t('readAloud')}
        className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition ${
          speaking
            ? 'border-teal-700 bg-teal-700 text-white'
            : 'border-slate-200 bg-teal-50 text-teal-700 hover:bg-teal-100'
        }`}
      >
        {speaking ? (
          <VolumeX className="h-5 w-5" strokeWidth={1.75} />
        ) : (
          <Volume2 className="h-5 w-5" strokeWidth={1.75} />
        )}
      </button>

      {noVoiceMsg && (
        <div
          role="status"
          onClick={(e) => e.stopPropagation()}
          className="absolute right-0 top-12 z-20 w-56 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-900 shadow-md"
        >
          {t('voiceNotAvailable')}
        </div>
      )}
    </div>
  )
}





/*
  FILE: Icon-only round read-aloud toggle button using Web Speech API.
  CONTAINS: SpeakButton component showing Volume2/VolumeX, stopping on second tap, and displaying voiceNotAvailable message when no voice exists.
  IMPORTS FROM: react, lucide-react, ../i18n/translations, ../utils/speak.
  USED BY: src/pages/student/Test.jsx, src/pages/student/CareerMatch.jsx, src/pages/student/Roadmap.jsx.
*/

