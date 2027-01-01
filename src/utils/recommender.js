import { COURSES } from '../data/courses'

/**
 * Pure rule-based career recommender (no AI/ML).
 * Scores each course by weighted aptitude (80%) + matching interest areas (20%),
 * and returns structured parts + plain-English explanation.
 */
export function recommendCourses({ reasoning = 0, numerical = 0, language = 0, interests = [] }) {
  const topInterests = interests.slice(0, 3)

  const scored = COURSES.map((course) => {
    const aptitudeScore =
      reasoning * course.weights.reasoning +
      numerical * course.weights.numerical +
      language * course.weights.language

    const matchedInterests = topInterests.filter((interest) =>
      course.interests.includes(interest)
    )

    const interestScore =
      matchedInterests.length > 0
        ? Math.min(100, 65 + (matchedInterests.length - 1) * 35)
        : 20

    const matchPercent = Math.round(aptitudeScore * 0.8 + interestScore * 0.2)

    const scoresList = [
      { key: 'skillReasoning', label: 'reasoning', value: reasoning },
      { key: 'skillNumerical', label: 'numerical', value: numerical },
      { key: 'skillLanguage', label: 'language', value: language },
    ].sort((a, b) => b.value - a.value)

    const bestSkill = scoresList[0]
    const secondSkill = scoresList[1]
    const extraSkill =
      secondSkill.value >= 60 ? ` and solid ${secondSkill.label} (${secondSkill.value}%)` : ''

    const interestText =
      matchedInterests.length > 0
        ? ` plus interest in ${matchedInterests.join(' & ')}`
        : ` aligned with ${course.interests.join(' / ')} pathways`

    return {
      ...course,
      matchPercent: Math.max(10, Math.min(99, matchPercent)),
      matchedInterests,
      reasonParts: {
        bestSkillKey: bestSkill.key,
        bestScore: bestSkill.value,
        secondSkillKey: secondSkill.value >= 60 ? secondSkill.key : null,
        secondScore: secondSkill.value,
        hasMatchedInterest: matchedInterests.length > 0,
        interestsToDisplay:
          matchedInterests.length > 0 ? matchedInterests : course.interests,
      },
      reason: `Strong ${bestSkill.label} score (${bestSkill.value}%)${extraSkill}${interestText}.`,
    }
  })

  return scored.sort((a, b) => b.matchPercent - a.matchPercent).slice(0, 3)
}





/*
  FILE: Pure rule-based career recommendation engine with no AI or external calls.
  CONTAINS: recommendCourses function that scores courses by weighted aptitude and interests and returns the top 3 matches with explanations.
  IMPORTS FROM: ../data/courses.
  USED BY: src/pages/student/Test.jsx, src/pages/student/CareerMatch.jsx.
*/
