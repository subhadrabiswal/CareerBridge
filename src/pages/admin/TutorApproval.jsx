import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowLeft,
  CheckCircle2,
  IndianRupee,
  MapPin,
  ShieldCheck,
  XCircle,
} from 'lucide-react'
import { useLanguage } from '../../i18n/translations'
import { getPendingTutors, updateTutorStatus } from '../../services/api'

export default function TutorApproval() {
  const { t, tSubject, tCity, tStatus } = useLanguage()
  const [tutors, setTutors] = useState([])
  const [loading, setLoading] = useState(true)
  const [updatingId, setUpdatingId] = useState(null)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  useEffect(() => {
    let active = true
    async function load() {
      setLoading(true)
      const { data, error: err } = await getPendingTutors()
      if (!active) return
      if (err) setError(err)
      setTutors(data || [])
      setLoading(false)
    }
    load()
    return () => {
      active = false
    }
  }, [])

  async function handleDecision(tutor, status) {
    setError('')
    setNotice('')
    setUpdatingId(tutor.id)

    const { error: err } = await updateTutorStatus(tutor.id, status)
    setUpdatingId(null)

    if (err) {
      setError(err)
      return
    }

    setTutors((prev) => prev.filter((item) => item.id !== tutor.id))
    setNotice(t('tutorDecisionNotice', { name: tutor.name, status: tStatus(status) }))
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-6 sm:py-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
            <ShieldCheck className="h-6 w-6" strokeWidth={1.75} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
              {t('tutorApprovalTitle')}
            </h1>
            <p className="mt-0.5 text-base text-slate-600">{t('tutorApprovalSubtitle')}</p>
          </div>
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

      {notice && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-base font-medium text-emerald-900">
          {notice}
        </div>
      )}

      {loading ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-slate-600">
          {t('loadingPendingTutors')}
        </div>
      ) : tutors.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
          <p className="text-xl font-bold text-slate-900">{t('noPendingTutorsTitle')}</p>
          <p className="mt-1 text-base text-slate-600">{t('noPendingTutorsDesc')}</p>
        </div>
      ) : (
        <div className="space-y-4">
          {tutors.map((tutor) => (
            <div
              key={tutor.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
            >
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div className="space-y-2">
                  <h2 className="text-xl font-bold text-slate-900">{tutor.name}</h2>
                  <p className="flex flex-wrap items-center gap-2 text-base font-medium text-teal-800">
                    <span>{tutor.qualification}</span>
                    <span>•</span>
                    <span>
                      {tutor.experience}{' '}
                      {tutor.experience === 1 ? t('yearSingular') : t('yearPlural')}
                    </span>
                    <span>•</span>
                    <span className="inline-flex items-center gap-0.5">
                      <IndianRupee className="h-4 w-4" strokeWidth={1.75} />
                      {tutor.fee}
                      {t('perMonth')}
                    </span>
                  </p>
                  <p className="flex items-center gap-1.5 text-base text-slate-700">
                    <MapPin className="h-4 w-4 shrink-0 text-teal-700" strokeWidth={1.75} />
                    <span>
                      {tutor.location}, {tCity(tutor.city)}
                    </span>
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {(tutor.subjects || []).map((subj) => (
                      <span
                        key={subj}
                        className="rounded-full bg-teal-50 px-2.5 py-0.5 text-xs font-semibold text-teal-800"
                      >
                        {tSubject(subj)}
                      </span>
                    ))}
                    {(tutor.classes || []).map((cls) => (
                      <span
                        key={cls}
                        className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-xs font-semibold text-slate-700"
                      >
                        {t('classOption', { cls })}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex gap-2 sm:shrink-0">
                  <button
                    type="button"
                    disabled={updatingId === tutor.id}
                    onClick={() => handleDecision(tutor, 'approved')}
                    className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-5 py-2.5 text-base font-bold text-white hover:bg-emerald-700 disabled:opacity-60 sm:flex-initial"
                  >
                    <CheckCircle2 className="h-4 w-4" strokeWidth={1.75} />
                    <span>{updatingId === tutor.id ? t('updatingBtn') : t('approveBtn')}</span>
                  </button>
                  <button
                    type="button"
                    disabled={updatingId === tutor.id}
                    onClick={() => handleDecision(tutor, 'rejected')}
                    className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-1.5 rounded-xl border border-rose-300 bg-white px-5 py-2.5 text-base font-bold text-rose-700 hover:bg-rose-50 disabled:opacity-60 sm:flex-initial"
                  >
                    <XCircle className="h-4 w-4" strokeWidth={1.75} />
                    <span>{t('rejectBtn')}</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}





/*
  FILE: Admin tutor verification queue for approving or rejecting pending tutor accounts.
  CONTAINS: TutorApproval component listing pending tutors with qualification, fee, location, subjects, and Approve/Reject buttons.
  IMPORTS FROM: react, react-router-dom, lucide-react, ../../i18n/translations, ../../services/api.
  USED BY: src/App.jsx.
*/
