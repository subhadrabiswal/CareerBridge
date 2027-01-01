import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  CheckCircle2,
  Clock,
  IndianRupee,
  Mail,
  MapPin,
  Phone,
  Send,
  XCircle,
} from 'lucide-react'
import BackButton from '../../components/BackButton'
import { useAuth } from '../../context/AuthContext'
import { useLanguage } from '../../i18n/translations'
import { getStudentRequests } from '../../services/api'

const STATUS_STYLE = {
  pending: {
    badge: 'bg-amber-50 text-amber-900 ring-1 ring-amber-200',
    Icon: Clock,
  },
  accepted: {
    badge: 'bg-emerald-50 text-emerald-900 ring-1 ring-emerald-200',
    Icon: CheckCircle2,
  },
  rejected: {
    badge: 'bg-rose-50 text-rose-900 ring-1 ring-rose-200',
    Icon: XCircle,
  },
}

export default function MyRequests() {
  const { user } = useAuth()
  const { t, tSubject, tCity, tStatus } = useLanguage()
  const [requests, setRequests] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    async function load() {
      if (!user) return
      setLoading(true)
      const { data, error: err } = await getStudentRequests(user.id)
      if (!active) return
      if (err) setError(err)
      setRequests(data || [])
      setLoading(false)
    }
    load()
    return () => {
      active = false
    }
  }, [user])

  return (
    <div className="mx-auto w-full max-w-7xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
      <div>
        <BackButton />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
            <Send className="h-6 w-6" strokeWidth={1.75} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
              {t('myRequestsTitle')}
            </h1>
            <p className="mt-0.5 text-base text-slate-600">{t('myRequestsSubtitle')}</p>
          </div>
        </div>
        <Link
          to="/student/tutors"
          className="inline-flex min-h-[46px] items-center justify-center rounded-xl bg-teal-700 px-4 py-2 text-base font-bold text-white hover:bg-teal-800"
        >
          {t('findMoreTutorsBtn')}
        </Link>
      </div>

      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-base font-medium text-rose-800">
          {error}
        </div>
      )}

      {loading ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-slate-600">
          {t('loadingRequests')}
        </div>
      ) : requests.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
            <Send className="h-6 w-6" strokeWidth={1.75} />
          </div>
          <h2 className="mt-4 text-xl font-bold text-slate-900">{t('noRequestsTitle')}</h2>
          <p className="mt-2 text-base text-slate-600">{t('noRequestsDesc')}</p>
          <Link
            to="/student/tutors"
            className="mt-5 inline-flex min-h-[48px] items-center justify-center rounded-xl bg-teal-700 px-6 py-3 text-base font-bold text-white hover:bg-teal-800"
          >
            {t('findATutorBtn')}
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {requests.map((req) => {
            const statusCfg = STATUS_STYLE[req.status] || STATUS_STYLE.pending
            const StatusIcon = statusCfg.Icon
            return (
              <div
                key={req.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h2 className="text-xl font-bold text-slate-900">
                      {req.tutors?.name || 'Tutor'}
                    </h2>
                    <div className="mt-1 flex flex-wrap items-center gap-4 text-base text-slate-600">
                      {req.tutors?.city && (
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="h-4 w-4 text-teal-700" strokeWidth={1.75} />
                          <span>{tCity(req.tutors.city)}</span>
                        </span>
                      )}
                      {req.tutors?.fee && (
                        <span className="inline-flex items-center gap-1 font-semibold text-slate-800">
                          <IndianRupee className="h-4 w-4 text-teal-700" strokeWidth={1.75} />
                          <span>
                            {req.tutors.fee}
                            {t('perMonth')}
                          </span>
                        </span>
                      )}
                    </div>
                  </div>

                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-sm font-bold ${statusCfg.badge}`}
                  >
                    <StatusIcon className="h-4 w-4" strokeWidth={1.75} />
                    <span>{tStatus(req.status)}</span>
                  </span>
                </div>

                {req.tutors?.subjects?.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {req.tutors.subjects.map((subj) => (
                      <span
                        key={subj}
                        className="rounded-full bg-teal-50 px-2.5 py-0.5 text-xs font-semibold text-teal-800"
                      >
                        {tSubject(subj)}
                      </span>
                    ))}
                  </div>
                )}

                {req.career_goal && (
                  <p className="mt-3 text-sm text-slate-600">
                    <span className="font-semibold text-slate-800">{t('careerGoalShared')}</span>{' '}
                    {req.career_goal}
                  </p>
                )}

                {req.status === 'accepted' && (
                  <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-4">
                    <p className="text-sm font-bold uppercase tracking-wide text-emerald-900">
                      {t('tutorContactUnlocked')}
                    </p>
                    {req.contact ? (
                      <div className="mt-2 space-y-1.5 text-base font-medium text-emerald-950">
                        <p className="flex items-center gap-2">
                          <Phone className="h-4 w-4 shrink-0 text-emerald-700" strokeWidth={1.75} />
                          <span>
                            {t('phoneDisplayLabel')} {req.contact.phone}
                          </span>
                        </p>
                        <p className="flex items-center gap-2">
                          <Mail className="h-4 w-4 shrink-0 text-emerald-700" strokeWidth={1.75} />
                          <span>
                            {t('emailDisplayLabel')} {req.contact.email}
                          </span>
                        </p>
                      </div>
                    ) : (
                      <p className="mt-1 text-sm text-emerald-900">{t('contactUnavailable')}</p>
                    )}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}





/*
  FILE: Student requests tracker showing Pending, Accepted, and Rejected tutor requests.
  CONTAINS: MyRequests component displaying request cards, status badges, and unlocked tutor phone and email for accepted requests.
  IMPORTS FROM: react, react-router-dom, lucide-react, ../../components/BackButton, ../../context/AuthContext, ../../i18n/translations, ../../services/api.
  USED BY: src/App.jsx.
*/
