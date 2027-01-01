import { createContext, useContext, useEffect, useState } from 'react'
import { getProfile, getSession, logoutUser, onAuthStateChange } from '../services/api'

const AuthContext = createContext(null)

// Retry briefly in case the DB trigger takes a moment to create the profile row after sign-up
async function loadProfileWithRetry(userId, retries = 3) {
  for (let i = 0; i < retries; i++) {
    const { data, error } = await getProfile(userId)
    if (data) return data
    if (i < retries - 1) {
      await new Promise((resolve) => setTimeout(resolve, 350))
    } else if (error) {
      return null
    }
  }
  return null
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true

    async function initSession() {
      setLoading(true)
      const { data: session } = await getSession()
      if (!active) return

      const currentUser = session?.user || null
      setUser(currentUser)

      if (currentUser) {
        const prof = await loadProfileWithRetry(currentUser.id)
        if (active) setProfile(prof)
      } else {
        setProfile(null)
      }
      if (active) setLoading(false)
    }

    initSession()

    const unsubscribe = onAuthStateChange(async (_event, session) => {
      if (!active) return
      const currentUser = session?.user || null
      setUser(currentUser)

      if (currentUser) {
        setLoading(true)
        const prof = await loadProfileWithRetry(currentUser.id)
        if (active) {
          setProfile(prof)
          setLoading(false)
        }
      } else {
        setProfile(null)
        setLoading(false)
      }
    })

    return () => {
      active = false
      unsubscribe()
    }
  }, [])

  async function logout() {
    await logoutUser()
    setUser(null)
    setProfile(null)
  }

  return (
    <AuthContext.Provider value={{ user, profile, loading, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}






/*
  FILE: React context managing the signed-in user session, profile, and logout state.
  CONTAINS: AuthProvider, loadProfileWithRetry helper, useAuth hook, and auth state listener.
  IMPORTS FROM: react, ../services/api.
  USED BY: src/App.jsx, src/components/Navbar.jsx, src/components/ProtectedRoute.jsx, src/pages/Landing.jsx, src/pages/Login.jsx, src/pages/student/Dashboard.jsx, src/pages/student/Test.jsx, src/pages/student/Result.jsx, src/pages/student/CareerMatch.jsx, src/pages/student/Roadmap.jsx, src/pages/student/FindTutor.jsx, src/pages/student/MyRequests.jsx, src/pages/tutor/Dashboard.jsx.
*/
