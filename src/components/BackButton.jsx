import { useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export default function BackButton({ to, onClick }) {
  const navigate = useNavigate()

  function handleClick() {
    if (onClick) {
      onClick()
      return
    }
    if (to) {
      navigate(to)
    } else {
      navigate(-1)
    }
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="Back"
      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 shadow-sm transition hover:bg-slate-100"
    >
      <ArrowLeft className="h-5 w-5" strokeWidth={1.75} />
    </button>
  )
}





/*
  FILE: Round 40px icon-only back button used at the top-left of inner pages.
  CONTAINS: BackButton component navigating to a given route, custom onClick handler, or browser history back.
  IMPORTS FROM: react-router-dom, lucide-react.
  USED BY: src/pages/Login.jsx, src/pages/Register.jsx, src/pages/student/Test.jsx, src/pages/student/Result.jsx, src/pages/student/CareerMatch.jsx, src/pages/student/Roadmap.jsx, src/pages/student/FindTutor.jsx, src/pages/student/MyRequests.jsx, src/pages/admin/TutorApproval.jsx, src/pages/admin/Users.jsx.
*/

