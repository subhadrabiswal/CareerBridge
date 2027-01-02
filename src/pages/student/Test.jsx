import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Briefcase,
  Building2,
  Check,
  ClipboardList,
  Cpu,
  HelpCircle,
  Landmark,
  Languages,
  Palette,
  Scale,
  Shield,
  Sparkles,
  Stethoscope,
  TrainFront,
  Wheat,
  Wrench,
} from 'lucide-react'
import BackButton from '../../components/BackButton'
import SpeakButton from '../../components/SpeakButton'
import { useAuth } from '../../context/AuthContext'
import { CAREER_AREAS, TRACKS, pickSkillQuestions } from '../../data/aptitude'
import { INTEREST_QUESTIONS } from '../../data/questions'
import { useLanguage } from '../../i18n/translations'
import { saveTestResult } from '../../services/api'
import { recommendCourses } from '../../utils/recommender'

const AREA_ICONS = {
  Cpu,
  Stethoscope,
  BookOpen,
  Landmark,
  TrainFront,
  Building2,
  Shield,
  Briefcase,
  Wheat,
  Palette,
  Scale,
  Wrench,
}

const CLASSES = ['8', '9', '10', '11', '12']
const STREAMS = ['Science', 'Commerce', 'Arts']

function getSubjectsForClass(classLevel, stream) {
  if (Number(classLevel) <= 10) {
    return [
      { key: 'Maths', labelKey: 'Maths' },
      { key: 'Science', labelKey: 'subjScience' },
      { key: 'Social Science', labelKey: 'Social Science' },
      { key: 'English', labelKey: 'English' },
      { key: 'Language', labelKey: 'subjLanguageOdiaHindi' },
    ]
  }
  if (stream === 'Science') {
    return [
      { key: 'Physics', labelKey: 'Physics' },
      { key: 'Chemistry', labelKey: 'Chemistry' },
      { key: 'Maths', labelKey: 'Maths', optional: true },
      { key: 'Biology', labelKey: 'Biology', optional: true },
      { key: 'English', labelKey: 'English' },
    ]
  }
  if (stream === 'Commerce') {
    return [
      { key: 'Accountancy', labelKey: 'subjAccountancy' },
      { key: 'Business Studies', labelKey: 'subjBusinessStudies' },
      { key: 'Economics', labelKey: 'subjEconomics' },
      { key: 'Maths', labelKey: 'Maths', optional: true },
      { key: 'English', labelKey: 'English' },
    ]
  }
  return [
    { key: 'History', labelKey: 'subjHistory' },
    { key: 'Political Science', labelKey: 'subjPoliticalScience' },
    { key: 'Geography', labelKey: 'subjGeography' },
    { key: 'Economics', labelKey: 'subjEconomics' },
    { key: 'English', labelKey: 'English' },
  ]
}

export default function AptitudeTest() {
  const { user, profile } = useAuth()
  const { lang, t, tSubject } = useLanguage()
  const navigate = useNavigate()

  const draftKey = user ? `cb_guidance_draft_${user.id}` : 'cb_guidance_draft'
  const defaultClass = String(profile?.class_level || user?.user_metadata?.class_level || '10')

  const [draft, setDraft] = useState(() => {
    try {
      const saved = sessionStorage.getItem(draftKey)
      if (saved) return JSON.parse(saved)
    } catch {
      // Ignore storage errors
    }
    return {
      step: 'A',
      classLevel: defaultClass,
      stream: Number(defaultClass) >= 11 ? 'Science' : '',
      interestAreas: [],
      marks: {},
      marksSource: 'last_year',
      skillQuestions: [],
      skillIndex: 0,
      skillAnswers: {},
    }
  })

  // Quiz state for "Not sure? Answer 5 quick questions"
  const [showQuiz, setShowQuiz] = useState(false)
  const [quizAnswers, setQuizAnswers] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  // Mirror wizard state in sessionStorage so refresh/Back keeps progress
  useEffect(() => {
    try {
      sessionStorage.setItem(draftKey, JSON.stringify(draft))
    } catch {
      // Ignore storage errors
    }
  }, [draft, draftKey])

  const {
    step,
    classLevel,
    stream,
    interestAreas,
    marks,
    marksSource,
    skillQuestions,
    skillIndex,
    skillAnswers,
  } = draft

  function updateDraft(patch) {
    setDraft((prev) => ({ ...prev, ...patch }))
    setError('')
  }

  function toggleArea(areaId) {
    if (interestAreas.includes(areaId)) {
      updateDraft({ interestAreas: interestAreas.filter((id) => id !== areaId) })
      return
    }
    if (interestAreas.length < 2) {
      updateDraft({ interestAreas: [...interestAreas, areaId] })
    } else {
      // Keep primary and replace secondary
      updateDraft({ interestAreas: [interestAreas[0], areaId] })
    }
  }

  function applyQuizSuggestions() {
    if (Object.keys(quizAnswers).length < INTEREST_QUESTIONS.length) {
      setError(t('pickOptionError'))
      return
    }
    const votes = {}
    INTEREST_QUESTIONS.forEach((q) => {
      const idx = quizAnswers[q.id]
      const areaId = q.options[idx]?.interest
      if (areaId) votes[areaId] = (votes[areaId] || 0) + 1
    })
    const topTwo = Object.entries(votes)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 2)
      .map(([id]) => id)

    updateDraft({ interestAreas: topTwo })
    setShowQuiz(false)
  }

  function handleStepAContinue() {
    if (Number(classLevel) >= 11 && !stream) {
      setError(t('selectStreamError'))
      return
    }
    if (interestAreas.length === 0) {
      setError(t('selectAtLeastOneArea'))
      return
    }
    updateDraft({ step: 'B' })
  }

  function handleMarkChange(subjectKey, rawVal) {
    updateDraft({ marks: { ...marks, [subjectKey]: rawVal } })
  }

  function handleStepBContinue() {
    const subjects = getSubjectsForClass(classLevel, stream)
    const cleanMarks = {}

    for (const s of subjects) {
      const raw = marks[s.key]
      if (raw !== undefined && raw !== null && String(raw).trim() !== '') {
        const num = Number(raw)
        if (Number.isNaN(num) || num < 0 || num > 100) {
          setError(t('marksErrorRange'))
          return
        }
        cleanMarks[s.key] = Math.round(num)
      }
    }

    if (Object.keys(cleanMarks).length < 3) {
      setError(t('marksErrorAtLeast3'))
      return
    }

    const picked = pickSkillQuestions({
      primaryAreaId: interestAreas[0],
      secondaryAreaId: interestAreas[1],
      classLevel,
    })

    updateDraft({
      step: 'C',
      marks: cleanMarks,
      marksSource: marksSource || 'last_year',
      skillQuestions: picked,
      skillIndex: 0,
      skillAnswers: {},
    })
  }

  function handleSkipMarks() {
    const picked = pickSkillQuestions({
      primaryAreaId: interestAreas[0],
      secondaryAreaId: interestAreas[1],
      classLevel,
    })

    updateDraft({
      step: 'C',
      marks: {},
      marksSource: null,
      skillQuestions: picked,
      skillIndex: 0,
      skillAnswers: {},
    })
  }

  function handleSkillSelect(optionIndex) {
    const q = skillQuestions[skillIndex]
    if (!q) return
    updateDraft({
      skillAnswers: { ...skillAnswers, [q.id]: optionIndex },
    })
  }

  function handleSkillBack() {
    if (skillIndex > 0) {
      updateDraft({ skillIndex: skillIndex - 1 })
    } else {
      updateDraft({ step: 'B' })
    }
  }

  async function handleSkillNext() {
    const q = skillQuestions[skillIndex]
    if (!q) return
    if (skillAnswers[q.id] === undefined) {
      setError(t('pickOptionError'))
      return
    }

    if (skillIndex < skillQuestions.length - 1) {
      updateDraft({ skillIndex: skillIndex + 1 })
      return
    }

    // Score the 10 tailored skill-check questions
    const primaryArea = CAREER_AREAS.find((a) => a.id === interestAreas[0])
    const secondaryArea = interestAreas[1]
      ? CAREER_AREAS.find((a) => a.id === interestAreas[1])
      : null

    let totalCorrect = 0
    const trackBuckets = {}
    const topicStats = {}
    const creativeTraits = []

    skillQuestions.forEach((item) => {
      const chosen = skillAnswers[item.id]
      if (!trackBuckets[item.track]) trackBuckets[item.track] = { correct: 0, total: 0 }
      if (!topicStats[item.topic]) topicStats[item.topic] = { correct: 0, total: 0 }

      trackBuckets[item.track].total += 1
      topicStats[item.topic].total += 1

      let isPoint = false
      if (item.track === TRACKS.CREATIVE) {
        isPoint = Boolean(item.creativeIndices?.includes(chosen))
        const trait = item.traits?.[chosen]
        if (trait && isPoint) creativeTraits.push(trait)
      } else {
        isPoint = chosen === item.correctIndex
      }

      if (isPoint) {
        totalCorrect += 1
        trackBuckets[item.track].correct += 1
        topicStats[item.topic].correct += 1
      }
    })

    const aptitudePct = Math.round((totalCorrect / skillQuestions.length) * 100)
    const aptitudeBand =
      aptitudePct >= 70 ? 'Strong' : aptitudePct >= 40 ? 'Developing' : 'Needs practice'

    const trackScores = {}
    Object.entries(trackBuckets).forEach(([tr, counts]) => {
      trackScores[tr] = Math.round((counts.correct / counts.total) * 100)
    })

    const details = {
      classLevel: Number(classLevel),
      stream: Number(classLevel) >= 11 ? stream : null,
      marks,
      marksSource: Object.keys(marks || {}).length > 0 ? marksSource || 'last_year' : null,
      interestAreas,
      track: primaryArea?.track || TRACKS.QUANT,
      secondaryTrack: secondaryArea?.track || null,
      trackScores,
      aptitudePct,
      aptitudeBand,
      topicStats,
      creativeTraits,
    }

    const recommended = recommendCourses({ details, interests: interestAreas })
    const topCourseIds = recommended.yourMatches.map((c) => c.id)

    setSubmitting(true)
    const { error: saveError } = await saveTestResult({
      studentId: user.id,
      interests: interestAreas,
      topCourses: topCourseIds,
      details,
    })
    setSubmitting(false)

    if (saveError) {
      setError(saveError)
      return
    }

    try {
      sessionStorage.removeItem(draftKey)
    } catch {
      // Ignore storage errors
    }
    navigate('/student/result')
  }

  function renderSubjectLabel(subj) {
    if (subj.labelKey.startsWith('subj')) return t(subj.labelKey)
    return tSubject(subj.labelKey)
  }

  const stepHeading =
    step === 'A' ? t('guidanceStepA') : step === 'B' ? t('guidanceStepB') : t('guidanceStepC')

  function handleTopBack() {
    if (step === 'C') {
      handleSkillBack()
    } else if (step === 'B') {
      updateDraft({ step: 'A' })
    } else {
      navigate('/student')
    }
  }

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <div className="mb-4 flex items-center gap-3">
        <BackButton onClick={handleTopBack} />
        <span className="inline-flex items-center gap-2 rounded-full bg-teal-50 px-3.5 py-1 text-sm font-bold text-teal-800">
          <ClipboardList className="h-4 w-4" strokeWidth={1.75} />
          <span>{stepHeading}</span>
        </span>
      </div>

      {/* ================= STEP A: CLASS & INTEREST ================= */}
      {step === 'A' && (
        <div className="space-y-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                className="mb-1.5 block text-base font-semibold text-slate-800"
                htmlFor="wizard-class"
              >
                {t('chooseClassLabel')}
              </label>
              <select
                id="wizard-class"
                value={classLevel}
                onChange={(e) => {
                  const nextClass = e.target.value
                  updateDraft({
                    classLevel: nextClass,
                    stream: Number(nextClass) >= 11 ? stream || 'Science' : '',
                  })
                }}
                className="min-h-[48px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-base font-medium"
              >
                {CLASSES.map((c) => (
                  <option key={c} value={c}>
                    {t('classOption', { cls: c })}
                  </option>
                ))}
              </select>
            </div>

            {Number(classLevel) >= 11 && (
              <div>
                <label
                  className="mb-1.5 block text-base font-semibold text-slate-800"
                  htmlFor="wizard-stream"
                >
                  {t('chooseStreamLabel')}
                </label>
                <select
                  id="wizard-stream"
                  value={stream}
                  onChange={(e) => updateDraft({ stream: e.target.value })}
                  className="min-h-[48px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-base font-medium"
                >
                  {STREAMS.map((s) => (
                    <option key={s} value={s}>
                      {t(`stream${s}`)}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          <div className="border-t border-slate-200 pt-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h1 className="text-xl font-bold text-slate-900 sm:text-2xl">
                  {t('pickInterestsHeading')}
                </h1>
                <p className="mt-0.5 text-sm text-slate-600">{t('pickInterestsHint')}</p>
                <p className="mt-1 text-sm font-medium text-teal-800">{t('stepAHelpTip')}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setShowQuiz((prev) => !prev)
                  setError('')
                }}
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-teal-700 bg-teal-50 px-3.5 py-2 text-sm font-bold text-teal-800 hover:bg-teal-100"
              >
                <HelpCircle className="h-4 w-4" strokeWidth={1.75} />
                <span>{showQuiz ? t('hideQuizLink') : t('notSureQuizLink')}</span>
              </button>
            </div>

            {/* Optional 5-question interest quiz */}
            {showQuiz ? (
              <div className="mt-5 space-y-5 rounded-2xl border border-teal-200 bg-teal-50/40 p-4 sm:p-6">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">{t('quizModalTitle')}</h2>
                  <p className="text-sm text-slate-600">{t('quizModalSubtitle')}</p>
                </div>

                {INTEREST_QUESTIONS.map((q, qIdx) => (
                  <div
                    key={q.id}
                    className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
                  >
                    <p className="text-base font-bold text-slate-900">
                      {qIdx + 1}. {q.question[lang] || q.question.en}
                    </p>
                    <div className="mt-3 grid gap-2 sm:grid-cols-2">
                      {q.options.map((opt, optIdx) => {
                        const selected = quizAnswers[q.id] === optIdx
                        return (
                          <button
                            key={optIdx}
                            type="button"
                            onClick={() => {
                              setQuizAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                              setError('')
                            }}
                            className={`min-h-[48px] rounded-xl border px-3.5 py-2.5 text-left text-sm font-medium transition ${
                              selected
                                ? 'border-teal-700 bg-teal-50 font-bold text-teal-900'
                                : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50'
                            }`}
                          >
                            {opt.label[lang] || opt.label.en}
                          </button>
                        )
                      })}
                    </div>
                  </div>
                ))}

                <button
                  type="button"
                  onClick={applyQuizSuggestions}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-teal-700 px-5 py-2.5 text-base font-bold text-white hover:bg-teal-800"
                >
                  <Sparkles className="h-4 w-4" strokeWidth={1.75} />
                  <span>{t('applyQuizResults')}</span>
                </button>
              </div>
            ) : (
              <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {CAREER_AREAS.map((area) => {
                  const AreaIcon = AREA_ICONS[area.icon] || Cpu
                  const idx = interestAreas.indexOf(area.id)
                  const isSelected = idx !== -1
                  const areaTitle =
                    t(`area_${area.id}_name`) !== `area_${area.id}_name`
                      ? t(`area_${area.id}_name`)
                      : area.name
                  return (
                    <div
                      key={area.id}
                      role="button"
                      tabIndex={0}
                      onClick={() => toggleArea(area.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault()
                          toggleArea(area.id)
                        }
                      }}
                      className={`flex cursor-pointer flex-col justify-between rounded-2xl border-2 p-4 text-left transition ${
                        isSelected
                          ? 'border-teal-700 bg-teal-50/70'
                          : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex w-full items-start justify-between gap-2">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                          <AreaIcon className="h-6 w-6" strokeWidth={1.75} />
                        </div>
                        <div className="flex items-center gap-2">
                          {isSelected && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-teal-700 px-2.5 py-0.5 text-xs font-bold text-white">
                              <Check className="h-3.5 w-3.5" strokeWidth={2} />
                              <span>{idx === 0 ? t('primaryTag') : t('secondaryTag')}</span>
                            </span>
                          )}
                          <SpeakButton text={`${areaTitle}. ${area.examples}`} />
                        </div>
                      </div>
                      <div className="mt-3">
                        <h3 className="text-base font-bold text-slate-900">{areaTitle}</h3>
                        <p className="mt-1 text-sm text-slate-600">{area.examples}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>

          {error && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-sm font-semibold text-rose-800">
              {error}
            </div>
          )}

          <div className="flex justify-end border-t border-slate-200 pt-4">
            <button
              type="button"
              onClick={handleStepAContinue}
              className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-xl bg-teal-700 px-6 py-3 text-base font-bold text-white hover:bg-teal-800 sm:w-auto"
            >
              <span>{t('continueToMarks')}</span>
              <ArrowRight className="h-5 w-5" strokeWidth={1.75} />
            </button>
          </div>
        </div>
      )}

      {/* ================= STEP B: MARKS ================= */}
      {step === 'B' && (
        <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
          <div>
            <h1 className="text-xl font-bold text-slate-900 sm:text-2xl">{t('marksHeading')}</h1>
            <p className="mt-1 text-base text-slate-600">{t('marksIntro')}</p>
            <div className="mt-3 rounded-xl border border-teal-200 bg-teal-50/70 p-3.5 text-sm font-medium text-teal-950">
              {t('marksExampleHelp')}
            </div>
            <p className="mt-2 inline-block rounded-lg bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
              {t('marksheetComingSoon')}
            </p>
          </div>

          <div>
            <p className="mb-2 text-base font-semibold text-slate-800">
              {t('marksSourceQuestion')}
            </p>
            <div className="grid gap-2.5 sm:grid-cols-2">
              {[
                { id: 'last_year', label: t('marksSourceLastYear') },
                { id: 'this_year', label: t('marksSourceThisYear') },
              ].map((opt) => {
                const selected = (marksSource || 'last_year') === opt.id
                return (
                  <label
                    key={opt.id}
                    className={`flex min-h-[48px] cursor-pointer items-center gap-2.5 rounded-xl border-2 px-4 py-2.5 text-sm font-bold transition ${
                      selected
                        ? 'border-teal-700 bg-teal-50 text-teal-900'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <input
                      type="radio"
                      name="marksSource"
                      value={opt.id}
                      checked={selected}
                      onChange={() => updateDraft({ marksSource: opt.id })}
                      className="h-4 w-4 text-teal-700"
                    />
                    <span>{opt.label}</span>
                  </label>
                )
              })}
            </div>
          </div>

          <p className="text-sm font-medium text-teal-800">{t('marksOptionalHint')}</p>

          <div className="grid gap-4 sm:grid-cols-2">
            {getSubjectsForClass(classLevel, stream).map((subj) => (
              <div key={subj.key}>
                <label
                  htmlFor={`mark-${subj.key}`}
                  className="mb-1.5 block text-base font-semibold text-slate-800"
                >
                  {renderSubjectLabel(subj)} (%)
                </label>
                <input
                  id={`mark-${subj.key}`}
                  type="number"
                  min="0"
                  max="100"
                  value={marks[subj.key] ?? ''}
                  onChange={(e) => handleMarkChange(subj.key, e.target.value)}
                  placeholder="0 – 100"
                  className="min-h-[48px] w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-base focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-200"
                />
              </div>
            ))}
          </div>

          {error && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-sm font-semibold text-rose-800">
              {error}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4">
            <button
              type="button"
              onClick={() => updateDraft({ step: 'A' })}
              className="inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-xl border border-slate-300 px-5 py-2.5 text-base font-bold text-slate-700 hover:bg-slate-50"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
              <span>{t('backBtn')}</span>
            </button>
            <div className="flex flex-1 flex-wrap justify-end gap-2.5 sm:flex-initial">
              <button
                type="button"
                onClick={handleSkipMarks}
                className="inline-flex min-h-[50px] items-center justify-center rounded-xl border-2 border-slate-300 bg-white px-5 py-3 text-base font-bold text-slate-700 hover:bg-slate-50"
              >
                {t('skipForNowBtn')}
              </button>
              <button
                type="button"
                onClick={handleStepBContinue}
                className="inline-flex min-h-[50px] flex-1 items-center justify-center gap-2 rounded-xl bg-teal-700 px-6 py-3 text-base font-bold text-white hover:bg-teal-800 sm:flex-initial"
              >
                <span>{t('continueToSkillCheck')}</span>
                <ArrowRight className="h-5 w-5" strokeWidth={1.75} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= STEP C: TAILORED SKILL CHECK ================= */}
      {step === 'C' && skillQuestions.length > 0 && (
        <div className="space-y-4">
          <div className="rounded-xl border border-teal-200 bg-teal-50 px-4 py-3 text-sm font-medium text-teal-900">
            <p className="font-bold">{t('skillCheckBanner')}</p>
            <p className="mt-0.5 text-teal-800">{t('skillCheckHelpTip')}</p>
          </div>

          {lang !== 'en' && (
            <div className="flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-2 text-sm font-medium text-amber-900">
              <Languages className="h-4 w-4 shrink-0" strokeWidth={1.75} />
              <span>{t('testQuestionsInEnglish')}</span>
            </div>
          )}

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
            <div className="flex items-center justify-between text-sm font-bold text-slate-600">
              <span>
                {t('questionOf', { current: skillIndex + 1, total: skillQuestions.length })}
              </span>
              <span className="text-teal-800">
                {Math.round(((skillIndex + 1) / skillQuestions.length) * 100)}%
              </span>
            </div>

            <div className="mt-2 h-3 w-full overflow-hidden rounded-full bg-slate-200">
              <div
                className="h-full rounded-full bg-teal-700 transition-all duration-300"
                style={{
                  width: `${Math.round(((skillIndex + 1) / skillQuestions.length) * 100)}%`,
                }}
              />
            </div>

            <div className="mt-4 flex items-start justify-between gap-3">
              <div>
                <p className="inline-block rounded-full bg-teal-50 px-3 py-1 text-sm font-bold text-teal-800">
                  {skillQuestions[skillIndex].topic}
                </p>

                <h1 className="mt-3 text-xl font-bold leading-snug text-slate-900 sm:text-2xl">
                  {skillQuestions[skillIndex].question}
                </h1>
              </div>

              <SpeakButton
                text={`${skillQuestions[skillIndex].question}. ${skillQuestions[skillIndex].options
                  .map((opt, idx) => `${String.fromCharCode(65 + idx)}: ${opt}`)
                  .join('. ')}`}
              />
            </div>

            <div className="mt-6 space-y-3">
              {skillQuestions[skillIndex].options.map((opt, idx) => {
                const isSelected = skillAnswers[skillQuestions[skillIndex].id] === idx
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleSkillSelect(idx)}
                    className={`flex min-h-[54px] w-full items-center gap-3 rounded-xl border-2 px-4 py-3 text-left text-base font-medium transition ${
                      isSelected
                        ? 'border-teal-700 bg-teal-50 text-teal-950'
                        : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50'
                    }`}
                  >
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-sm font-bold ${
                        isSelected
                          ? 'border-teal-700 bg-teal-700 text-white'
                          : 'border-slate-300 text-slate-600'
                      }`}
                    >
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span>{opt}</span>
                  </button>
                )
              })}
            </div>

            {error && (
              <div className="mt-4 rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm font-semibold text-rose-800">
                {error}
              </div>
            )}

            <div className="mt-7 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={handleSkillBack}
                disabled={submitting}
                className="inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-xl border border-slate-300 px-5 py-2.5 text-base font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
              >
                <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
                <span>{t('backBtn')}</span>
              </button>

              <button
                type="button"
                onClick={handleSkillNext}
                disabled={submitting}
                className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl bg-teal-700 px-6 py-2.5 text-base font-bold text-white hover:bg-teal-800 disabled:opacity-60 sm:flex-initial"
              >
                <span>
                  {submitting
                    ? t('savingResults')
                    : skillIndex === skillQuestions.length - 1
                    ? t('finishSeeMyResult')
                    : t('nextBtn')}
                </span>
                {!submitting && <ArrowRight className="h-4 w-4" strokeWidth={1.75} />}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}





/*
  FILE: 3-step student guidance wizard replacing the old 20-question test (Class & Interest, Marks, Tailored Skill Check).
  CONTAINS: AptitudeTest component with sessionStorage draft sync, 12 career area cards, 5-question interest quiz, marks form, and 10-question skill check.
  IMPORTS FROM: react, react-router-dom, lucide-react, ../../components/BackButton, ../../components/SpeakButton, ../../context/AuthContext, ../../data/aptitude, ../../data/questions, ../../i18n/translations, ../../services/api, ../../utils/recommender.
  USED BY: src/App.jsx.
*/
