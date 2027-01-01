import { useEffect, useState } from 'react'
import {
  BadgeCheck,
  BookOpen,
  CheckCircle2,
  Clock,
  IndianRupee,
  MapPin,
  XCircle,
} from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { getDistrictDisplayLabel } from '../../data/locations'
import { useLanguage } from '../../i18n/translations'
import { getTutorDashboardData, updateRequestStatus } from '../../services/api'

const STATUS_BANNER = {
  pending: {
    box: 'border-amber-200 bg-amber-50 text-amber-950',
    messageKey: 'tutorBannerPending',
    Icon: Clock,
  },
  approved: {
    box: 'border-emerald-200 bg-emerald-50 text-emerald-950',
    messageKey: 'tutorBannerApproved',
    Icon: BadgeCheck,
  },
  rejected: {
    box: 'border-rose-200 bg-rose-50 text-rose-950',
    messageKey: 'tutorBannerRejected',
    Icon: XCircle,
  },
}

export default function TutorDashboard() {
  const { user } = useAuth()
  const { t, tSubject, tCity, tStatus } = useLanguage()

  const [tutor, setTutor] = useState(null)
  const [requests, setRequests] = useState([])
  const [loading, setLoading] = useState(true)
  const [updatingId, setUpdatingId] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    async function load() {
      if (!user) return
      setLoading(true)
      const { data, error: err } = await getTutorDashboardData(user.id)
      if (!active) return
      if (err) setError(err)
      if (data) {
        setTutor(data.tutor)
        setRequests(data.requests || [])
      }
      setLoading(false)
    }
    load()
    return () => {
      active = false
    }
  }, [user])

  async function handleAction(requestId, status) {
    setError('')
    setUpdatingId(requestId)
    const { data, error: err } = await updateRequestStatus(requestId, status)
    setUpdatingId(null)

    if (err) {
      setError(err)
      return
    }

    setRequests((prev) =>
      prev.map((req) => (req.id === requestId ? { ...req, status: data.status } : req))
    )
  }

  if (loading) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-10 text-center text-slate-600">
        {t('loadingTutorDashboard')}
      </div>
    )
  }

  const tutorStatus = tutor?.status || 'pending'
  const banner = STATUS_BANNER[tutorStatus] || STATUS_BANNER.pending
  const BannerIcon = banner.Icon

  return (
    <div className="mx-auto w-full max-w-7xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
      <div className="flex items-center gap-3 border-b border-slate-200 pb-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
          <BookOpen className="h-6 w-6" strokeWidth={1.75} />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            {t('tutorDashboardTitle')}
          </h1>
          <p className="mt-0.5 text-base text-slate-600">{t('tutorDashboardSubtitle')}</p>
        </div>
      </div>

      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-base font-medium text-rose-800">
          {error}
        </div>
      )}

      {/* Approval Status Banner */}
      {tutor && (
        <div className={`flex items-start gap-3 rounded-2xl border p-5 ${banner.box}`}>
          <BannerIcon className="mt-0.5 h-6 w-6 shrink-0" strokeWidth={1.75} />
          <div>
            <p className="text-lg font-bold">
              {t('profileStatusLabel')} {tStatus(tutorStatus)}
            </p>
            <p className="mt-1 text-base font-medium">{t(banner.messageKey)}</p>
          </div>
        </div>
      )}

      {/* Profile Summary */}
      {tutor && (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-xl font-bold text-slate-900">{t('yourTutorProfileHeading')}</h2>
          <div className="mt-4 grid gap-3 text-base text-slate-700 sm:grid-cols-2">
            <p>
              <span className="font-semibold text-slate-900">{t('nameLabel')}</span> {tutor.name}
            </p>
            <p>
              <span className="font-semibold text-slate-900">{t('qualificationCardLabel')}</span>{' '}
              {tutor.qualification}
            </p>
            <p>
              <span className="font-semibold text-slate-900">{t('experienceLabel')}</span>{' '}
              {tutor.experience}{' '}
              {tutor.experience === 1 ? t('yearSingular') : t('yearPlural')}
            </p>
            <p className="flex items-center gap-1.5">
              <IndianRupee className="h-4 w-4 text-teal-700" strokeWidth={1.75} />
              <span className="font-semibold text-slate-900">{t('monthlyFeeCardLabel')}</span>{' '}
              {tutor.fee}
              {t('perMonth')}
            </p>
            <p className="flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-teal-700" strokeWidth={1.75} />
              <span className="font-semibold text-slate-900">{t('locationCardLabel')}</span>{' '}
              {tutor.location}, {getDistrictDisplayLabel(tutor.city, tCity)}
            </p>
            <p>
              <span className="font-semibold text-slate-900">{t('classModeLabel')}:</span>{' '}
              {t(`mode${tutor.class_mode || 'Offline'}`) !== `mode${tutor.class_mode || 'Offline'}`
                ? t(`mode${tutor.class_mode || 'Offline'}`)
                : tutor.class_mode || 'Offline'}
            </p>
            <p>
              <span className="font-semibold text-slate-900">{t('classesCardLabel')}:</span>{' '}
              {(tutor.classes || []).map((c) => t('classOption', { cls: c })).join(', ')}
            </p>
          </div>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {(tutor.subjects || []).map((subj) => (
              <span
                key={subj}
                className="rounded-full bg-teal-50 px-3 py-1 text-sm font-semibold text-teal-800"
              >
                {tSubject(subj)}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Incoming Requests */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <h2 className="text-xl font-bold text-slate-900">
          {t('incomingRequestsHeading', { count: requests.length })}
        </h2>

        {requests.length === 0 ? (
          <p className="mt-3 text-base text-slate-600">{t('noIncomingRequests')}</p>
        ) : (
          <div className="mt-4 space-y-4">
            {requests.map((req) => (
              <div
                key={req.id}
                className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:flex-row sm:items-center"
              >
                <div className="space-y-1">
                  <p className="text-lg font-bold text-slate-900">{req.student_name}</p>
                  <p className="text-base text-slate-700">
                    {req.student_class ? t('classOption', { cls: req.student_class }) : '—'}
                    {req.career_goal ? ` • ${t('goalLabel')} ${req.career_goal}` : ''}
                  </p>
                  <p className="text-sm font-semibold text-slate-600">
                    {t('statusLabel')}{' '}
                    <span
                      className={
                        req.status === 'accepted'
                          ? 'text-emerald-700'
                          : req.status === 'rejected'
                          ? 'text-rose-700'
                          : 'text-amber-700'
                      }
                    >
                      {tStatus(req.status)}
                    </span>
                  </p>
                </div>

                {req.status === 'pending' ? (
                  <div className="flex gap-2">
                    <button
                      type="button"
                      disabled={updatingId === req.id}
                      onClick={() => handleAction(req.id, 'accepted')}
                      className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-5 py-2 text-base font-bold text-white hover:bg-emerald-700 disabled:opacity-60"
                    >
                      <CheckCircle2 className="h-4 w-4" strokeWidth={1.75} />
                      <span>{updatingId === req.id ? t('savingBtn') : t('acceptBtn')}</span>
                    </button>
                    <button
                      type="button"
                      disabled={updatingId === req.id}
                      onClick={() => handleAction(req.id, 'rejected')}
                      className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl border border-rose-300 bg-white px-5 py-2 text-base font-bold text-rose-700 hover:bg-rose-50 disabled:opacity-60"
                    >
                      <XCircle className="h-4 w-4" strokeWidth={1.75} />
                      <span>{t('rejectBtn')}</span>
                    </button>
                  </div>
                ) : (
                  <span
                    className={`inline-flex items-center gap-1.5 self-start rounded-full px-3.5 py-1 text-sm font-bold sm:self-center ${
                      req.status === 'accepted'
                        ? 'bg-emerald-50 text-emerald-900 ring-1 ring-emerald-200'
                        : 'bg-rose-50 text-rose-900 ring-1 ring-rose-200'
                    }`}
                  >
                    {req.status === 'accepted' ? (
                      <CheckCircle2 className="h-4 w-4" strokeWidth={1.75} />
                    ) : (
                      <XCircle className="h-4 w-4" strokeWidth={1.75} />
                    )}
                    <span>{tStatus(req.status)}</span>
                  </span>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}





/*
  FILE: Tutor dashboard showing profile approval status, summary, and incoming student requests.
  CONTAINS: TutorDashboard component with approval status banner, profile card, and Accept/Reject buttons for student requests.
  IMPORTS FROM: react, lucide-react, ../../context/AuthContext, ../../data/locations, ../../i18n/translations, ../../services/api.
  USED BY: src/App.jsx.
*/
