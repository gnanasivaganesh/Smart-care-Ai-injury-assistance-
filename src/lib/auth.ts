export interface User {
  name: string
  email: string
}

interface Account extends User {
  hash: string
}

const USERS = 'smartcare-users'
const SESSION = 'smartcare-session'

async function sha(text: string): Promise<string> {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text))
  return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('')
}

function accounts(): Account[] {
  try {
    return JSON.parse(localStorage.getItem(USERS) || '[]') as Account[]
  } catch {
    return []
  }
}

export function currentUser(): User | null {
  try {
    return JSON.parse(localStorage.getItem(SESSION) || 'null') as User | null
  } catch {
    return null
  }
}

function start(a: Account): User {
  const u: User = { name: a.name, email: a.email }
  localStorage.setItem(SESSION, JSON.stringify(u))
  return u
}

export async function signup(name: string, email: string, pw: string): Promise<{ user?: User; error?: string }> {
  const e = email.trim().toLowerCase()
  if (!name.trim() || !e || pw.length < 6) return { error: 'Enter your name, email and a password of 6+ characters.' }
  const list = accounts()
  if (list.some((a) => a.email === e)) return { error: 'This email already has an account. Please log in.' }
  const acc: Account = { name: name.trim(), email: e, hash: await sha(pw) }
  localStorage.setItem(USERS, JSON.stringify([...list, acc]))
  return { user: start(acc) }
}

export async function login(email: string, pw: string): Promise<{ user?: User; error?: string }> {
  const e = email.trim().toLowerCase()
  const acc = accounts().find((a) => a.email === e)
  if (!acc || acc.hash !== (await sha(pw))) return { error: 'Wrong email or password.' }
  return { user: start(acc) }
}

export function logout(): void {
  localStorage.removeItem(SESSION)
}
