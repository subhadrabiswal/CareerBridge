import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Languages, Target } from 'lucide-react'
import CourseIcon from '../../components/CourseIcon'
import { useAuth } from '../../context/AuthContext'
import { useLanguage } from '../../i18n/translations'
import { getLatestTestResult } from '../../services/api'
import { recommendCourses } from '../../utils/recommender'

export default function CareerMatch() {
  const { user } = useAuth()
  const { t, tInterest } = useLanguage()

  const [matches, setMatches] = useState([])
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
      if (data) {
        setHasResult(true)
        const computed = recommendCourses({
          reasoning: data.reasoning,
          numerical: data.numerical,
          language: data.language,
          interests: data.interests || [],
        })
        setMatches(computed)
      }
      setLoading(false)
    }
    load()
    return () => {
      active = false
    }
  }, [user])

  function buildLocalizedReason(course) {
    const p = course.reasonParts
    if (!p) return course.reason

    const bestSkill = t(p.bestSkillKey)
    const extraSkill = p.secondSkillKey
      ? t('whyExtraSkill', { skill: t(p.secondSkillKey), score: p.secondScore })
      : ''
    const interests = p.interestsToDisplay.map((i) => tInterest(i)).join(' / ')

    return t(p.hasMatchedInterest ? 'whyTemplateWithInterest' : 'whyTemplateDefault', {
      bestSkill,
      bestScore: p.bestScore,
      extraSkill,
      interests,
    })
  }

  if (loading) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-10 text-center text-slate-600">
        {t('matchingCoursesLoading')}
      </div>
    )
  }

  if (error) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-8">
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-rose-800">{error}</div>
      </div>
    )
  }

  if (!hasResult) {
    return (
      <div className="mx-auto max-w-xl px-4 py-10 text-center">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
            <Target className="h-6 w-6" strokeWidth={1.75} />
          </div>
          <h1 className="mt-4 text-2xl font-bold text-slate-900">{t('completeTestFirstTitle')}</h1>
          <p className="mt-2 text-base text-slate-600">{t('completeTestFirstDesc')}</p>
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
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-6 sm:py-8">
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

      <div className="space-y-4">
        {matches.map((course, index) => (
          <div
            key={course.id}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-start gap-3.5">
                <CourseIcon name={course.icon} />
                <div>
                  <span className="inline-block rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-teal-800">
                    {t('matchRankLabel', { rank: index + 1 })} • {course.stream} • {course.duration}
                  </span>
                  <h2 className="mt-2 text-xl font-bold text-slate-900">{course.name}</h2>
                </div>
              </div>

              <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-2 text-center">
                <p className="text-xs font-bold uppercase text-amber-900">{t('matchLabel')}</p>
                <p className="text-xl font-extrabold text-amber-950">{course.matchPercent}%</p>
              </div>
            </div>

            <p className="mt-3 text-base text-slate-700">{course.summary}</p>

            <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-base text-slate-800">
              <span className="font-bold text-teal-800">{t('whyThisSuggestion')} </span>
              {buildLocalizedReason(course)}
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                to={`/student/roadmap?course=${course.id}`}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-teal-700 px-5 py-2.5 text-base font-bold text-white hover:bg-teal-800"
              >
                <span>{t('openExamRoadmapBtn')}</span>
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
        ))}
      </div>
    </div>
  )
}





/*
  FILE: Career match page displaying the student's top 3 rule-based course suggestions.
  CONTAINS: CareerMatch component with buildLocalizedReason helper, CourseIcon cards, match %, Why this suggestion box, and roadmap/tutor links.
  IMPORTS FROM: react, react-router-dom, lucide-react, ../../components/CourseIcon, ../../context/AuthContext, ../../i18n/translations, ../../services/api, ../../utils/recommender.
  USED BY: src/App.jsx.
*/
