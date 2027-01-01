import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Compass, LogOut, Menu, X } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useLanguage } from '../i18n/translations'
import LanguageSwitcher from './LanguageSwitcher'

export default function Navbar() {
  const { user, profile, logout } = useAuth()
  const { t } = useLanguage()
  const location = useLocation()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)

  const isLanding = location.pathname === '/'
  const role = profile?.role || user?.user_metadata?.role

  async function handleLogout() {
    await logout()
    setMenuOpen(false)
    navigate('/login')
  }

  function linkClass(path) {
    const active = location.pathname === path
    return `block rounded-lg px-3 py-2 text-base font-medium transition ${
      active
        ? 'bg-teal-50 text-teal-800'
        : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
    }`
  }

  const navLinks = !user
    ? isLanding
      ? []
      : [
          { to: '/', label: t('navHome') },
          { to: '/login', label: t('navLogin') },
          { to: '/register', label: t('navRegister') },
        ]
    : role === 'student'
    ? [
        { to: '/student', label: t('navDashboard') },
        { to: '/student/tutors', label: t('navFindTutor') },
        { to: '/student/requests', label: t('navMyRequests') },
      ]
    : role === 'tutor'
    ? [{ to: '/tutor', label: t('navDashboard') }]
    : role === 'admin'
    ? [
        { to: '/admin', label: t('navDashboard') },
        { to: '/admin/approvals', label: t('navApprovals') },
        { to: '/admin/users', label: t('navUsers') },
      ]
    : []

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          to={user ? (role === 'student' ? '/student' : role === 'tutor' ? '/tutor' : '/admin') : '/'}
          className="flex items-center gap-2.5 text-teal-800"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
            <Compass className="h-5 w-5" strokeWidth={1.75} />
          </span>
          <span className="text-lg font-bold tracking-tight text-slate-900">{t('brandName')}</span>
        </Link>

        {/* Desktop links */}
        {navLinks.length > 0 && (
          <nav className="hidden items-center gap-1.5 md:flex">
            {navLinks.map((item) => (
              <Link key={item.to} to={item.to} className={linkClass(item.to)}>
                {item.label}
              </Link>
            ))}
          </nav>
        )}

        <div className="flex items-center gap-2">
          <LanguageSwitcher />

          {user && (
            <button
              type="button"
              onClick={handleLogout}
              className="hidden min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-semibold text-slate-700 hover:bg-slate-100 md:inline-flex"
            >
              <LogOut className="h-4 w-4" strokeWidth={1.75} />
              <span>{t('navLogout')}</span>
            </button>
          )}

          {/* Mobile menu button */}
          {(navLinks.length > 0 || user) && (
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="inline-flex min-h-[42px] min-w-[42px] items-center justify-center rounded-lg border border-slate-300 text-slate-700 md:hidden"
              aria-label="Toggle menu"
            >
              {menuOpen ? (
                <X className="h-5 w-5" strokeWidth={1.75} />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={1.75} />
              )}
            </button>
          )}
        </div>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (navLinks.length > 0 || user) && (
        <div className="border-t border-slate-200 bg-white px-4 py-3 md:hidden">
          <div className="flex flex-col gap-1">
            {navLinks.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMenuOpen(false)}
                className={linkClass(item.to)}
              >
                {item.label}
              </Link>
            ))}
            {user && (
              <button
                type="button"
                onClick={handleLogout}
                className="mt-2 inline-flex min-h-[44px] w-full items-center gap-2 rounded-lg border border-slate-300 px-3 py-2 text-left text-base font-semibold text-rose-700 hover:bg-rose-50"
              >
                <LogOut className="h-4 w-4" strokeWidth={1.75} />
                <span>{t('navLogout')}</span>
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  )
}





/*
  FILE: Top navigation bar with brand link, role-based links, language switcher, and logout button.
  CONTAINS: Navbar component with desktop/mobile menus and landing-page link hiding.
  IMPORTS FROM: react, react-router-dom, lucide-react, ../context/AuthContext, ../i18n/translations, ./LanguageSwitcher.
  USED BY: src/App.jsx.
*/
