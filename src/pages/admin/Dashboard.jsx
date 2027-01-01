import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { BookOpen, Clock, Send, ShieldCheck, User, Users } from 'lucide-react'
import { useLanguage } from '../../i18n/translations'
import { getAdminStats } from '../../services/api'

export default function AdminDashboard() {
  const { t } = useLanguage()
  const [stats, setStats] = useState({
    students: 0,
    tutors: 0,
    pendingTutors: 0,
    requests: 0,
  })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    async function load() {
      setLoading(true)
      const { data, error: err } = await getAdminStats()
      if (!active) return
      if (err) setError(err)
      if (data) setStats(data)
      setLoading(false)
    }
    load()
    return () => {
      active = false
    }
  }, [])

  const cards = [
    { label: t('statStudents'), value: stats.students, Icon: User },
    { label: t('statTutors'), value: stats.tutors, Icon: BookOpen },
    { label: t('statPendingTutors'), value: stats.pendingTutors, Icon: Clock },
    { label: t('statTotalRequests'), value: stats.requests, Icon: Send },
  ]

  return (
    <div className="mx-auto w-full max-w-7xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
      <div className="flex items-center gap-3 border-b border-slate-200 pb-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
          <ShieldCheck className="h-6 w-6" strokeWidth={1.75} />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            {t('adminDashboardTitle')}
          </h1>
          <p className="mt-0.5 text-base text-slate-600">{t('adminDashboardSubtitle')}</p>
        </div>
      </div>

      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-base font-medium text-rose-800">
          {error}
        </div>
      )}

      {loading ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-slate-600">
          {t('loadingStats')}
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {cards.map(({ label, value, Icon }) => (
            <div
              key={label}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                  <Icon className="h-6 w-6" strokeWidth={1.75} />
                </div>
                <span className="text-3xl font-extrabold text-slate-900">{value}</span>
              </div>
              <p className="mt-3 text-sm font-bold text-slate-700">{label}</p>
            </div>
          ))}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
              <ShieldCheck className="h-6 w-6" strokeWidth={1.75} />
            </div>
            <h2 className="mt-4 text-xl font-bold text-slate-900">{t('approvalQueueTitle')}</h2>
            <p className="mt-1 text-base text-slate-600">{t('approvalQueueDesc')}</p>
          </div>
          <Link
            to="/admin/approvals"
            className="mt-5 inline-flex min-h-[48px] items-center justify-center rounded-xl bg-teal-700 px-5 py-3 text-base font-bold text-white hover:bg-teal-800"
          >
            {t('reviewPendingBtn', { count: stats.pendingTutors })}
          </Link>
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
              <Users className="h-6 w-6" strokeWidth={1.75} />
            </div>
            <h2 className="mt-4 text-xl font-bold text-slate-900">{t('registeredUsersTitle')}</h2>
            <p className="mt-1 text-base text-slate-600">{t('registeredUsersDesc')}</p>
          </div>
          <Link
            to="/admin/users"
            className="mt-5 inline-flex min-h-[48px] items-center justify-center rounded-xl border-2 border-teal-700 px-5 py-3 text-base font-bold text-teal-800 hover:bg-teal-50"
          >
            {t('viewAllUsersBtn')}
          </Link>
        </div>
      </div>
    </div>
  )
}





/*
  FILE: Admin overview dashboard showing platform counts and links to approvals and users.
  CONTAINS: AdminDashboard component displaying Students, Tutors, Pending Tutors, and Total Requests stat cards plus navigation cards.
  IMPORTS FROM: react, react-router-dom, lucide-react, ../../i18n/translations, ../../services/api.
  USED BY: src/App.jsx.
*/
