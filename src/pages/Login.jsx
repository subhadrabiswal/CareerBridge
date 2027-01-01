import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { LogIn, ShieldCheck } from 'lucide-react'
import BackButton from '../components/BackButton'
import { useAuth } from '../context/AuthContext'
import { useLanguage } from '../i18n/translations'
import { loginUser } from '../services/api'

export default function Login() {
  const { user, profile } = useAuth()
  const { t } = useLanguage()
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!user) return
    const role = profile?.role || user.user_metadata?.role
    if (role === 'student') navigate('/student', { replace: true })
    else if (role === 'tutor') navigate('/tutor', { replace: true })
    else if (role === 'admin') navigate('/admin', { replace: true })
  }, [user, profile, navigate])

  function fillAdminDemo() {
    setEmail('admin@careerbridge.demo')
    setPassword('Admin@123')
    setError('')
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')

    if (!email.trim() || !password) {
      setError(t('loginErrorEmpty'))
      return
    }

    setSubmitting(true)
    const { error: loginError } = await loginUser({ email: email.trim(), password })
    setSubmitting(false)

    if (loginError) {
      setError(loginError)
    }
  }

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <div className="mb-4">
        <BackButton to="/" />
      </div>
      <div className="mx-auto max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
            <LogIn className="h-6 w-6" strokeWidth={1.75} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">{t('loginTitle')}</h1>
            <p className="text-base text-slate-600">{t('loginSubtitle')}</p>
          </div>
        </div>

        {/* Admin Demo Box */}
        <div className="mt-5 flex items-center justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-sm text-amber-950">
          <div className="flex items-start gap-2.5">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-amber-800" strokeWidth={1.75} />
            <div>
              <p className="font-bold">{t('adminDemoLabel')}</p>
              <p className="break-all">admin@careerbridge.demo / Admin@123</p>
            </div>
          </div>
          <button
            type="button"
            onClick={fillAdminDemo}
            className="min-h-[40px] shrink-0 rounded-lg bg-amber-400 px-3.5 py-1.5 text-sm font-bold text-slate-900 hover:bg-amber-300"
          >
            {t('fillBtn')}
          </button>
        </div>

        <p className="mt-3 rounded-xl border border-teal-100 bg-teal-50 p-3 text-sm text-teal-900">
          {t('reviewerHintPrefix')}{' '}
          <Link to="/register" className="font-bold underline">
            {t('reviewerHintLink')}
          </Link>{' '}
          {t('reviewerHintSuffix')}
        </p>

        {error && (
          <div className="mt-4 rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-sm font-medium text-rose-800">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label className="mb-1.5 block text-base font-semibold text-slate-800" htmlFor="email">
              {t('emailLabel')}
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t('emailPlaceholder')}
              className="min-h-[48px] w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-base focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-200"
              required
            />
          </div>

          <div>
            <label className="mb-1.5 block text-base font-semibold text-slate-800" htmlFor="password">
              {t('passwordLabel')}
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={t('passwordPlaceholder')}
              className="min-h-[48px] w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-base focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-200"
              required
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-xl bg-teal-700 px-4 py-3 text-base font-bold text-white hover:bg-teal-800 disabled:opacity-60"
          >
            <LogIn className="h-5 w-5" strokeWidth={1.75} />
            <span>{submitting ? t('signingIn') : t('navLogin')}</span>
          </button>
        </form>

        <p className="mt-5 text-center text-base text-slate-600">
          {t('newToApp')}{' '}
          <Link to="/register" className="font-bold text-teal-700 hover:underline">
            {t('navRegister')}
          </Link>
        </p>
      </div>
    </div>
  )
}





/*
  FILE: Login page for Student, Tutor, and Admin accounts.
  CONTAINS: Login component with email/password form, Admin demo Fill button, role-based redirect, and error banner.
  IMPORTS FROM: react, react-router-dom, lucide-react, ../components/BackButton, ../context/AuthContext, ../i18n/translations, ../services/api.
  USED BY: src/App.jsx.
*/
