import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ClipboardList, Languages } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { QUESTIONS } from '../../data/questions'
import { useLanguage } from '../../i18n/translations'
import { saveTestResult } from '../../services/api'
import { recommendCourses } from '../../utils/recommender'

export default function AptitudeTest() {
  const { user } = useAuth()
  const { lang, t } = useLanguage()
  const navigate = useNavigate()

  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  const currentQuestion = QUESTIONS[currentIndex]
  const total = QUESTIONS.length
  const progressPercent = Math.round(((currentIndex + 1) / total) * 100)
  const selectedAnswer = answers[currentQuestion.id]

  function handleSelect(optionIndex) {
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: optionIndex }))
    setError('')
  }

  function handleBack() {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1)
      setError('')
    }
  }

  async function handleNext() {
    if (selectedAnswer === undefined) {
      setError(t('pickOptionError'))
      return
    }

    if (currentIndex < total - 1) {
      setCurrentIndex((prev) => prev + 1)
      return
    }

    let reasoningCorrect = 0
    let numericalCorrect = 0
    let languageCorrect = 0
    const interestCounts = {}

    QUESTIONS.forEach((q) => {
      const chosen = answers[q.id]
      if (q.category === 'reasoning' && chosen === q.correctIndex) reasoningCorrect += 1
      if (q.category === 'numerical' && chosen === q.correctIndex) numericalCorrect += 1
      if (q.category === 'language' && chosen === q.correctIndex) languageCorrect += 1
      if (q.category === 'interest' && chosen !== undefined) {
        const interestArea = q.options[chosen]?.interest
        if (interestArea) {
          interestCounts[interestArea] = (interestCounts[interestArea] || 0) + 1
        }
      }
    })

    const reasoning = Math.round((reasoningCorrect / 5) * 100)
    const numerical = Math.round((numericalCorrect / 5) * 100)
    const language = Math.round((languageCorrect / 5) * 100)

    const rankedInterests = Object.entries(interestCounts)
      .sort((a, b) => b[1] - a[1])
      .map(([name]) => name)

    const topCourses = recommendCourses({
      reasoning,
      numerical,
      language,
      interests: rankedInterests,
    }).map((c) => ({
      id: c.id,
      name: c.name,
      matchPercent: c.matchPercent,
      reason: c.reason,
    }))

    setSubmitting(true)
    const { error: saveError } = await saveTestResult({
      studentId: user.id,
      reasoning,
      numerical,
      language,
      interests: rankedInterests,
      topCourses,
    })
    setSubmitting(false)

    if (saveError) {
      setError(saveError)
      return
    }

    navigate('/student/result')
  }

  const categoryLabel = {
    reasoning: t('catReasoning'),
    numerical: t('catNumerical'),
    language: t('catLanguage'),
    interest: t('catInterest'),
  }[currentQuestion.category]

  const questionText = currentQuestion.question?.[lang] || currentQuestion.question?.en || currentQuestion.question

  return (
    <div className="mx-auto max-w-2xl px-4 py-6 sm:py-8">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-2.5 text-sm font-medium text-amber-900">
        <span className="inline-flex items-center gap-2">
          <Languages className="h-4 w-4 shrink-0" strokeWidth={1.75} />
          <span>{t('bhashiniNote')}</span>
        </span>
        {!currentQuestion.question?.[lang] && lang !== 'en' && (
          <span className="text-xs font-semibold text-amber-800">{t('questionsInEnglishNote')}</span>
        )}
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
        {/* Progress bar */}
        <div className="flex items-center justify-between text-sm font-bold text-slate-600">
          <span className="inline-flex items-center gap-1.5">
            <ClipboardList className="h-4 w-4 text-teal-700" strokeWidth={1.75} />
            <span>{t('questionOf', { current: currentIndex + 1, total })}</span>
          </span>
          <span className="text-teal-800">{progressPercent}%</span>
        </div>
        <div className="mt-2 h-3 w-full overflow-hidden rounded-full bg-slate-200">
          <div
            className="h-full rounded-full bg-teal-700 transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        <p className="mt-5 inline-block rounded-full bg-teal-50 px-3 py-1 text-sm font-bold text-teal-800">
          {categoryLabel}
        </p>

        <h1 className="mt-3 text-xl font-bold leading-snug text-slate-900 sm:text-2xl">
          {questionText}
        </h1>

        <div className="mt-6 space-y-3">
          {currentQuestion.options.map((opt, idx) => {
            const label =
              typeof opt === 'string'
                ? opt
                : opt.label?.[lang] || opt.label?.en || opt.label
            const isSelected = selectedAnswer === idx
            return (
              <button
                key={idx}
                type="button"
                onClick={() => handleSelect(idx)}
                className={`flex min-h-[54px] w-full items-center gap-3 rounded-xl border-2 px-4 py-3 text-left text-base font-medium transition ${
                  isSelected
                    ? 'border-teal-700 bg-teal-50 text-teal-950'
                    : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50'
                }`}
              >
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-sm font-bold ${
                    isSelected
                      ? 'border-teal-700 bg-teal-700 text-white'
                      : 'border-slate-300 text-slate-600'
                  }`}
                >
                  {String.fromCharCode(65 + idx)}
                </span>
                <span>{label}</span>
              </button>
            )
          })}
        </div>

        {error && (
          <div className="mt-4 rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm font-semibold text-rose-800">
            {error}
          </div>
        )}

        <div className="mt-7 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={handleBack}
            disabled={currentIndex === 0 || submitting}
            className="inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-xl border border-slate-300 px-5 py-2.5 text-base font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
            <span>{t('backBtn')}</span>
          </button>

          <button
            type="button"
            onClick={handleNext}
            disabled={submitting}
            className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl bg-teal-700 px-6 py-2.5 text-base font-bold text-white hover:bg-teal-800 disabled:opacity-60 sm:flex-initial"
          >
            <span>
              {submitting
                ? t('savingResults')
                : currentIndex === total - 1
                ? t('finishSeeResults')
                : t('nextBtn')}
            </span>
            {!submitting && <ArrowRight className="h-4 w-4" strokeWidth={1.75} />}
          </button>
        </div>
      </div>
    </div>
  )
}





/*
  FILE: 20-question Aptitude and Interest test screen for students.
  CONTAINS: AptitudeTest component with one-question-per-screen UI, progress bar, Back/Next buttons, scoring logic, and saveTestResult call.
  IMPORTS FROM: react, react-router-dom, lucide-react, ../../context/AuthContext, ../../data/questions, ../../i18n/translations, ../../services/api, ../../utils/recommender.
  USED BY: src/App.jsx.
*/
