import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ArrowRight, Compass, Languages, Map } from 'lucide-react'
import BackButton from '../../components/BackButton'
import CourseIcon from '../../components/CourseIcon'
import SpeakButton from '../../components/SpeakButton'
import { useAuth } from '../../context/AuthContext'
import { COURSES } from '../../data/courses'
import { useLanguage } from '../../i18n/translations'
import { getLatestTestResult } from '../../services/api'

export default function Roadmap() {
  const { user, profile } = useAuth()
  const { t, tSubject } = useLanguage()
  const [searchParams, setSearchParams] = useSearchParams()

  const queryCourseId = searchParams.get('course')
  const [selectedCourseId, setSelectedCourseId] = useState(queryCourseId || COURSES[0].id)
  const [classLevel, setClassLevel] = useState(
    Number(profile?.class_level || user?.user_metadata?.class_level || 10)
  )
  const [checkedItems, setCheckedItems] = useState({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    async function initDefaultCourse() {
      if (user) {
        const { data } = await getLatestTestResult(user.id)
        if (!active) return
        if (data?.details?.classLevel) {
          setClassLevel(Number(data.details.classLevel))
        }
        if (!queryCourseId && data?.top_courses?.[0]) {
          const first = data.top_courses[0]
          const firstId = typeof first === 'string' ? first : first.id
          if (firstId) setSelectedCourseId(firstId)
        }
      }
      if (queryCourseId) {
        setSelectedCourseId(queryCourseId)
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

  const rightNowText = Number(classLevel) <= 10 ? course.path.early : course.path.late

  const sortedSubjects = Object.entries(course.keySubjects || {}).sort((a, b) => b[1] - a[1])

  const subjectsSpeech = sortedSubjects
    .map(([subj]) => (subj === 'Language' ? t('subjLanguageOdiaHindi') : tSubject(subj)))
    .join(', ')

  const examsSpeech = course.exams
    .map(
      (ex) =>
        `${ex.name}: ${ex.subjects
          .map((s) => (s === 'Language' ? t('subjLanguageOdiaHindi') : tSubject(s)))
          .join(', ')}`
    )
    .join('. ')

  return (
    <div className="mx-auto w-full max-w-7xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
      <div>
        <BackButton />
      </div>
      <div className="flex items-center gap-2.5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-2.5 text-sm font-medium text-amber-900">
        <Languages className="h-4 w-4 shrink-0" strokeWidth={1.75} />
        <span>{t('bhashiniNote')}</span>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-5">
          <div className="flex items-start gap-3.5">
            <CourseIcon name={course.area} />
            <div>
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-3 py-1 text-xs font-bold uppercase tracking-wide text-amber-900 ring-1 ring-amber-200">
                <Map className="h-3.5 w-3.5" strokeWidth={1.75} />
                <span>{t('indicativeBadge')}</span>
              </span>
              <h1 className="mt-2 text-2xl font-bold text-slate-900">{t('roadmapTitle')}</h1>
            </div>
          </div>

          <div className="w-full sm:w-80">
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

        <p className="mt-4 text-sm font-semibold text-amber-900">
          {t('indicativeDisclaimer')}
        </p>

        {loading ? (
          <p className="mt-6 text-slate-600">{t('loadingRoadmap')}</p>
        ) : (
          <div className="mt-6 space-y-6">
            {/* 1. Right now */}
            <div className="flex items-start justify-between gap-3 rounded-xl border border-teal-200 bg-teal-50/70 p-4">
              <div>
                <p className="inline-flex items-center gap-2 text-base font-bold text-teal-900">
                  <Compass className="h-5 w-5" strokeWidth={1.75} />
                  <span>
                    {t('rightNowLabel')} ({t('classOption', { cls: classLevel })})
                  </span>
                </p>
                <p className="mt-1.5 text-base text-slate-800">{rightNowText}</p>
              </div>
              <SpeakButton text={`${t('rightNowLabel')}. ${rightNowText}`} />
            </div>

            {/* 2. Subjects to focus */}
            <div>
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-lg font-bold text-slate-900">{t('subjectsToFocus')}</h2>
                <SpeakButton text={`${t('subjectsToFocus')}. ${subjectsSpeech}`} />
              </div>
              <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {sortedSubjects.map(([subject, weight], idx) => (
                  <div
                    key={subject}
                    className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white p-3.5"
                  >
                    <div>
                      <p className="text-base font-semibold text-slate-900">
                        {idx + 1}. {subject === 'Language' ? t('subjLanguageOdiaHindi') : tSubject(subject)}
                      </p>
                      <p className="text-xs font-medium text-slate-500">
                        {t('priorityWeightLabel')} {Math.round(weight * 100)}%
                      </p>
                    </div>
                    <Link
                      to={`/student/tutors?subject=${encodeURIComponent(subject)}`}
                      className="rounded-lg bg-teal-50 px-3 py-1.5 text-sm font-bold text-teal-800 hover:bg-teal-100"
                    >
                      {t('findTutorShort')}
                    </Link>
                  </div>
                ))}
              </div>
            </div>

            {/* 3. Exams to prepare */}
            <div>
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-lg font-bold text-slate-900">{t('examsToPrepare')}</h2>
                <SpeakButton text={`${t('examsToPrepare')}. ${examsSpeech}`} />
              </div>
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
                        <p className="text-xs font-medium text-amber-800">{exam.note}</p>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {exam.subjects.map((subj) => (
                            <span
                              key={subj}
                              className="rounded-full bg-white px-2.5 py-0.5 text-xs font-semibold text-slate-700 ring-1 ring-slate-200"
                            >
                              {subj === 'Language' ? t('subjLanguageOdiaHindi') : tSubject(subj)}
                            </span>
                          ))}
                        </div>
                      </div>
                    </label>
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
  FILE: Exam and preparation roadmap page tailored to the chosen course and student class level.
  CONTAINS: Roadmap component showing Right now path (early/late), Subjects to focus sorted by weight, and Exams to prepare checklist.
  IMPORTS FROM: react, react-router-dom, lucide-react, ../../components/BackButton, ../../components/CourseIcon, ../../components/SpeakButton, ../../context/AuthContext, ../../data/courses, ../../i18n/translations, ../../services/api.
  USED BY: src/App.jsx.
*/
