import { useLanguage } from '../i18n/translations'

export default function Footer() {
  const { t } = useLanguage()
  return (
    <footer className="mt-auto border-t border-slate-200 bg-white py-6 text-center text-sm text-slate-600">
      <div className="mx-auto max-w-5xl px-4">
        <p className="font-medium text-slate-700">{t('footerText')}</p>
      </div>
    </footer>
  )
}





/*
  FILE: Page footer component displayed at the bottom of every screen.
  CONTAINS: Footer component showing the translated Career Bridge team and hackathon credit.
  IMPORTS FROM: ../i18n/translations.
  USED BY: src/App.jsx.
*/
