import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useLanguage } from '../i18n/translations'

function roleHomePath(role) {
  if (role === 'student') return '/student'
  if (role === 'tutor') return '/tutor'
  if (role === 'admin') return '/admin'
  return '/login'
}

export default function ProtectedRoute({ allowedRole, children }) {
  const { user, profile, loading } = useAuth()
  const { t } = useLanguage()

  if (loading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center px-4">
        <div className="text-center">
          <div className="mx-auto mb-3 h-10 w-10 animate-spin rounded-full border-4 border-teal-200 border-t-teal-700" />
          <p className="text-base font-medium text-slate-600">{t('loadingAccount')}</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return <Navigate to="/login" replace />
  }

  const role = profile?.role || user.user_metadata?.role
  if (allowedRole && role !== allowedRole) {
    return <Navigate to={roleHomePath(role)} replace />
  }

  return children
}





/*
  FILE: Route guard component that restricts pages by login state and user role.
  CONTAINS: roleHomePath helper and ProtectedRoute component with loading spinner and redirects.
  IMPORTS FROM: react-router-dom, ../context/AuthContext, ../i18n/translations.
  USED BY: src/App.jsx.
*/
