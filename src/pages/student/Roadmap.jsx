import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ArrowRight, Languages, Map } from 'lucide-react'
import CourseIcon from '../../components/CourseIcon'
import { useAuth } from '../../context/AuthContext'
import { COURSES } from '../../data/courses'
import { useLanguage } from '../../i18n/translations'
import { getLatestTestResult } from '../../services/api'

export default function Roadmap() {
  const { user } = useAuth()
  const { t, tSubject } = useLanguage()
  const [searchParams, setSearchParams] = useSearchParams()

  const queryCourseId = searchParams.get('course')
  const [selectedCourseId, setSelectedCourseId] = useState(queryCourseId || COURSES[0].id)
  const [checkedItems, setCheckedItems] = useState({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    async function initDefaultCourse() {
      if (queryCourseId) {
        setSelectedCourseId(queryCourseId)
        setLoading(false)
        return
      }
      if (user) {
        const { data } = await getLatestTestResult(user.id)
        if (active && data?.top_courses?.[0]?.id) {
          setSelectedCourseId(data.top_courses[0].id)
        }
      }
      if (active) setLoading(false)
    }
    initDefaultCourse()
    return () => {
      active = false
    }
  }, [queryCourseId, user])

  const course = COURSES.find((c) => c.id === selectedCourseId) || COURSES[0]

  function handleCourseChange(e) {
    const nextId = e.target.value
    setSelectedCourseId(nextId)
    setSearchParams({ course: nextId })
  }

  function toggleChecklist(key) {
    setCheckedItems((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  const allSubjects = Array.from(new Set(course.exams.flatMap((exam) => exam.subjects)))

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-6 sm:py-8">
      <div className="flex items-center gap-2.5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-2.5 text-sm font-medium text-amber-900">
        <Languages className="h-4 w-4 shrink-0" strokeWidth={1.75} />
        <span>{t('bhashiniNote')}</span>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-5">
          <div className="flex items-start gap-3.5">
            <CourseIcon name={course.icon} />
            <div>
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-3 py-1 text-xs font-bold uppercase tracking-wide text-amber-900 ring-1 ring-amber-200">
                <Map className="h-3.5 w-3.5" strokeWidth={1.75} />
                <span>{t('indicativeBadge')}</span>
              </span>
              <h1 className="mt-2 text-2xl font-bold text-slate-900">{t('roadmapTitle')}</h1>
            </div>
          </div>

          <div className="w-full sm:w-72">
            <label className="mb-1 block text-sm font-semibold text-slate-700" htmlFor="course-pick">
              {t('selectCourseLabel')}
            </label>
            <select
              id="course-pick"
              value={course.id}
              onChange={handleCourseChange}
              className="min-h-[46px] w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-base font-medium"
            >
              {COURSES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <p className="mt-4 text-base text-slate-600">
          {t('roadmapIntroPrefix')}{' '}
          <strong className="text-slate-900">{t('roadmapIndicativeWord')}</strong>{' '}
          {t('roadmapIntroMid')} <strong>{course.name}</strong>.
        </p>

        {loading ? (
          <p className="mt-6 text-slate-600">{t('loadingRoadmap')}</p>
        ) : (
          <div className="mt-6 space-y-6">
            {/* Suggested Step-by-Step Checklist */}
            <div>
              <h2 className="text-lg font-bold text-slate-900">{t('roadmapStep1Heading')}</h2>
              <div className="mt-3 space-y-3">
                {course.exams.map((exam, idx) => {
                  const key = `exam-${course.id}-${exam.name}`
                  const checked = Boolean(checkedItems[key])
                  return (
                    <label
                      key={exam.name}
                      className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition ${
                        checked
                          ? 'border-emerald-300 bg-emerald-50'
                          : 'border-slate-200 bg-slate-50 hover:bg-slate-100'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleChecklist(key)}
                        className="mt-1 h-5 w-5 rounded border-slate-300 text-teal-700"
                      />
                      <div className="flex-1">
                        <p className="text-base font-bold text-slate-900">
                          {t('roadmapStepPrefix', { num: idx + 1 })} {exam.name}
                        </p>
                        <p className="text-sm font-medium text-teal-800">{exam.level}</p>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {exam.subjects.map((subj) => (
                            <span
                              key={subj}
                              className="rounded-full bg-white px-2.5 py-0.5 text-xs font-semibold text-slate-700 ring-1 ring-slate-200"
                            >
                              {tSubject(subj)}
                            </span>
                          ))}
                        </div>
                      </div>
                    </label>
                  )
                })}
              </div>
            </div>

            {/* Subject Preparation Checklist */}
            <div>
              <h2 className="text-lg font-bold text-slate-900">{t('roadmapStep2Heading')}</h2>
              <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {allSubjects.map((subject, idx) => {
                  const key = `subj-${course.id}-${subject}`
                  const checked = Boolean(checkedItems[key])
                  return (
                    <div
                      key={subject}
                      className={`flex items-center justify-between gap-2 rounded-xl border p-3.5 ${
                        checked
                          ? 'border-emerald-300 bg-emerald-50'
                          : 'border-slate-200 bg-white'
                      }`}
                    >
                      <label className="flex flex-1 cursor-pointer items-center gap-3">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleChecklist(key)}
                          className="h-5 w-5 rounded border-slate-300 text-teal-700"
                        />
                        <span className="text-base font-semibold text-slate-800">
                          {idx + 1}. {tSubject(subject)}
                        </span>
                      </label>
                      <Link
                        to={`/student/tutors?subject=${encodeURIComponent(subject)}`}
                        className="rounded-lg bg-teal-50 px-3 py-1.5 text-sm font-bold text-teal-800 hover:bg-teal-100"
                      >
                        {t('findTutorShort')}
                      </Link>
                    </div>
                  )
                })}
              </div>
            </div>

            <div className="border-t border-slate-200 pt-5">
              <Link
                to="/student/tutors"
                className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-xl bg-teal-700 px-6 py-3 text-base font-bold text-white hover:bg-teal-800 sm:w-auto"
              >
                <span>{t('nextFindTutorBtn')}</span>
                <ArrowRight className="h-5 w-5" strokeWidth={1.75} />
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}





/*
  FILE: Indicative exam and subject preparation roadmap page for a chosen course.
  CONTAINS: Roadmap component with course selector, interactive exam order checklist, subject checklist, and Find Tutor links.
  IMPORTS FROM: react, react-router-dom, lucide-react, ../../components/CourseIcon, ../../context/AuthContext, ../../data/courses, ../../i18n/translations, ../../services/api.
  USED BY: src/App.jsx.
*/
