import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ClipboardList, Lightbulb, Palette, Sparkles } from 'lucide-react'
import BackButton from '../../components/BackButton'
import ScoreBar from '../../components/ScoreBar'
import { useAuth } from '../../context/AuthContext'
import { CAREER_AREAS, TRACKS } from '../../data/aptitude'
import { useLanguage } from '../../i18n/translations'
import { getLatestTestResult } from '../../services/api'

const BAND_STYLES = {
  Strong: 'bg-emerald-50 text-emerald-900 ring-1 ring-emerald-200',
  Developing: 'bg-teal-50 text-teal-900 ring-1 ring-teal-200',
  'Needs practice': 'bg-amber-50 text-amber-900 ring-1 ring-amber-200',
}

export default function Result() {
  const { user } = useAuth()
  const { t, tSubject } = useLanguage()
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
      <div className="mx-auto w-full max-w-7xl px-4 py-10 text-center text-slate-600 sm:px-6 lg:px-8">
        {t('loadingResults')}
      </div>
    )
  }

  if (error) {
    return (
      <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="mb-4">
          <BackButton to="/student" />
        </div>
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-rose-800">{error}</div>
      </div>
    )
  }

  if (!result || !result.details) {
    return (
      <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="mb-4">
          <BackButton to="/student" />
        </div>
        <div className="mx-auto max-w-xl rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
            <ClipboardList className="h-6 w-6" strokeWidth={1.75} />
          </div>
          <h1 className="mt-4 text-2xl font-bold text-slate-900">{t('noResultsTitle')}</h1>
          <p className="mt-2 text-base text-slate-600">{t('noResultsDesc')}</p>
          <Link
            to="/student/test"
            className="mt-5 inline-flex min-h-[48px] items-center justify-center rounded-xl bg-teal-700 px-6 py-3 text-base font-bold text-white hover:bg-teal-800"
          >
            {t('startGuidanceBtn')}
          </Link>
        </div>
      </div>
    )
  }

  const {
    classLevel,
    stream,
    marks = {},
    marksSource = null,
    interestAreas = [],
    track,
    aptitudeBand = 'Developing',
    topicStats = {},
    creativeTraits = [],
  } = result.details

  const hasMarks = Object.keys(marks).length > 0
  const marksSourceText =
    marksSource === 'this_year'
      ? t('marksSourceThisYear')
      : marksSource === 'last_year'
      ? t('marksSourceLastYear')
      : ''

  const areaNames = interestAreas.map((id) => {
    const translated = t(`area_${id}_name`)
    if (translated !== `area_${id}_name`) return translated
    return CAREER_AREAS.find((a) => a.id === id)?.name || id
  })

  // Build 2 friendly tips from the weakest topics (supportive tone, never "fail")
  const weakestTopics = Object.entries(topicStats)
    .map(([topic, stats]) => ({
      topic,
      ratio: stats.total > 0 ? stats.correct / stats.total : 1,
    }))
    .sort((a, b) => a.ratio - b.ratio)
    .slice(0, 2)

  const bandLabel =
    aptitudeBand === 'Strong'
      ? t('bandStrong')
      : aptitudeBand === 'Needs practice'
      ? t('bandNeedsPractice')
      : t('bandDeveloping')

  const isCreativeOnly = track === TRACKS.CREATIVE && interestAreas.length === 1

  return (
    <div className="mx-auto w-full max-w-7xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
      <div>
        <BackButton to="/student" />
      </div>
      {/* 1. Profile Summary Line */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
            <ClipboardList className="h-6 w-6" strokeWidth={1.75} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">{t('resultTitle')}</h1>
            <p className="mt-0.5 text-base font-medium text-teal-800">
              {t('classOption', { cls: classLevel })}
              {stream ? ` • ${t(`stream${stream}`)}` : ''}
              {areaNames.length > 0 ? ` • ${areaNames.join(' & ')}` : ''}
            </p>
          </div>
        </div>

        {/* 2. Marks as Simple Bars (or friendly skipped-marks note) */}
        <div className="mt-6 border-t border-slate-200 pt-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-bold text-slate-900">{t('yourMarksHeading')}</h2>
            {hasMarks && marksSourceText && (
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                {marksSourceText}
              </span>
            )}
          </div>
          {hasMarks ? (
            <div className="mt-4 space-y-4">
              {Object.entries(marks).map(([subj, score]) => (
                <ScoreBar
                  key={subj}
                  label={subj === 'Language' ? t('subjLanguageOdiaHindi') : tSubject(subj)}
                  score={score}
                  colorClass="bg-teal-600"
                />
              ))}
            </div>
          ) : (
            <div className="mt-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-base text-amber-950">
              {t('marksSkippedResultNote')}
            </div>
          )}
        </div>

        {/* 3. Skill Check Band + Creative Strengths + 2 Friendly Tips */}
        <div className="mt-7 border-t border-slate-200 pt-6">
          <h2 className="text-lg font-bold text-slate-900">{t('skillSummaryHeading')}</h2>

          <div className="mt-3 flex flex-wrap items-center gap-3">
            {isCreativeOnly ? (
              <span className="inline-flex items-center gap-2 rounded-full bg-teal-50 px-4 py-1.5 text-base font-bold text-teal-900 ring-1 ring-teal-200">
                <Palette className="h-4 w-4" strokeWidth={1.75} />
                <span>{t('creativeStrengthsLabel')}</span>
              </span>
            ) : (
              <span
                className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-base font-bold ${
                  BAND_STYLES[aptitudeBand] || BAND_STYLES.Developing
                }`}
              >
                <Sparkles className="h-4 w-4" strokeWidth={1.75} />
                <span>{bandLabel}</span>
              </span>
            )}
          </div>

          {creativeTraits.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {creativeTraits.map((trait) => (
                <span
                  key={trait}
                  className="rounded-full bg-amber-50 px-3 py-1 text-sm font-semibold text-amber-900 ring-1 ring-amber-200"
                >
                  {trait}
                </span>
              ))}
            </div>
          )}

          {weakestTopics.length > 0 && (
            <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="flex items-center gap-2 text-base font-bold text-slate-900">
                <Lightbulb className="h-5 w-5 text-amber-600" strokeWidth={1.75} />
                <span>{t('friendlyTipsHeading')}</span>
              </p>
              <ul className="mt-2 list-disc space-y-1.5 pl-6 text-base text-slate-700">
                {weakestTopics.map((item) => (
                  <li key={item.topic}>
                    {isCreativeOnly
                      ? `Keep exploring ${item.topic} through small weekly sketches or projects.`
                      : `Practise 5–10 short questions on ${item.topic} each week to build confidence.`}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* 4. CTA */}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            to="/student/career"
            className="inline-flex min-h-[50px] flex-1 items-center justify-center gap-2 rounded-xl bg-teal-700 px-6 py-3 text-base font-bold text-white hover:bg-teal-800"
          >
            <span>{t('seeMyCareerMatches')}</span>
            <ArrowRight className="h-5 w-5" strokeWidth={1.75} />
          </Link>
          <Link
            to="/student/test"
            className="inline-flex min-h-[50px] items-center justify-center rounded-xl border border-slate-300 px-5 py-3 text-base font-bold text-slate-700 hover:bg-slate-50"
          >
            {t('retakeGuidanceBtn')}
          </Link>
        </div>
      </div>
    </div>
  )
}





/*
  FILE: Student guidance result page showing profile summary, marks bars, skill band, and 2 friendly tips.
  CONTAINS: Result component rendering class/stream/interests line, ScoreBar list, supportive skill band, weakest-topic tips, and career match CTA.
  IMPORTS FROM: react, react-router-dom, lucide-react, ../../components/BackButton, ../../components/ScoreBar, ../../context/AuthContext, ../../data/aptitude, ../../i18n/translations, ../../services/api.
  USED BY: src/App.jsx.
*/
