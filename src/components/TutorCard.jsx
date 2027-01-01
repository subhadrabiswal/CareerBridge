import {
  BadgeCheck,
  Building,
  CheckCircle2,
  IndianRupee,
  Layers,
  MapPin,
  Monitor,
  Send,
  Star,
} from 'lucide-react'
import { getDistrictDisplayLabel } from '../data/locations'
import { useLanguage } from '../i18n/translations'

function getModeIcon(mode) {
  if (mode === 'Online') return Monitor
  if (mode === 'Hybrid') return Layers
  return Building
}

export default function TutorCard({
  tutor,
  onSendRequest,
  requestSending = false,
  alreadyRequested = false,
}) {
  const { t, tSubject, tCity } = useLanguage()

  const districtDisplay = getDistrictDisplayLabel(tutor.city, tCity)
  const locationDisplay = tutor.location ? `${tutor.location}, ${districtDisplay}` : districtDisplay
  const classMode = tutor.class_mode || 'Offline'
  const ModeIcon = getModeIcon(classMode)

  return (
    <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-1.5">
              <h3 className="text-lg font-bold text-slate-900">{tutor.name}</h3>
              <BadgeCheck
                className="h-5 w-5 shrink-0 text-teal-700"
                strokeWidth={1.75}
                aria-label="Verified tutor"
              />
            </div>
            <p className="mt-0.5 text-sm font-medium text-teal-800">{tutor.qualification}</p>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-3 py-1 text-sm font-bold text-amber-800 ring-1 ring-amber-200">
            <Star className="h-4 w-4 fill-amber-500 text-amber-500" strokeWidth={1.75} />
            <span>{tutor.rating ? Number(tutor.rating).toFixed(1) : t('ratingNew')}</span>
          </span>
        </div>

        <div className="mt-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-800">
            <ModeIcon className="h-3.5 w-3.5 text-teal-700" strokeWidth={1.75} />
            <span>{t(`mode${classMode}`) !== `mode${classMode}` ? t(`mode${classMode}`) : classMode}</span>
          </span>
        </div>

        <div className="mt-4 space-y-2.5 text-sm text-slate-700">
          <p className="flex items-center gap-2">
            <span className="font-semibold text-slate-900">{t('experienceLabel')}</span>
            <span>
              {tutor.experience || 0}{' '}
              {tutor.experience === 1 ? t('yearSingular') : t('yearPlural')}
            </span>
          </p>
          <p className="flex items-start gap-2">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" strokeWidth={1.75} />
            <span>{locationDisplay}</span>
          </p>
          <p className="flex items-center gap-1.5">
            <IndianRupee className="h-4 w-4 shrink-0 text-teal-700" strokeWidth={1.75} />
            <span className="text-base font-bold text-slate-900">
              {tutor.fee}
              {t('perMonth')}
            </span>
          </p>
        </div>

        <div className="mt-4">
          <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-slate-500">
            {t('subjectsCardLabel')}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {(tutor.subjects || []).map((subject) => (
              <span
                key={subject}
                className="rounded-full bg-teal-50 px-2.5 py-1 text-xs font-semibold text-teal-800"
              >
                {tSubject(subject)}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-3">
          <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-slate-500">
            {t('classesCardLabel')}
          </p>
          <div className="flex flex-wrap gap-1.5">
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
      </div>

      <div className="mt-5 border-t border-slate-100 pt-4">
        <button
          type="button"
          onClick={() => onSendRequest(tutor)}
          disabled={requestSending || alreadyRequested}
          className={`inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-base font-bold transition ${
            alreadyRequested
              ? 'cursor-not-allowed bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200'
              : 'bg-teal-700 text-white hover:bg-teal-800 disabled:opacity-60'
          }`}
        >
          {alreadyRequested ? (
            <>
              <CheckCircle2 className="h-5 w-5" strokeWidth={1.75} />
              <span>{t('requestSentBtn')}</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4" strokeWidth={1.75} />
              <span>{requestSending ? t('sendingBtn') : t('sendRequestBtn')}</span>
            </>
          )}
        </button>
      </div>
    </div>
  )
}





/*
  FILE: Reusable card showing an approved tutor's details, class mode badge, and a Send request button.
  CONTAINS: TutorCard component displaying name, rating, class mode badge, experience, Area/District, monthly fee, subjects, classes, and request action.
  IMPORTS FROM: lucide-react, ../data/locations, ../i18n/translations.
  USED BY: src/pages/student/FindTutor.jsx.
*/
