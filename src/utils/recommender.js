import { CAREER_AREAS } from '../data/aptitude.js'
import { COURSES } from '../data/courses.js'

export function getMark(marks = {}, subject, classLevel) {
  if (!marks) return undefined
  if (Number(classLevel) <= 10 && ['Physics', 'Chemistry', 'Biology'].includes(subject)) {
    return marks.Science
  }
  return marks[subject]
}

export function marksScore(course, marks = {}, classLevel) {
  let weightedSum = 0
  let usedWeight = 0

  Object.entries(course.keySubjects || {}).forEach(([subject, weight]) => {
    const val = getMark(marks, subject, classLevel)
    if (val !== undefined && val !== null && val !== '' && !Number.isNaN(Number(val))) {
      weightedSum += Number(val) * weight
      usedWeight += weight
    }
  })

  if (usedWeight === 0) return null
  return weightedSum / usedWeight
}

export function aptScore(course, result) {
  const details = result?.details || result || {}
  const primaryTrack = details.track
  const secondaryTrack = details.secondaryTrack
  const trackScores = details.trackScores || {}

  if (course.track === primaryTrack) {
    return trackScores[primaryTrack] ?? details.aptitudePct ?? null
  }
  if (secondaryTrack && course.track === secondaryTrack) {
    return trackScores[secondaryTrack] ?? details.aptitudePct ?? null
  }
  return null
}

function getAreaName(areaId) {
  return CAREER_AREAS.find((a) => a.id === areaId)?.name || areaId
}

function computeFit(course, result) {
  const details = result?.details || result || {}
  const classLevel = Number(details.classLevel || 10)
  const marks = details.marks || {}
  const interestAreas = details.interestAreas || result?.interests || []

  const mScore = marksScore(course, marks, classLevel)
  const aScore = aptScore(course, result)

  const primaryArea = interestAreas[0]
  const secondaryArea = interestAreas[1]
  const iScore =
    course.area === primaryArea ? 100 : course.area === secondaryArea ? 70 : 0

  const parts = [
    [mScore, 0.4],
    [aScore, 0.3],
    [iScore, 0.3],
  ]

  let total = 0
  let usedWeight = 0
  parts.forEach(([value, weight]) => {
    if (value !== null && value !== undefined && !Number.isNaN(value)) {
      total += value * weight
      usedWeight += weight
    }
  })

  const fit = usedWeight > 0 ? Math.round(total / usedWeight) : 0
  return { fit, mScore, aScore, iScore }
}

function buildMatchDetails(course, result, computed, allCourses) {
  const details = result?.details || result || {}
  const classLevel = Number(details.classLevel || 10)
  const marks = details.marks || {}
  const { fit, mScore } = computed

  const readiness =
    fit >= 70
      ? 'Strong match'
      : fit >= 55
      ? 'Good match, needs regular effort'
      : 'Possible with preparation'

  // Check key subjects below 50%
  const buildUp = []
  const weakSubjects = []
  Object.keys(course.keySubjects || {}).forEach((subj) => {
    const val = getMark(marks, subj, classLevel)
    if (val !== undefined && Number(val) < 50) {
      buildUp.push(`Build up: ${subj} (now ${Number(val)}%)`)
      weakSubjects.push({ subject: subj, score: Number(val) })
    }
  })

  // Find a same-area skill or diploma alternative if readiness is below Strong match
  let alternative = null
  if (readiness !== 'Strong match') {
    const sameAreaAlt =
      allCourses.find(
        (c) => c.area === course.area && c.id !== course.id && c.level === 'skill'
      ) ||
      allCourses.find(
        (c) => c.area === course.area && c.id !== course.id && c.level === 'diploma'
      )

    if (sameAreaAlt) {
      alternative = {
        id: sameAreaAlt.id,
        name: sameAreaAlt.name,
        level: sameAreaAlt.level,
        about: sameAreaAlt.about,
        about_hi: sameAreaAlt.about_hi,
        about_or: sameAreaAlt.about_or,
      }
    }
  }

  // Build plain-English whyText from real marks and interest
  const areaName = getAreaName(course.area)
  const markEntries = Object.entries(marks)
    .map(([k, v]) => [k, Number(v)])
    .filter(([, v]) => !Number.isNaN(v))
    .sort((a, b) => b[1] - a[1])

  const strongest = markEntries[0]
  let whyText = ''

  if (weakSubjects.length > 0 && strongest) {
    const weak = weakSubjects[0]
    whyText = `You are interested in ${areaName}. Your ${strongest[0]} is ${strongest[1]}% while ${weak.subject} is ${weak.score}%, so we also show practical paths that fit your strengths.`
  } else if (strongest && mScore !== null) {
    whyText = `You are interested in ${areaName}, and your strong ${strongest[0]} (${strongest[1]}%) gives you a great base for ${course.name}.`
  } else {
    whyText = `You are interested in ${areaName}, and ${course.name} offers a clear step-by-step path from your current class.`
  }

  return {
    ...course,
    fit,
    marksScore: mScore !== null ? Math.round(mScore) : null,
    readiness,
    buildUp,
    alternative,
    whyText,
  }
}

export function recommendCourses(result) {
  const details = result?.details || result || {}
  const classLevel = Number(details.classLevel || 10)
  const stream = details.stream || null
  const marks = details.marks || {}
  const interestAreas = details.interestAreas || result?.interests || []

  const eligibleCourses = COURSES.filter((course) => {
    if (classLevel >= 11 && course.needsStream && !course.needsStream.includes(stream)) {
      return false
    }
    return true
  })

  // 1. Top 3 eligible courses from the student's chosen interest areas
  const fromChosen = eligibleCourses
    .filter((course) => interestAreas.includes(course.area))
    .map((course) => ({
      course,
      computed: computeFit(course, result),
    }))
    .sort((a, b) => b.computed.fit - a.computed.fit)
    .slice(0, 3)
    .map(({ course, computed }) =>
      buildMatchDetails(course, result, computed, eligibleCourses)
    )

  // 2. Up to 2 courses from OTHER areas where marksScore >= 70
  const alsoConsider = eligibleCourses
    .filter((course) => !interestAreas.includes(course.area))
    .map((course) => {
      const mScore = marksScore(course, marks, classLevel)
      const computed = computeFit(course, result)
      return { course, mScore, computed }
    })
    .filter(({ mScore }) => mScore !== null && mScore >= 70)
    .sort((a, b) => b.mScore - a.mScore)
    .slice(0, 2)
    .map(({ course, computed }) =>
      buildMatchDetails(course, result, computed, eligibleCourses)
    )

  return {
    yourMatches: fromChosen,
    alsoConsider,
  }
}





/*
  FILE: Rule-based course recommender calculating fit from marks, track skill score, and chosen career areas.
  CONTAINS: getMark, marksScore, aptScore, computeFit, buildMatchDetails, and recommendCourses returning yourMatches and alsoConsider.
  IMPORTS FROM: ../data/aptitude, ../data/courses.
  USED BY: src/pages/student/Test.jsx, src/pages/student/CareerMatch.jsx.
*/
