import { Link } from 'react-router-dom'
import { Check } from 'lucide-react'
import { useLanguage } from '../i18n/translations'

export default function Stepper({ currentStep = 1, hasTestResult = false }) {
  const { t } = useLanguage()

  const steps = [
    { number: 1, label: t('stepShort1'), to: '/student/test', enabled: true },
    { number: 2, label: t('stepShort2'), to: '/student/careers', enabled: hasTestResult },
    { number: 3, label: t('stepShort3'), to: '/student/roadmap', enabled: hasTestResult },
    { number: 4, label: t('stepShort4'), to: '/student/tutors', enabled: true },
  ]

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
      <div className="grid grid-cols-4 gap-2 sm:gap-4">
        {steps.map((step) => {
          const isDone = step.number < currentStep || (hasTestResult && step.number === 1)
          const isActive = step.number === currentStep

          const badgeClass = isActive
            ? 'bg-teal-700 text-white ring-4 ring-teal-100'
            : isDone
            ? 'bg-emerald-600 text-white'
            : 'bg-slate-200 text-slate-700'

          const content = (
            <div className="flex flex-col items-center text-center">
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-full text-base font-bold transition ${badgeClass}`}
              >
                {isDone && !isActive ? (
                  <Check className="h-5 w-5" strokeWidth={2} />
                ) : (
                  step.number
                )}
              </div>
              <span
                className={`mt-2 text-sm font-semibold sm:text-base ${
                  isActive ? 'text-teal-800' : 'text-slate-700'
                }`}
              >
                {step.label}
              </span>
            </div>
          )

          if (!step.enabled) {
            return (
              <div key={step.number} className="opacity-60">
                {content}
              </div>
            )
          }

          return (
            <Link
              key={step.number}
              to={step.to}
              className="rounded-xl p-1 transition hover:bg-slate-50"
            >
              {content}
            </Link>
          )
        })}
      </div>
    </div>
  )
}





/*
  FILE: 4-step student journey progress indicator (Test, Career, Roadmap, Tutor).
  CONTAINS: Stepper component with clickable step badges and completion checkmarks.
  IMPORTS FROM: react-router-dom, lucide-react, ../i18n/translations.
  USED BY: src/pages/student/Dashboard.jsx.
*/
