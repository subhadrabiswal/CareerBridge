import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ClipboardList,
  GraduationCap,
  LogIn,
  Map,
  Target,
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useLanguage } from '../i18n/translations'

export default function Landing() {
  const { user, profile } = useAuth()
  const { t } = useLanguage()

  const role = profile?.role || user?.user_metadata?.role
  const dashboardPath =
    role === 'admin' ? '/admin' : role === 'tutor' ? '/tutor' : '/student'

  const journeySteps = [
    { Icon: ClipboardList, title: t('step1Title'), desc: t('step1Desc') },
    { Icon: Target, title: t('step2Title'), desc: t('step2Desc') },
    { Icon: Map, title: t('step3Title'), desc: t('step3Desc') },
    { Icon: GraduationCap, title: t('step4Title'), desc: t('step4Desc') },
  ]

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 sm:py-10 lg:px-8">
      {/* Hero section */}
      <section className="rounded-2xl border border-teal-900/10 bg-teal-800 px-6 py-10 text-white shadow-sm sm:px-10 sm:py-14">
        <span className="inline-block rounded-full bg-amber-400 px-3.5 py-1 text-sm font-bold text-slate-900">
          {t('heroBadge')}
        </span>

        <h1 className="mt-4 max-w-3xl text-3xl font-extrabold leading-tight sm:text-4xl">
          {t('heroTitle')}
        </h1>

        <p className="mt-4 max-w-2xl text-lg text-teal-50">{t('heroSubtitle')}</p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          {user ? (
            <Link
              to={dashboardPath}
              className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl bg-amber-400 px-6 py-3 text-base font-bold text-slate-900 shadow-sm hover:bg-amber-300"
            >
              <span>{t('goToDashboard')}</span>
              <ArrowRight className="h-5 w-5" strokeWidth={1.75} />
            </Link>
          ) : (
            <>
              <Link
                to="/register"
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl bg-amber-400 px-6 py-3 text-base font-bold text-slate-900 shadow-sm hover:bg-amber-300"
              >
                <span>{t('ctaStart')}</span>
                <ArrowRight className="h-5 w-5" strokeWidth={1.75} />
              </Link>
              <Link
                to="/login"
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl border-2 border-white/80 bg-transparent px-6 py-3 text-base font-bold text-white hover:bg-white/10"
              >
                <LogIn className="h-5 w-5" strokeWidth={1.75} />
                <span>{t('ctaLogin')}</span>
              </Link>
            </>
          )}
        </div>
      </section>

      {/* 4-step journey */}
      <section className="mt-12">
        <div className="border-b border-slate-200 pb-3">
          <h2 className="text-2xl font-bold text-slate-900">{t('journeyHeading')}</h2>
          <p className="mt-1 text-base text-slate-600">{t('journeySubheading')}</p>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {journeySteps.map(({ Icon, title, desc }) => (
            <div
              key={title}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                <Icon className="h-6 w-6" strokeWidth={1.75} />
              </div>
              <h3 className="mt-4 text-lg font-bold text-slate-900">{title}</h3>
              <p className="mt-2 text-base text-slate-600">{desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}





/*
  FILE: Public home landing page introducing Career Bridge and the 4-step student journey.
  CONTAINS: Landing component with hero section, Register/Login buttons, and 4 journey step cards.
  IMPORTS FROM: react-router-dom, lucide-react, ../context/AuthContext, ../i18n/translations.
  USED BY: src/App.jsx.
*/
