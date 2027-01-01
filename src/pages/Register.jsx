import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { BookOpen, Clock, User } from 'lucide-react'
import BackButton from '../components/BackButton'
import { DISTRICTS, getDistrictDisplayLabel } from '../data/locations'
import { useLanguage } from '../i18n/translations'
import { registerStudent, registerTutor } from '../services/api'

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

export default function Register() {
  const { t, tSubject, tCity } = useLanguage()
  const navigate = useNavigate()

  const [role, setRole] = useState('student')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  // Student field
  const [classLevel, setClassLevel] = useState('10')

  // Tutor fields
  const [phone, setPhone] = useState('')
  const [qualification, setQualification] = useState('')
  const [experience, setExperience] = useState('')
  const [subjects, setSubjects] = useState([])
  const [classes, setClasses] = useState([])
  const [fee, setFee] = useState('')
  const [district, setDistrict] = useState('')
  const [area, setArea] = useState('')
  const [classMode, setClassMode] = useState('Offline')

  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [tutorPendingMsg, setTutorPendingMsg] = useState(false)

  function toggleChip(value, list, setList) {
    if (list.includes(value)) {
      setList(list.filter((item) => item !== value))
    } else {
      setList([...list, value])
    }
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')

    if (!name.trim() || !email.trim() || password.length < 6) {
      setError(t('registerErrorBasic'))
      return
    }

    if (role === 'tutor') {
      if (!phone.trim() || !qualification.trim() || !district || !area || !classMode) {
        setError(t('registerErrorTutorFields'))
        return
      }
      if (subjects.length === 0 || classes.length === 0) {
        setError(t('registerErrorChips'))
        return
      }
      if (Number(fee) <= 0) {
        setError(t('registerErrorFee'))
        return
      }
    }

    setSubmitting(true)

    if (role === 'student') {
      const { error: regError } = await registerStudent({
        name: name.trim(),
        email: email.trim(),
        password,
        classLevel,
      })
      setSubmitting(false)

      if (regError) {
        setError(regError)
        return
      }
      navigate('/student', { replace: true })
    } else {
      const { error: regError } = await registerTutor({
        name: name.trim(),
        email: email.trim(),
        password,
        phone: phone.trim(),
        qualification: qualification.trim(),
        experience: Number(experience) || 0,
        subjects,
        classes,
        fee: Number(fee),
        city: district,
        location: area,
        classMode,
      })
      setSubmitting(false)

      if (regError) {
        setError(regError)
        return
      }
      setTutorPendingMsg(true)
    }
  }

  if (tutorPendingMsg) {
    return (
      <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="mb-4">
          <BackButton to="/" />
        </div>
        <div className="mx-auto max-w-lg rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm sm:p-8">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
            <Clock className="h-6 w-6" strokeWidth={1.75} />
          </div>
          <h1 className="mt-4 text-2xl font-bold text-slate-900">{t('tutorRegSuccessTitle')}</h1>
          <p className="mt-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-base font-semibold text-amber-900">
            {t('tutorRegPendingBanner')}
          </p>
          <p className="mt-3 text-base text-slate-600">
            {t('tutorRegPendingHelp', { city: getDistrictDisplayLabel(district, tCity) })}
          </p>
          <button
            type="button"
            onClick={() => navigate('/tutor')}
            className="mt-6 min-h-[48px] w-full rounded-xl bg-teal-700 px-5 py-3 text-base font-bold text-white hover:bg-teal-800"
          >
            {t('goToTutorDashboard')}
          </button>
        </div>
      </div>
    )
  }

  const areaOptions = district ? DISTRICTS[district] || [] : []

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <div className="mb-4">
        <BackButton to="/" />
      </div>
      <div className="mx-auto max-w-xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <h1 className="text-2xl font-bold text-slate-900">{t('registerTitle')}</h1>
        <p className="mt-1 text-base text-slate-600">{t('registerSubtitle')}</p>

        {/* Role Selector (Student or Tutor only) */}
        <div className="mt-5 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => {
              setRole('student')
              setError('')
            }}
            className={`inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl border-2 px-4 py-2.5 text-base font-bold transition ${
              role === 'student'
                ? 'border-teal-700 bg-teal-50 text-teal-900'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            <User className="h-5 w-5" strokeWidth={1.75} />
            <span>{t('iAmStudent')}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setRole('tutor')
              setError('')
            }}
            className={`inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl border-2 px-4 py-2.5 text-base font-bold transition ${
              role === 'tutor'
                ? 'border-teal-700 bg-teal-50 text-teal-900'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            <BookOpen className="h-5 w-5" strokeWidth={1.75} />
            <span>{t('iAmTutor')}</span>
          </button>
        </div>

        {error && (
          <div className="mt-4 rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-sm font-medium text-rose-800">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label className="mb-1.5 block text-base font-semibold text-slate-800" htmlFor="name">
              {t('fullNameLabel')}
            </label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={t('fullNamePlaceholder')}
              className="min-h-[48px] w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-base focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-200"
              required
            />
          </div>

          <div>
            <label
              className="mb-1.5 block text-base font-semibold text-slate-800"
              htmlFor="reg-email"
            >
              {t('emailLabel')}
            </label>
            <input
              id="reg-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t('emailPlaceholder')}
              className="min-h-[48px] w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-base focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-200"
              required
            />
          </div>

          <div>
            <label
              className="mb-1.5 block text-base font-semibold text-slate-800"
              htmlFor="reg-password"
            >
              {t('passwordMinLabel')}
            </label>
            <input
              id="reg-password"
              type="password"
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={t('passwordMinPlaceholder')}
              className="min-h-[48px] w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-base focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-200"
              required
            />
          </div>

          {role === 'student' ? (
            <div>
              <label
                className="mb-1.5 block text-base font-semibold text-slate-800"
                htmlFor="classLevel"
              >
                {t('currentClassLabel')}
              </label>
              <select
                id="classLevel"
                value={classLevel}
                onChange={(e) => setClassLevel(e.target.value)}
                className="min-h-[48px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-base focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-200"
              >
                {CLASSES.map((c) => (
                  <option key={c} value={c}>
                    {t('classOption', { cls: c })}
                  </option>
                ))}
              </select>
            </div>
          ) : (
            <>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    className="mb-1.5 block text-base font-semibold text-slate-800"
                    htmlFor="phone"
                  >
                    {t('phoneLabel')}
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={t('phonePlaceholder')}
                    className="min-h-[48px] w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-base focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-200"
                    required
                  />
                </div>
                <div>
                  <label
                    className="mb-1.5 block text-base font-semibold text-slate-800"
                    htmlFor="qualification"
                  >
                    {t('qualificationLabel')}
                  </label>
                  <input
                    id="qualification"
                    type="text"
                    value={qualification}
                    onChange={(e) => setQualification(e.target.value)}
                    placeholder={t('qualificationPlaceholder')}
                    className="min-h-[48px] w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-base focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-200"
                    required
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    className="mb-1.5 block text-base font-semibold text-slate-800"
                    htmlFor="experience"
                  >
                    {t('experienceYearsLabel')}
                  </label>
                  <input
                    id="experience"
                    type="number"
                    min="0"
                    max="50"
                    value={experience}
                    onChange={(e) => setExperience(e.target.value)}
                    placeholder={t('experiencePlaceholder')}
                    className="min-h-[48px] w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-base focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-200"
                    required
                  />
                </div>
                <div>
                  <label
                    className="mb-1.5 block text-base font-semibold text-slate-800"
                    htmlFor="fee"
                  >
                    {t('monthlyFeeLabel')}
                  </label>
                  <input
                    id="fee"
                    type="number"
                    min="1"
                    value={fee}
                    onChange={(e) => setFee(e.target.value)}
                    placeholder={t('feePlaceholder')}
                    className="min-h-[48px] w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-base focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-200"
                    required
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    className="mb-1.5 block text-base font-semibold text-slate-800"
                    htmlFor="district"
                  >
                    {t('districtLabel')}
                  </label>
                  <select
                    id="district"
                    value={district}
                    onChange={(e) => {
                      setDistrict(e.target.value)
                      setArea('')
                    }}
                    className="min-h-[48px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-base focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-200"
                    required
                  >
                    <option value="">{t('selectDistrictPlaceholder')}</option>
                    {DISTRICT_KEYS.map((d) => (
                      <option key={d} value={d}>
                        {getDistrictDisplayLabel(d, tCity)}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label
                    className="mb-1.5 block text-base font-semibold text-slate-800"
                    htmlFor="area"
                  >
                    {t('areaLabel')}
                  </label>
                  <select
                    id="area"
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                    disabled={!district}
                    className="min-h-[48px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-base focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-200 disabled:bg-slate-100 disabled:text-slate-400"
                    required
                  >
                    <option value="">{t('selectAreaPlaceholder')}</option>
                    {areaOptions.map((a) => (
                      <option key={a} value={a}>
                        {a}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <p className="mb-2 text-base font-semibold text-slate-800">{t('classModeLabel')}</p>
                <div className="grid grid-cols-3 gap-2">
                  {CLASS_MODES.map((modeOpt) => {
                    const selected = classMode === modeOpt
                    return (
                      <label
                        key={modeOpt}
                        className={`flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-xl border-2 px-3 py-2 text-sm font-bold transition ${
                          selected
                            ? 'border-teal-700 bg-teal-50 text-teal-900'
                            : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <input
                          type="radio"
                          name="classMode"
                          value={modeOpt}
                          checked={selected}
                          onChange={() => setClassMode(modeOpt)}
                          className="h-4 w-4 text-teal-700"
                        />
                        <span>{t(`mode${modeOpt}`)}</span>
                      </label>
                    )
                  })}
                </div>
              </div>

              <div>
                <p className="mb-2 text-base font-semibold text-slate-800">
                  {t('subjectsTaughtLabel')}
                </p>
                <div className="flex flex-wrap gap-2">
                  {SUBJECTS.map((subj) => {
                    const selected = subjects.includes(subj)
                    return (
                      <button
                        key={subj}
                        type="button"
                        onClick={() => toggleChip(subj, subjects, setSubjects)}
                        className={`min-h-[40px] rounded-full border px-3.5 py-1.5 text-sm font-semibold transition ${
                          selected
                            ? 'border-teal-700 bg-teal-700 text-white'
                            : 'border-slate-300 bg-slate-50 text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        {tSubject(subj)}
                      </button>
                    )
                  })}
                </div>
              </div>

              <div>
                <p className="mb-2 text-base font-semibold text-slate-800">
                  {t('classesTaughtLabel')}
                </p>
                <div className="flex flex-wrap gap-2">
                  {CLASSES.map((cls) => {
                    const selected = classes.includes(cls)
                    return (
                      <button
                        key={cls}
                        type="button"
                        onClick={() => toggleChip(cls, classes, setClasses)}
                        className={`min-h-[40px] rounded-full border px-4 py-1.5 text-sm font-semibold transition ${
                          selected
                            ? 'border-teal-700 bg-teal-700 text-white'
                            : 'border-slate-300 bg-slate-50 text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        {t('classOption', { cls })}
                      </button>
                    )
                  })}
                </div>
              </div>
            </>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="min-h-[52px] w-full rounded-xl bg-teal-700 px-4 py-3 text-base font-bold text-white hover:bg-teal-800 disabled:opacity-60"
          >
            {submitting ? t('creatingAccount') : t('navRegister')}
          </button>
        </form>

        <p className="mt-5 text-center text-base text-slate-600">
          {t('alreadyHaveAccount')}{' '}
          <Link to="/login" className="font-bold text-teal-700 hover:underline">
            {t('navLogin')}
          </Link>
        </p>
      </div>
    </div>
  )
}





/*
  FILE: Registration page allowing new users to sign up as a Student or a Tutor.
  CONTAINS: Register component with role toggle, student class selector, tutor form (district/area dropdowns, class mode radios, subject/class chips), and pending approval screen.
  IMPORTS FROM: react, react-router-dom, lucide-react, ../components/BackButton, ../data/locations, ../i18n/translations, ../services/api.
  USED BY: src/App.jsx.
*/
