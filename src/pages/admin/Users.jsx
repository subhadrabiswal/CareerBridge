import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, BookOpen, IndianRupee, User, Users as UsersIcon } from 'lucide-react'
import { useLanguage } from '../../i18n/translations'
import { getAllUsers } from '../../services/api'

const STATUS_BADGE = {
  approved: 'bg-emerald-50 text-emerald-900 ring-1 ring-emerald-200',
  pending: 'bg-amber-50 text-amber-900 ring-1 ring-amber-200',
  rejected: 'bg-rose-50 text-rose-900 ring-1 ring-rose-200',
}

export default function Users() {
  const { t, tCity, tStatus } = useLanguage()
  const [profiles, setProfiles] = useState([])
  const [tutors, setTutors] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    async function load() {
      setLoading(true)
      const { data, error: err } = await getAllUsers()
      if (!active) return
      if (err) setError(err)
      if (data) {
        setProfiles(data.profiles || [])
        setTutors(data.tutors || [])
      }
      setLoading(false)
    }
    load()
    return () => {
      active = false
    }
  }, [])

  const students = profiles.filter((p) => p.role === 'student')

  return (
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-6 sm:py-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
            <UsersIcon className="h-6 w-6" strokeWidth={1.75} />
          </div>
          <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">{t('usersListTitle')}</h1>
        </div>
        <Link
          to="/admin"
          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-slate-300 px-4 py-2 text-base font-semibold text-slate-700 hover:bg-slate-50"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
          <span>{t('backToDashboard')}</span>
        </Link>
      </div>

      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-base font-medium text-rose-800">
          {error}
        </div>
      )}

      {loading ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-slate-600">
          {t('loadingUsers')}
        </div>
      ) : (
        <div className="space-y-6">
          {/* Students List */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex items-center gap-2.5">
              <User className="h-5 w-5 text-teal-700" strokeWidth={1.75} />
              <h2 className="text-xl font-bold text-slate-900">
                {t('studentsHeading', { count: students.length })}
              </h2>
            </div>
            {students.length === 0 ? (
              <p className="mt-3 text-base text-slate-600">{t('noStudentsYet')}</p>
            ) : (
              <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[480px] text-left text-base">
                  <thead>
                    <tr className="border-b border-slate-200 text-sm uppercase text-slate-500">
                      <th className="py-2 pr-4">{t('tableColName')}</th>
                      <th className="py-2 pr-4">{t('tableColEmail')}</th>
                      <th className="py-2 pr-4">{t('tableColClass')}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {students.map((s) => (
                      <tr key={s.id}>
                        <td className="py-3 pr-4 font-semibold text-slate-900">{s.name}</td>
                        <td className="py-3 pr-4 text-slate-700">{s.email}</td>
                        <td className="py-3 pr-4 text-slate-700">
                          {s.class_level ? t('classOption', { cls: s.class_level }) : '—'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          {/* Tutors List */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex items-center gap-2.5">
              <BookOpen className="h-5 w-5 text-teal-700" strokeWidth={1.75} />
              <h2 className="text-xl font-bold text-slate-900">
                {t('tutorsHeading', { count: tutors.length })}
              </h2>
            </div>
            {tutors.length === 0 ? (
              <p className="mt-3 text-base text-slate-600">{t('noTutorsYet')}</p>
            ) : (
              <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[560px] text-left text-base">
                  <thead>
                    <tr className="border-b border-slate-200 text-sm uppercase text-slate-500">
                      <th className="py-2 pr-4">{t('tableColName')}</th>
                      <th className="py-2 pr-4">{t('tableColCity')}</th>
                      <th className="py-2 pr-4">{t('tableColFee')}</th>
                      <th className="py-2 pr-4">{t('tableColStatus')}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {tutors.map((tutor) => (
                      <tr key={tutor.id}>
                        <td className="py-3 pr-4 font-semibold text-slate-900">{tutor.name}</td>
                        <td className="py-3 pr-4 text-slate-700">{tCity(tutor.city)}</td>
                        <td className="py-3 pr-4 text-slate-700">
                          <span className="inline-flex items-center gap-0.5">
                            <IndianRupee className="h-4 w-4 text-teal-700" strokeWidth={1.75} />
                            {tutor.fee}
                            {t('perMonth')}
                          </span>
                        </td>
                        <td className="py-3 pr-4">
                          <span
                            className={`rounded-full px-3 py-0.5 text-sm font-bold ${
                              STATUS_BADGE[tutor.status] || 'bg-slate-100 text-slate-800'
                            }`}
                          >
                            {tStatus(tutor.status)}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  )
}





/*
  FILE: Admin directory listing all registered students and tutors on the platform.
  CONTAINS: Users component rendering Students table and Tutors table with city, fee, and status badges.
  IMPORTS FROM: react, react-router-dom, lucide-react, ../../i18n/translations, ../../services/api.
  USED BY: src/App.jsx.
*/
