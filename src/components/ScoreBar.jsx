export default function ScoreBar({ label, score, colorClass = 'bg-teal-600' }) {
  const safeScore = Math.max(0, Math.min(100, Number(score) || 0))

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between text-base font-semibold text-slate-800">
        <span>{label}</span>
        <span className="text-teal-800">{safeScore}%</span>
      </div>
      <div className="h-4 w-full overflow-hidden rounded-full bg-slate-200">
        <div
          className={`h-full rounded-full transition-all duration-500 ${colorClass}`}
          style={{ width: `${safeScore}%` }}
        />
      </div>
    </div>
  )
}






/*
  FILE: Simple CSS div-based progress bar for displaying percentage skill scores.
  CONTAINS: ScoreBar component rendering label, percentage value, and filled bar.
  IMPORTS FROM: None.
  USED BY: src/pages/student/Result.jsx.
*/
