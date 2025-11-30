// Demo-only mock auth persisted to localStorage
// TODO: Replace with real auth API; respect tokens and sessions.

const KEY = 'demo_current_user'

export function getCurrentUser() {
  try {
    return JSON.parse(localStorage.getItem(KEY) || 'null')
  } catch (_) {
    return null
  }
}

export function signIn(email, password) {
  // Simplified demo logic — picks a role by email prefix
  const role = email?.includes('admin') ? 'admin' : email?.includes('farmer') ? 'farmer' : 'buyer'
  const user = { id: 'u_' + Math.random().toString(36).slice(2), email, role, name: email.split('@')[0] }
  localStorage.setItem(KEY, JSON.stringify(user))
  return user
}

export function signUp(payload) {
  const user = { id: 'u_' + Math.random().toString(36).slice(2), role: 'buyer', ...payload }
  localStorage.setItem(KEY, JSON.stringify(user))
  return user
}

export function signOut() {
  localStorage.removeItem(KEY)
}
