import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ClipboardList, Star } from 'lucide-react'
import ScoreBar from '../../components/ScoreBar'
import { useAuth } from '../../context/AuthContext'
import { useLanguage } from '../../i18n/translations'
import { getLatestTestResult } from '../../services/api'

export default function Result() {
  const { user } = useAuth()
  const { t, tInterest } = useLanguage()
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    async function load() {
      if (!user) return
      setLoading(true)
      const { data, error: err } = await getLatestTestResult(user.id)
      if (!active) return
      if (err) setError(err)
      setResult(data)
      setLoading(false)
    }
    load()
    return () => {
      active = false
    }
  }, [user])

  if (loading) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-10 text-center text-slate-600">
        {t('loadingResults')}
      </div>
    )
  }

  if (error) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-8">
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-rose-800">{error}</div>
      </div>
    )
  }

  if (!result) {
    return (
      <div className="mx-auto max-w-xl px-4 py-10 text-center">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
            <ClipboardList className="h-6 w-6" strokeWidth={1.75} />
          </div>
          <h1 className="mt-4 text-2xl font-bold text-slate-900">{t('noResultsTitle')}</h1>
          <p className="mt-2 text-base text-slate-600">{t('noResultsDesc')}</p>
          <Link
            to="/student/test"
            className="mt-5 inline-flex min-h-[48px] items-center justify-center rounded-xl bg-teal-700 px-6 py-3 text-base font-bold text-white hover:bg-teal-800"
          >
            {t('startAptitudeTestBtn')}
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6 px-4 py-6 sm:py-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
            <ClipboardList className="h-6 w-6" strokeWidth={1.75} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">{t('resultTitle')}</h1>
            <p className="text-base text-slate-600">{t('resultSubtitle')}</p>
          </div>
        </div>

        <div className="mt-6 space-y-5">
          <ScoreBar label={t('skillReasoning')} score={result.reasoning} colorClass="bg-teal-600" />
          <ScoreBar label={t('skillNumerical')} score={result.numerical} colorClass="bg-amber-500" />
          <ScoreBar label={t('skillLanguage')} score={result.language} colorClass="bg-indigo-600" />
        </div>

        <div className="mt-7 border-t border-slate-200 pt-6">
          <h2 className="text-lg font-bold text-slate-900">{t('topInterestsTitle')}</h2>
          {result.interests && result.interests.length > 0 ? (
            <div className="mt-3 flex flex-wrap gap-2">
              {result.interests.map((interest, idx) => (
                <span
                  key={interest}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-base font-semibold ${
                    idx === 0
                      ? 'bg-amber-50 text-amber-900 ring-1 ring-amber-200'
                      : 'bg-teal-50 text-teal-800'
                  }`}
                >
                  {idx === 0 && (
                    <Star className="h-4 w-4 fill-amber-500 text-amber-500" strokeWidth={1.75} />
                  )}
                  <span>{tInterest(interest)}</span>
                </span>
              ))}
            </div>
          ) : (
            <p className="mt-2 text-base text-slate-600">{t('noInterestsText')}</p>
          )}
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            to="/student/careers"
            className="inline-flex min-h-[50px] flex-1 items-center justify-center gap-2 rounded-xl bg-teal-700 px-6 py-3 text-base font-bold text-white hover:bg-teal-800"
          >
            <span>{t('seeTopCareersBtn')}</span>
            <ArrowRight className="h-5 w-5" strokeWidth={1.75} />
          </Link>
          <Link
            to="/student/test"
            className="inline-flex min-h-[50px] items-center justify-center rounded-xl border border-slate-300 px-5 py-3 text-base font-bold text-slate-700 hover:bg-slate-50"
          >
            {t('retakeTestBtn')}
          </Link>
        </div>
      </div>
    </div>
  )
}





/*
  FILE: Aptitude test results page showing skill scores and top interest areas.
  CONTAINS: Result component rendering ScoreBar items for Reasoning, Numerical, Language, top interest tags, and Career Match link.
  IMPORTS FROM: react, react-router-dom, lucide-react, ../../components/ScoreBar, ../../context/AuthContext, ../../i18n/translations, ../../services/api.
  USED BY: src/App.jsx.
*/
