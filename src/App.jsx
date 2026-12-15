import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import ProtectedRoute from './components/ProtectedRoute'
import { AuthProvider } from './context/AuthContext'
import { LanguageProvider, useLanguage } from './i18n/translations'
import Landing from './pages/Landing'
import Login from './pages/Login'
import Register from './pages/Register'
import AdminDashboard from './pages/admin/Dashboard'
import TutorApproval from './pages/admin/TutorApproval'
import Users from './pages/admin/Users'
import CareerMatch from './pages/student/CareerMatch'
import StudentDashboard from './pages/student/Dashboard'
import FindTutor from './pages/student/FindTutor'
import MyRequests from './pages/student/MyRequests'
import Result from './pages/student/Result'
import Roadmap from './pages/student/Roadmap'
import AptitudeTest from './pages/student/Test'
import TutorDashboard from './pages/tutor/Dashboard'

function AppShell() {
  const { lang } = useLanguage()

  const fontStyle =
    lang === 'hi'
      ? { fontFamily: '"Noto Sans Devanagari", system-ui, sans-serif' }
      : lang === 'or'
      ? { fontFamily: '"Noto Sans Oriya", system-ui, sans-serif' }
      : undefined

  return (
    <BrowserRouter>
      <div className="flex min-h-screen flex-col" style={fontStyle}>
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Student Routes */}
            <Route
              path="/student"
              element={
                <ProtectedRoute allowedRole="student">
                  <StudentDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/student/test"
              element={
                <ProtectedRoute allowedRole="student">
                  <AptitudeTest />
                </ProtectedRoute>
              }
            />
            <Route
              path="/student/result"
              element={
                <ProtectedRoute allowedRole="student">
                  <Result />
                </ProtectedRoute>
              }
            />
            <Route
              path="/student/careers"
              element={
                <ProtectedRoute allowedRole="student">
                  <CareerMatch />
                </ProtectedRoute>
              }
            />
            <Route
              path="/student/roadmap"
              element={
                <ProtectedRoute allowedRole="student">
                  <Roadmap />
                </ProtectedRoute>
              }
            />
            <Route
              path="/student/tutors"
              element={
                <ProtectedRoute allowedRole="student">
                  <FindTutor />
                </ProtectedRoute>
              }
            />
            <Route
              path="/student/requests"
              element={
                <ProtectedRoute allowedRole="student">
                  <MyRequests />
                </ProtectedRoute>
              }
            />

            {/* Tutor Routes */}
            <Route
              path="/tutor"
              element={
                <ProtectedRoute allowedRole="tutor">
                  <TutorDashboard />
                </ProtectedRoute>
              }
            />

            {/* Admin Routes */}
            <Route
              path="/admin"
              element={
                <ProtectedRoute allowedRole="admin">
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/approvals"
              element={
                <ProtectedRoute allowedRole="admin">
                  <TutorApproval />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/users"
              element={
                <ProtectedRoute allowedRole="admin">
                  <Users />
                </ProtectedRoute>
              }
            />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <AppShell />
      </AuthProvider>
    </LanguageProvider>
  )
}
