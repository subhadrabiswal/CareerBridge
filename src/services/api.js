import { supabase } from '../lib/supabase'

// Convert raw Supabase errors into clear, friendly messages for users
function friendlyError(error, fallback = 'Something went wrong. Please try again.') {
  if (!error) return null
  const msg = (error.message || '').toLowerCase()

  if (error.code === '23505' || msg.includes('duplicate') || msg.includes('unique')) {
    return 'This record already exists.'
  }
  if (msg.includes('invalid login credentials')) {
    return 'Incorrect email or password. Please check and try again.'
  }
  if (msg.includes('user already registered')) {
    return 'An account with this email already exists. Please log in instead.'
  }
  if (msg.includes('password should be at least')) {
    return 'Password must be at least 6 characters long.'
  }
  if (msg.includes('email not confirmed')) {
    return 'Please confirm your email address before logging in.'
  }
  if (msg.includes('failed to fetch') || msg.includes('network')) {
    return 'Network error. Please check your internet connection.'
  }

  return error.message || fallback
}

// ---------- AUTH & PROFILE ----------

export async function getSession() {
  try {
    const { data, error } = await supabase.auth.getSession()
    if (error) return { data: null, error: friendlyError(error) }
    return { data: data.session, error: null }
  } catch (err) {
    return { data: null, error: friendlyError(err) }
  }
}

export function onAuthStateChange(callback) {
  const { data } = supabase.auth.onAuthStateChange((event, session) => {
    callback(event, session)
  })
  return () => data.subscription.unsubscribe()
}

export async function getProfile(userId) {
  try {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single()

    if (error) return { data: null, error: friendlyError(error, 'Could not load your profile.') }
    return { data, error: null }
  } catch (err) {
    return { data: null, error: friendlyError(err, 'Could not load your profile.') }
  }
}

export async function loginUser({ email, password }) {
  try {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) return { data: null, error: friendlyError(error) }
    return { data, error: null }
  } catch (err) {
    return { data: null, error: friendlyError(err) }
  }
}

export async function logoutUser() {
  try {
    const { error } = await supabase.auth.signOut()
    if (error) return { error: friendlyError(error) }
    return { error: null }
  } catch (err) {
    return { error: friendlyError(err) }
  }
}

export async function registerStudent({ name, email, password, classLevel }) {
  try {
    // Role and class_level go into metadata; DB trigger inserts the profiles row
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { name, role: 'student', class_level: String(classLevel) },
      },
    })
    if (error) return { data: null, error: friendlyError(error) }
    return { data, error: null }
  } catch (err) {
    return { data: null, error: friendlyError(err) }
  }
}

export async function registerTutor({
  name,
  email,
  password,
  phone,
  qualification,
  experience,
  subjects,
  classes,
  fee,
  city,
  location,
  classMode,
}) {
  try {
    // Step 1: Create auth account (trigger creates profiles row)
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { name, role: 'tutor' },
      },
    })
    if (error) return { data: null, error: friendlyError(error) }
    if (!data?.user) {
      return { data: null, error: 'Could not create tutor account. Please try again.' }
    }

    // Step 2: Insert tutor details
    const { data: tutorRow, error: tutorError } = await supabase
      .from('tutors')
      .insert({
        user_id: data.user.id,
        name,
        qualification,
        experience: Number(experience) || 0,
        subjects,
        classes,
        fee: Number(fee) || 0,
        city,
        location,
        class_mode: classMode,
      })
      .select()
      .single()

    if (tutorError) {
      return { data: null, error: friendlyError(tutorError, 'Account created, but saving tutor profile failed.') }
    }

    // Step 3: Insert private contact details
    const { error: contactError } = await supabase
      .from('tutor_contacts')
      .insert({ tutor_id: tutorRow.id, phone, email })

    if (contactError) {
      return { data: null, error: friendlyError(contactError, 'Tutor saved, but saving contact info failed.') }
    }

    return { data: { user: data.user, tutor: tutorRow }, error: null }
  } catch (err) {
    return { data: null, error: friendlyError(err) }
  }
}

// ---------- STUDENT: TEST RESULTS ----------

export async function saveTestResult({ studentId, interests, topCourses, details }) {
  try {
    const { data, error } = await supabase
      .from('test_results')
      .insert({
        student_id: studentId,
        reasoning: null,
        numerical: null,
        language: null,
        interests,
        top_courses: topCourses,
        details,
      })
      .select()
      .single()

    if (error) return { data: null, error: friendlyError(error, 'Could not save your test results.') }
    return { data, error: null }
  } catch (err) {
    return { data: null, error: friendlyError(err, 'Could not save your test results.') }
  }
}

export async function getLatestTestResult(studentId) {
  try {
    const { data, error } = await supabase
      .from('test_results')
      .select('*')
      .eq('student_id', studentId)
      .order('created_at', { ascending: false })
      .limit(1)

    if (error) return { data: null, error: friendlyError(error, 'Could not load your test results.') }
    const latest = data?.[0] || null
    // Old rows without details are treated as not done so the student takes the new guidance wizard
    if (!latest || !latest.details) return { data: null, error: null }
    return { data: latest, error: null }
  } catch (err) {
    return { data: null, error: friendlyError(err, 'Could not load your test results.') }
  }
}

// ---------- STUDENT: TUTOR SEARCH & REQUESTS ----------

export async function searchApprovedTutors({
  district = '',
  area = '',
  subject = '',
  classLevel = '',
  mode = '',
  sort = 'rating',
} = {}) {
  try {
    let q = supabase.from('tutors').select('*').eq('status', 'approved')

    if (district) q = q.eq('city', district)
    if (area) q = q.eq('location', area)
    if (subject) q = q.contains('subjects', [subject])
    if (classLevel) q = q.contains('classes', [String(classLevel)])
    if (mode) q = q.eq('class_mode', mode)

    q = sort === 'fee'
      ? q.order('fee', { ascending: true })
      : q.order('rating', { ascending: false })

    const { data, error } = await q
    if (error) return { data: [], error: friendlyError(error, 'Could not search tutors.') }

    // Extra safety filter in code as well as DB policy
    const approved = (data || []).filter((t) => t.status === 'approved')
    return { data: approved, error: null }
  } catch (err) {
    return { data: [], error: friendlyError(err, 'Could not search tutors.') }
  }
}

export async function sendTutorRequest({ tutorId, studentId, studentName, studentClass, careerGoal }) {
  try {
    const { data, error } = await supabase
      .from('requests')
      .insert({
        tutor_id: tutorId,
        student_id: studentId,
        student_name: studentName,
        student_class: String(studentClass || ''),
        career_goal: careerGoal || '',
      })
      .select()
      .single()

    if (error) {
      const msg = (error.message || '').toLowerCase()
      if (error.code === '23505' || msg.includes('duplicate') || msg.includes('unique')) {
        return { data: null, error: 'You already sent a request to this tutor' }
      }
      return { data: null, error: friendlyError(error, 'Could not send request.') }
    }

    return { data, error: null }
  } catch (err) {
    return { data: null, error: friendlyError(err, 'Could not send request.') }
  }
}

export async function getStudentRequests(studentId) {
  try {
    const { data, error } = await supabase
      .from('requests')
      .select('*, tutors(name, city, subjects, fee)')
      .eq('student_id', studentId)
      .order('created_at', { ascending: false })

    if (error) return { data: [], error: friendlyError(error, 'Could not load your requests.') }

    const requests = data || []
    const acceptedTutorIds = requests
      .filter((r) => r.status === 'accepted')
      .map((r) => r.tutor_id)

    let contactsByTutorId = {}
    if (acceptedTutorIds.length > 0) {
      const { data: contacts, error: contactError } = await supabase
        .from('tutor_contacts')
        .select('*')
        .in('tutor_id', acceptedTutorIds)

      if (!contactError && contacts) {
        contactsByTutorId = contacts.reduce((acc, c) => {
          acc[c.tutor_id] = c
          return acc
        }, {})
      }
    }

    const enriched = requests.map((req) => ({
      ...req,
      contact: req.status === 'accepted' ? contactsByTutorId[req.tutor_id] || null : null,
    }))

    return { data: enriched, error: null }
  } catch (err) {
    return { data: [], error: friendlyError(err, 'Could not load your requests.') }
  }
}

// ---------- TUTOR: DASHBOARD & REQUEST ACTIONS ----------

export async function getTutorDashboardData(userId) {
  try {
    const { data: tutor, error: tutorError } = await supabase
      .from('tutors')
      .select('*')
      .eq('user_id', userId)
      .single()

    if (tutorError) {
      return { data: null, error: friendlyError(tutorError, 'Could not load tutor profile.') }
    }

    const { data: requests, error: reqError } = await supabase
      .from('requests')
      .select('*')
      .eq('tutor_id', tutor.id)
      .order('created_at', { ascending: false })

    if (reqError) {
      return { data: { tutor, requests: [] }, error: friendlyError(reqError, 'Could not load student requests.') }
    }

    return { data: { tutor, requests: requests || [] }, error: null }
  } catch (err) {
    return { data: null, error: friendlyError(err, 'Could not load tutor dashboard.') }
  }
}

export async function updateRequestStatus(requestId, status) {
  try {
    const { data, error } = await supabase
      .from('requests')
      .update({ status })
      .eq('id', requestId)
      .select()
      .single()

    if (error) return { data: null, error: friendlyError(error, 'Could not update request status.') }
    return { data, error: null }
  } catch (err) {
    return { data: null, error: friendlyError(err, 'Could not update request status.') }
  }
}

// ---------- ADMIN: COUNTS, APPROVALS & USERS ----------

export async function getAdminStats() {
  try {
    const [studentsRes, tutorsRes, pendingRes, requestsRes] = await Promise.all([
      supabase.from('profiles').select('*', { count: 'exact', head: true }).eq('role', 'student'),
      supabase.from('profiles').select('*', { count: 'exact', head: true }).eq('role', 'tutor'),
      supabase.from('tutors').select('*', { count: 'exact', head: true }).eq('status', 'pending'),
      supabase.from('requests').select('*', { count: 'exact', head: true }),
    ])

    const firstError = studentsRes.error || tutorsRes.error || pendingRes.error || requestsRes.error
    if (firstError) {
      return { data: null, error: friendlyError(firstError, 'Could not load admin counts.') }
    }

    return {
      data: {
        students: studentsRes.count || 0,
        tutors: tutorsRes.count || 0,
        pendingTutors: pendingRes.count || 0,
        requests: requestsRes.count || 0,
      },
      error: null,
    }
  } catch (err) {
    return { data: null, error: friendlyError(err, 'Could not load admin counts.') }
  }
}

export async function getPendingTutors() {
  try {
    const { data, error } = await supabase
      .from('tutors')
      .select('*')
      .eq('status', 'pending')

    if (error) return { data: [], error: friendlyError(error, 'Could not load pending tutors.') }
    return { data: data || [], error: null }
  } catch (err) {
    return { data: [], error: friendlyError(err, 'Could not load pending tutors.') }
  }
}

export async function updateTutorStatus(tutorId, status) {
  try {
    const { data, error } = await supabase
      .from('tutors')
      .update({ status })
      .eq('id', tutorId)
      .select()
      .single()

    if (error) return { data: null, error: friendlyError(error, 'Could not update tutor status.') }
    return { data, error: null }
  } catch (err) {
    return { data: null, error: friendlyError(err, 'Could not update tutor status.') }
  }
}

export async function getAllUsers() {
  try {
    const [profilesRes, tutorsRes] = await Promise.all([
      supabase.from('profiles').select('*'),
      supabase.from('tutors').select('*'),
    ])

    const firstError = profilesRes.error || tutorsRes.error
    if (firstError) {
      return { data: null, error: friendlyError(firstError, 'Could not load users list.') }
    }

    return {
      data: {
        profiles: profilesRes.data || [],
        tutors: tutorsRes.data || [],
      },
      error: null,
    }
  } catch (err) {
    return { data: null, error: friendlyError(err, 'Could not load users list.') }
  }
}






/*
  FILE: Central API service holding all Supabase auth and database calls.
  CONTAINS: friendlyError helper plus functions for auth, profiles, student/tutor signup, test results, tutor search, requests, tutor dashboard, and admin stats/approvals/users.
  IMPORTS FROM: ../lib/supabase.
  USED BY: src/context/AuthContext.jsx, src/pages/Login.jsx, src/pages/Register.jsx, src/pages/student/Dashboard.jsx, src/pages/student/Test.jsx, src/pages/student/Result.jsx, src/pages/student/CareerMatch.jsx, src/pages/student/Roadmap.jsx, src/pages/student/FindTutor.jsx, src/pages/student/MyRequests.jsx, src/pages/tutor/Dashboard.jsx, src/pages/admin/Dashboard.jsx, src/pages/admin/TutorApproval.jsx, src/pages/admin/Users.jsx.
*/
