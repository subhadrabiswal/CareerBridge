import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { GraduationCap, Search, Send } from 'lucide-react'
import BackButton from '../../components/BackButton'
import TutorCard from '../../components/TutorCard'
import { useAuth } from '../../context/AuthContext'
import { COURSES } from '../../data/courses'
import { DISTRICTS, getDistrictDisplayLabel } from '../../data/locations'
import { useLanguage } from '../../i18n/translations'
import {
  getLatestTestResult,
  getStudentRequests,
  searchApprovedTutors,
  sendTutorRequest,
} from '../../services/api'

const SUBJECTS = [
  'Maths',
  'Physics',
  'Chemistry',
  'Biology',
  'English',
  'Odia',
  'Hindi',
  'Social Science',
  'General Knowledge',
]

const CLASSES = ['8', '9', '10', '11', '12']
const CLASS_MODES = ['Online', 'Offline', 'Hybrid']
const DISTRICT_KEYS = Object.keys(DISTRICTS)

export default function FindTutor() {
  const { user, profile } = useAuth()
  const { t, tSubject, tCity } = useLanguage()
  const [searchParams] = useSearchParams()

  const [district, setDistrict] = useState('')
  const [area, setArea] = useState('')
  const [subject, setSubject] = useState(searchParams.get('subject') || '')
  const [classLevel, setClassLevel] = useState('')
  const [mode, setMode] = useState('')
  const [sort, setSort] = useState('rating')

  const [tutors, setTutors] = useState([])
  const [requestedIds, setRequestedIds] = useState([])
  const [careerGoal, setCareerGoal] = useState('')

  const [loading, setLoading] = useState(true)
  const [sendingTutorId, setSendingTutorId] = useState(null)
  const [error, setError] = useState('')
  const [successMsg, setSuccessMsg] = useState('')

  async function loadTutors(filters = { district, area, subject, classLevel, mode, sort }) {
    setLoading(true)
    setError('')
    const { data, error: err } = await searchApprovedTutors(filters)
    if (err) setError(err)
    setTutors(data || [])
    setLoading(false)
  }

  useEffect(() => {
    let active = true

    async function init() {
      if (!user) return
      const [testRes, reqRes] = await Promise.all([
        getLatestTestResult(user.id),
        getStudentRequests(user.id),
      ])

      if (!active) return
      const firstCourse = testRes.data?.top_courses?.[0]
      const goal =
        COURSES.find((c) => c.id === firstCourse)?.name ||
        firstCourse?.name ||
        (typeof firstCourse === 'string' ? firstCourse : '')
      setCareerGoal(goal)
      setRequestedIds((reqRes.data || []).map((r) => r.tutor_id))
      await loadTutors({
        district: '',
        area: '',
        subject: searchParams.get('subject') || '',
        classLevel: '',
        mode: '',
        sort: 'rating',
      })
    }

    init()
    return () => {
      active = false
    }
  }, [user])

  function handleDistrictChange(e) {
    const nextDistrict = e.target.value
    setDistrict(nextDistrict)
    setArea('')
  }

  function handleFilterSubmit(e) {
    e.preventDefault()
    loadTutors({ district, area, subject, classLevel, mode, sort })
  }

  function handleReset() {
    setDistrict('')
    setArea('')
    setSubject('')
    setClassLevel('')
    setMode('')
    setSort('rating')
    loadTutors({ district: '', area: '', subject: '', classLevel: '', mode: '', sort: 'rating' })
  }

  async function handleSendRequest(tutor) {
    setError('')
    setSuccessMsg('')
    setSendingTutorId(tutor.id)

    const studentName = profile?.name || user?.user_metadata?.name || 'Student'
    const studentClass = profile?.class_level || user?.user_metadata?.class_level || ''

    const { error: reqErr } = await sendTutorRequest({
      tutorId: tutor.id,
      studentId: user.id,
      studentName,
      studentClass,
      careerGoal,
    })

    setSendingTutorId(null)

    if (reqErr) {
      setError(reqErr)
      return
    }

    setRequestedIds((prev) => [...prev, tutor.id])
    setSuccessMsg(t('requestSentSuccess', { name: tutor.name }))
  }

  const areaOptions = district ? DISTRICTS[district] || [] : []

  return (
    <div className="mx-auto w-full max-w-7xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
      <div>
        <BackButton />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
            <GraduationCap className="h-6 w-6" strokeWidth={1.75} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
              {t('findTutorTitle')}
            </h1>
            <p className="mt-0.5 text-base text-slate-600">{t('findTutorSubtitle')}</p>
          </div>
        </div>
        <Link
          to="/student/requests"
          className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border-2 border-teal-700 px-4 py-2 text-base font-bold text-teal-800 hover:bg-teal-50"
        >
          <Send className="h-4 w-4" strokeWidth={1.75} />
          <span>{t('myRequestsCountBtn', { count: requestedIds.length })}</span>
        </Link>
      </div>

      {/* Filters: District, Area, Subject, Class, Class mode, Sort by, Search, Reset */}
      <form
        onSubmit={handleFilterSubmit}
        className="grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7"
      >
        <div>
          <label
            className="mb-1 block text-sm font-semibold text-slate-700"
            htmlFor="filter-district"
          >
            {t('districtLabel')}
          </label>
          <select
            id="filter-district"
            value={district}
            onChange={handleDistrictChange}
            className="min-h-[46px] w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-base"
          >
            <option value="">{t('allDistricts')}</option>
            {DISTRICT_KEYS.map((d) => (
              <option key={d} value={d}>
                {getDistrictDisplayLabel(d, tCity)}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1 block text-sm font-semibold text-slate-700" htmlFor="filter-area">
            {t('areaLabel')}
          </label>
          <select
            id="filter-area"
            value={area}
            onChange={(e) => setArea(e.target.value)}
            disabled={!district}
            className="min-h-[46px] w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-base disabled:bg-slate-100 disabled:text-slate-400"
          >
            <option value="">{t('allAreas')}</option>
            {areaOptions.map((a) => (
              <option key={a} value={a}>
                {a}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            className="mb-1 block text-sm font-semibold text-slate-700"
            htmlFor="filter-subject"
          >
            {t('subjectLabel')}
          </label>
          <select
            id="filter-subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="min-h-[46px] w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-base"
          >
            <option value="">{t('allSubjects')}</option>
            {SUBJECTS.map((s) => (
              <option key={s} value={s}>
                {tSubject(s)}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1 block text-sm font-semibold text-slate-700" htmlFor="filter-class">
            {t('classLabel')}
          </label>
          <select
            id="filter-class"
            value={classLevel}
            onChange={(e) => setClassLevel(e.target.value)}
            className="min-h-[46px] w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-base"
          >
            <option value="">{t('allClasses')}</option>
            {CLASSES.map((c) => (
              <option key={c} value={c}>
                {t('classOption', { cls: c })}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1 block text-sm font-semibold text-slate-700" htmlFor="filter-mode">
            {t('classModeLabel')}
          </label>
          <select
            id="filter-mode"
            value={mode}
            onChange={(e) => setMode(e.target.value)}
            className="min-h-[46px] w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-base"
          >
            <option value="">{t('modeAny')}</option>
            {CLASS_MODES.map((m) => (
              <option key={m} value={m}>
                {t(`mode${m}`)}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1 block text-sm font-semibold text-slate-700" htmlFor="filter-sort">
            {t('sortByLabel')}
          </label>
          <select
            id="filter-sort"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="min-h-[46px] w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-base"
          >
            <option value="rating">{t('highestRating')}</option>
            <option value="fee">{t('lowestFee')}</option>
          </select>
        </div>

        <div className="flex items-end gap-2">
          <button
            type="submit"
            className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-teal-700 px-4 py-2 text-base font-bold text-white hover:bg-teal-800"
          >
            <Search className="h-4 w-4" strokeWidth={1.75} />
            <span>{t('searchBtn')}</span>
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="min-h-[46px] rounded-xl border border-slate-300 px-3 py-2 text-base font-semibold text-slate-700 hover:bg-slate-50"
          >
            {t('resetBtn')}
          </button>
        </div>
      </form>

      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-base font-medium text-rose-800">
          {error}
        </div>
      )}

      {successMsg && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-base font-medium text-emerald-900">
          {successMsg}
        </div>
      )}

      {loading ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-slate-600">
          {t('searchingTutors')}
        </div>
      ) : tutors.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
          <p className="text-lg font-bold text-slate-900">{t('noTutorsFilteredEmpty')}</p>
          <button
            type="button"
            onClick={handleReset}
            className="mt-4 min-h-[46px] rounded-xl bg-teal-700 px-5 py-2.5 text-base font-bold text-white hover:bg-teal-800"
          >
            {t('showAllTutorsBtn')}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {tutors.map((tutor) => (
            <TutorCard
              key={tutor.id}
              tutor={tutor}
              onSendRequest={handleSendRequest}
              requestSending={sendingTutorId === tutor.id}
              alreadyRequested={requestedIds.includes(tutor.id)}
            />
          ))}
        </div>
      )}
    </div>
  )
}





/*
  FILE: Student tutor search page for discovering approved local tutors and sending requests.
  CONTAINS: FindTutor component with District, Area, Subject, Class, Class mode, Sort filters, TutorCard grid, and sendTutorRequest handler.
  IMPORTS FROM: react, react-router-dom, lucide-react, ../../components/BackButton, ../../components/TutorCard, ../../context/AuthContext, ../../data/courses, ../../data/locations, ../../i18n/translations, ../../services/api.
  USED BY: src/App.jsx.
*/
