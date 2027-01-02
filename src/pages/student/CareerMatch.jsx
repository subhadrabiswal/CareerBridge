import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AlertCircle, ArrowRight, Compass, Languages, Sparkles, Target } from 'lucide-react'
import BackButton from '../../components/BackButton'
import CourseIcon from '../../components/CourseIcon'
import SpeakButton from '../../components/SpeakButton'
import { useAuth } from '../../context/AuthContext'
import { useLanguage } from '../../i18n/translations'
import { getLatestTestResult } from '../../services/api'
import { recommendCourses } from '../../utils/recommender'

function readinessBadgeClass(readiness) {
  if (readiness === 'Strong match') return 'bg-emerald-50 text-emerald-900 ring-1 ring-emerald-200'
  if (readiness === 'Good match, needs regular effort') {
    return 'bg-teal-50 text-teal-900 ring-1 ring-teal-200'
  }
  return 'bg-amber-50 text-amber-900 ring-1 ring-amber-200'
}

function getCourseAbout(course, lang) {
  if (!course) return ''
  if (lang === 'hi') return course.about_hi || course.about
  if (lang === 'or') return course.about_or || course.about
  return course.about
}

export default function CareerMatch() {
  const { user } = useAuth()
  const { lang, t } = useLanguage()

  const [yourMatches, setYourMatches] = useState([])
  const [alsoConsider, setAlsoConsider] = useState([])
  const [hasResult, setHasResult] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    async function load() {
      if (!user) return
      setLoading(true)
      const { data, error: err } = await getLatestTestResult(user.id)
      if (!active) return
      if (err) {
        setError(err)
        setLoading(false)
        return
      }
      if (data && data.details) {
        setHasResult(true)
        const computed = recommendCourses(data)
        setYourMatches(computed.yourMatches || [])
        setAlsoConsider(computed.alsoConsider || [])
      }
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
        {t('matchingCoursesLoading')}
      </div>
    )
  }

  if (error) {
    return (
      <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="mb-4">
          <BackButton />
        </div>
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-rose-800">{error}</div>
      </div>
    )
  }

  if (!hasResult) {
    return (
      <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="mb-4">
          <BackButton to="/student" />
        </div>
        <div className="mx-auto max-w-xl rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
            <Target className="h-6 w-6" strokeWidth={1.75} />
          </div>
          <h1 className="mt-4 text-2xl font-bold text-slate-900">{t('completeTestFirstTitle')}</h1>
          <p className="mt-2 text-base text-slate-600">{t('completeTestFirstDesc')}</p>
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

  return (
    <div className="mx-auto w-full max-w-7xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
      <div>
        <BackButton />
      </div>
      <div className="flex items-center gap-2.5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-2.5 text-sm font-medium text-amber-900">
        <Languages className="h-4 w-4 shrink-0" strokeWidth={1.75} />
        <span>{t('bhashiniNote')}</span>
      </div>

      <div className="flex items-center gap-3 border-b border-slate-200 pb-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
          <Target className="h-6 w-6" strokeWidth={1.75} />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            {t('careerMatchTitle')}
          </h1>
          <p className="mt-0.5 text-base text-slate-600">{t('careerMatchSubtitle')}</p>
        </div>
      </div>

      {/* Primary matches from chosen interest areas */}
      <div className="space-y-4">
        {yourMatches.map((course, index) => {
          const readinessText =
            course.readiness === 'Strong match'
              ? t('readinessStrong')
              : course.readiness === 'Good match, needs regular effort'
              ? t('readinessGood')
              : t('readinessPossible')
          const localizedAbout = getCourseAbout(course, lang)

          return (
            <div
              key={course.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-start gap-3.5">
                  <CourseIcon name={course.area} />
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-block rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-teal-800">
                        {t('matchRankLabel', { rank: index + 1 })} • {course.level}
                      </span>
                      <span
                        className={`inline-block rounded-full px-3 py-1 text-xs font-bold ${readinessBadgeClass(
                          course.readiness
                        )}`}
                      >
                        {readinessText}
                      </span>
                    </div>
                    <h2 className="mt-2 text-xl font-bold text-slate-900">{course.name}</h2>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <SpeakButton text={`${course.name}. ${readinessText}. ${course.whyText}`} />
                  <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-2 text-center">
                    <p className="text-xs font-bold uppercase text-amber-900">{t('fitLabel')}</p>
                    <p className="text-xl font-extrabold text-amber-950">{course.fit}%</p>
                  </div>
                </div>
              </div>

              <p className="mt-3 text-base text-slate-700">{localizedAbout}</p>

              <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-base text-slate-800">
                <span className="font-bold text-teal-800">{t('whyThisSuggestion')} </span>
                {course.whyText}
              </div>

              {course.buildUp?.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {course.buildUp.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-amber-200 bg-amber-50 px-3 py-1 text-sm font-semibold text-amber-900"
                    >
                      <AlertCircle className="h-4 w-4 shrink-0" strokeWidth={1.75} />
                      <span>{item}</span>
                    </span>
                  ))}
                </div>
              )}

              {course.alternative && (
                <div className="mt-3 rounded-xl border border-teal-200 bg-teal-50/60 p-3.5 text-sm text-teal-950">
                  <p className="inline-flex items-center gap-1.5 font-bold text-teal-900">
                    <Sparkles className="h-4 w-4" strokeWidth={1.75} />
                    <span>{t('stepByStepSameField')}</span>
                  </p>
                  <p className="mt-1 font-semibold">
                    {course.alternative.name} ({course.alternative.level}) —{' '}
                    <span className="font-normal text-slate-700">
                      {getCourseAbout(course.alternative, lang)}
                    </span>
                  </p>
                </div>
              )}

              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  to={`/student/roadmap?course=${course.id}`}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-teal-700 px-5 py-2.5 text-base font-bold text-white hover:bg-teal-800"
                >
                  <span>{t('viewRoadmapBtn')}</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                </Link>
                <Link
                  to="/student/tutors"
                  className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-slate-300 px-5 py-2.5 text-base font-bold text-slate-700 hover:bg-slate-50"
                >
                  {t('findNearbyTutorBtn')}
                </Link>
              </div>
            </div>
          )
        })}
      </div>

      {/* Also worth exploring from OTHER areas based on marks */}
      {alsoConsider.length > 0 && (
        <section className="space-y-4 border-t border-slate-200 pt-6">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
              <Compass className="h-6 w-6" strokeWidth={1.75} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900">{t('alsoWorthExploring')}</h2>
              <p className="text-sm font-medium text-teal-800">{t('basedOnYourMarks')}</p>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {alsoConsider.map((course) => {
              const localizedAbout = getCourseAbout(course, lang)
              return (
                <div
                  key={course.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <CourseIcon name={course.area} />
                        <div>
                          <span className="inline-block rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-bold text-amber-900 ring-1 ring-amber-200">
                            {t('basedOnYourMarks')} • {course.marksScore}%
                          </span>
                          <h3 className="mt-1.5 text-lg font-bold text-slate-900">{course.name}</h3>
                        </div>
                      </div>
                      <SpeakButton
                        text={`${course.name}. ${t('basedOnYourMarks')}. ${localizedAbout}`}
                      />
                    </div>
                    <p className="mt-3 text-sm text-slate-700">{localizedAbout}</p>
                  </div>

                  <div className="mt-4 pt-3">
                    <Link
                      to={`/student/roadmap?course=${course.id}`}
                      className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl border-2 border-teal-700 px-4 py-2 text-base font-bold text-teal-800 hover:bg-teal-50"
                    >
                      <span>{t('viewRoadmapBtn')}</span>
                      <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                    </Link>
                  </div>
                </div>
              )
            })}
          </div>
        </section>
      )}
    </div>
  )
}





/*
  FILE: Career match page showing top 3 courses for chosen areas plus up to 2 mark-based alternatives.
  CONTAINS: CareerMatch component rendering fit %, readiness chip, whyText, build-up badges, step-by-step alternative, and Also worth exploring section.
  IMPORTS FROM: react, react-router-dom, lucide-react, ../../components/BackButton, ../../components/CourseIcon, ../../components/SpeakButton, ../../context/AuthContext, ../../i18n/translations, ../../services/api, ../../utils/recommender.
  USED BY: src/App.jsx.
*/
