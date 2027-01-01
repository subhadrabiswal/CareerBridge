import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ClipboardList, GraduationCap, Lock, Send, Target, User } from 'lucide-react'
import Stepper from '../../components/Stepper'
import { useAuth } from '../../context/AuthContext'
import { COURSES } from '../../data/courses'
import { useLanguage } from '../../i18n/translations'
import { getLatestTestResult, getStudentRequests } from '../../services/api'

export default function StudentDashboard() {
  const { user, profile } = useAuth()
  const { t } = useLanguage()

  const [testResult, setTestResult] = useState(null)
  const [requests, setRequests] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true

    async function loadData() {
      if (!user) return
      setLoading(true)
      setError('')

      const [testRes, reqRes] = await Promise.all([
        getLatestTestResult(user.id),
        getStudentRequests(user.id),
      ])

      if (!active) return
      if (testRes.error || reqRes.error) {
        setError(testRes.error || reqRes.error)
      }
      setTestResult(testRes.data)
      setRequests(reqRes.data || [])
      setLoading(false)
    }

    loadData()
    return () => {
      active = false
    }
  }, [user])

  const studentName = profile?.name || user?.user_metadata?.name || 'Student'
  const studentClass =
    testResult?.details?.classLevel ||
    profile?.class_level ||
    user?.user_metadata?.class_level ||
    '10'

  const hasTestResult = Boolean(testResult && testResult.details)
  const hasRequests = requests.length > 0
  const currentStep = !hasTestResult ? 1 : hasRequests ? 4 : 2

  const firstCourseId = testResult?.top_courses?.[0]
  const topCourse =
    COURSES.find((c) => c.id === firstCourseId)?.name ||
    firstCourseId?.name ||
    t('readyToExplore')

  return (
    <div className="mx-auto w-full max-w-7xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="rounded-2xl border border-teal-900/10 bg-teal-800 p-6 text-white shadow-sm">
        <div className="inline-flex items-center gap-2 rounded-full bg-teal-900/50 px-3 py-1 text-sm font-semibold text-teal-100">
          <User className="h-4 w-4" strokeWidth={1.75} />
          <span>{t('studentRoleBadge', { cls: studentClass })}</span>
        </div>
        <h1 className="mt-3 text-2xl font-bold sm:text-3xl">
          {t('studentDashboardTitle')} — {studentName}
        </h1>
        <p className="mt-2 text-base text-teal-50">
          {hasTestResult
            ? t('studentDashboardSubDone', { course: topCourse })
            : t('studentDashboardSubNew')}
        </p>
      </div>

      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-base font-medium text-rose-800">
          {error}
        </div>
      )}

      {/* 4-step stepper */}
      <Stepper currentStep={currentStep} hasTestResult={hasTestResult} />

      <div>
        <h2 className="text-lg font-bold text-slate-900">{t('yourNextActions')}</h2>
      </div>

      {loading ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-slate-600">
          {t('loadingProgress')}
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {/* Card 1: Start Guidance */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div>
              <div className="flex items-center justify-between gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                  <ClipboardList className="h-6 w-6" strokeWidth={1.75} />
                </div>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700">
                  {t('stepBadge', { num: 1 })}
                </span>
              </div>
              <h3 className="mt-4 text-xl font-bold text-slate-900">{t('startGuidanceBtn')}</h3>
              <p className="mt-1 text-base text-slate-600">
                {t('guidanceShortSummary')} —{' '}
                {hasTestResult ? t('cardAptitudeDescDone') : t('cardAptitudeDescNew')}
              </p>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              <Link
                to="/student/test"
                className="inline-flex min-h-[46px] flex-1 items-center justify-center rounded-xl bg-teal-700 px-4 py-2.5 text-base font-bold text-white hover:bg-teal-800"
              >
                {hasTestResult ? t('retakeGuidanceBtn') : t('startGuidanceBtn')}
              </Link>
              {hasTestResult && (
                <Link
                  to="/student/result"
                  className="inline-flex min-h-[46px] items-center justify-center rounded-xl border border-slate-300 px-4 py-2.5 text-base font-bold text-slate-700 hover:bg-slate-50"
                >
                  {t('viewScoresBtn')}
                </Link>
              )}
            </div>
          </div>

          {/* Card 2: Career Match & Roadmap (locked until Step 1 has details) */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div>
              <div className="flex items-center justify-between gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                  <Target className="h-6 w-6" strokeWidth={1.75} />
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-900 ring-1 ring-amber-200">
                  {!hasTestResult && <Lock className="h-3.5 w-3.5" strokeWidth={1.75} />}
                  <span>{t('stepsBadge23')}</span>
                </span>
              </div>
              <h3 className="mt-4 text-xl font-bold text-slate-900">{t('cardCareerTitle')}</h3>
              <p className="mt-1 text-base text-slate-600">
                {hasTestResult ? t('cardCareerDescDone') : t('completeStep1First')}
              </p>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {hasTestResult ? (
                <>
                  <Link
                    to="/student/career"
                    className="inline-flex min-h-[46px] flex-1 items-center justify-center rounded-xl bg-amber-400 px-4 py-2.5 text-base font-bold text-slate-900 hover:bg-amber-300"
                  >
                    {t('viewCareerMatchesBtn')}
                  </Link>
                  <Link
                    to="/student/roadmap"
                    className="inline-flex min-h-[46px] items-center justify-center rounded-xl border border-slate-300 px-4 py-2.5 text-base font-bold text-slate-700 hover:bg-slate-50"
                  >
                    {t('roadmapBtn')}
                  </Link>
                </>
              ) : (
                <Link
                  to="/student/test"
                  className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl bg-slate-200 px-4 py-2.5 text-base font-bold text-slate-700 hover:bg-slate-300"
                >
                  <Lock className="h-4 w-4" strokeWidth={1.75} />
                  <span>{t('completeStep1First')}</span>
                </Link>
              )}
            </div>
          </div>

          {/* Card 3: Find a Tutor */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div>
              <div className="flex items-center justify-between gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                  <GraduationCap className="h-6 w-6" strokeWidth={1.75} />
                </div>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700">
                  {t('stepBadge', { num: 4 })}
                </span>
              </div>
              <h3 className="mt-4 text-xl font-bold text-slate-900">{t('cardTutorTitle')}</h3>
              <p className="mt-1 text-base text-slate-600">{t('cardTutorDesc')}</p>
            </div>
            <Link
              to="/student/tutors"
              className="mt-5 inline-flex min-h-[46px] items-center justify-center rounded-xl bg-teal-700 px-4 py-2.5 text-base font-bold text-white hover:bg-teal-800"
            >
              {t('browseTutorsBtn')}
            </Link>
          </div>

          {/* Card 4: My Requests */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div>
              <div className="flex items-center justify-between gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                  <Send className="h-6 w-6" strokeWidth={1.75} />
                </div>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700">
                  {t('cardRequestsBadge', { count: requests.length })}
                </span>
              </div>
              <h3 className="mt-4 text-xl font-bold text-slate-900">{t('cardRequestsTitle')}</h3>
              <p className="mt-1 text-base text-slate-600">{t('cardRequestsDesc')}</p>
            </div>
            <Link
              to="/student/requests"
              className="mt-5 inline-flex min-h-[46px] items-center justify-center rounded-xl border-2 border-teal-700 px-4 py-2.5 text-base font-bold text-teal-800 hover:bg-teal-50"
            >
              {t('viewMyRequestsBtn')}
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}





/*
  FILE: Student home dashboard showing progress across the 4-step career journey.
  CONTAINS: StudentDashboard component with Stepper, Start Guidance card, locked Steps 2 & 3 until Step 1 completes, and Tutor/Request links.
  IMPORTS FROM: react, react-router-dom, lucide-react, ../../components/Stepper, ../../context/AuthContext, ../../data/courses, ../../i18n/translations, ../../services/api.
  USED BY: src/App.jsx.
*/
