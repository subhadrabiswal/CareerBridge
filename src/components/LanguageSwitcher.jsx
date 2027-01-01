import { Languages } from 'lucide-react'
import { useLanguage } from '../i18n/translations'

const LANGUAGES = [
  { code: 'en', label: 'EN' },
  { code: 'hi', label: 'हिं' },
  { code: 'or', label: 'ଓଡ଼ି' },
]

export default function LanguageSwitcher() {
  const { lang, setLang } = useLanguage()

  return (
    <div className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-100 p-1">
      <Languages className="ml-1.5 h-4 w-4 shrink-0 text-teal-700" strokeWidth={1.75} />
      <div className="inline-flex gap-0.5" role="group" aria-label="Language switcher">
        {LANGUAGES.map((item) => {
          const active = lang === item.code
          return (
            <button
              key={item.code}
              type="button"
              onClick={() => setLang(item.code)}
              className={`min-h-[34px] rounded-md px-2.5 text-sm font-semibold transition ${
                active
                  ? 'bg-teal-700 text-white shadow-sm'
                  : 'text-slate-700 hover:bg-white'
              }`}
            >
              {item.label}
            </button>
          )
        })}
      </div>
    </div>
  )
}





/*
  FILE: Language toggle button group for switching between English, Hindi, and Odia.
  CONTAINS: LANGUAGES array and LanguageSwitcher component.
  IMPORTS FROM: lucide-react, ../i18n/translations.
  USED BY: src/components/Navbar.jsx.
*/
