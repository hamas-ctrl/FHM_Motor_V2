// Autentikasi 3 peran: user (pelanggan), admin, operator.
// CATATAN: ini simulasi untuk tugas kuliah. Data & password disimpan di browser (localStorage).
// Pada website sungguhan, login harus diproses di server dan password di-hash.
import { reactive, computed } from 'vue'
import { db, nextId } from './db.js'
import { load, save, remove } from './storage.js'

export const ROLES = ['user', 'admin', 'operator']
export const ROLE_LABEL = { user: 'User', admin: 'Admin', operator: 'Operator' }

const SESSION_KEY = 'fhm_session'
const session = reactive({ email: load(SESSION_KEY, null) })

export const currentUser = computed(() => db.users.find((u) => u.email === session.email) || null)
export const isLoggedIn = computed(() => !!currentUser.value)

export function login(email, password, role) {
  const mail = String(email).trim().toLowerCase()
  const u = db.users.find((x) => x.email === mail && x.password === password)
  if (!u) return { ok: false, message: 'Email atau password salah.' }
  if (role && u.role !== role) {
    return { ok: false, message: `Akun ini terdaftar sebagai ${ROLE_LABEL[u.role]}. Pilih tab ${ROLE_LABEL[u.role]} untuk masuk.` }
  }
  session.email = u.email
  save(SESSION_KEY, u.email)
  return { ok: true }
}

// Pendaftaran publik hanya membuat akun User. Admin/Operator dibuat oleh Admin.
export function register({ nama, email, hp, motor, password }) {
  const mail = String(email).trim().toLowerCase()
  if (db.users.some((u) => u.email === mail)) return { ok: false, message: 'Email sudah terdaftar. Silakan masuk.' }
  db.users.push({
    id: nextId(db.users), nama: nama.trim(), email: mail, password, role: 'user',
    hp: hp.trim(), motor: (motor || '').trim(), dibuat: new Date().toISOString()
  })
  session.email = mail
  save(SESSION_KEY, mail)
  return { ok: true }
}

export function logout() {
  session.email = null
  remove(SESSION_KEY)
}

export function updateProfile(patch) {
  const u = currentUser.value
  if (!u) return
  if (patch.nama !== undefined) u.nama = patch.nama.trim()
  if (patch.hp !== undefined) u.hp = patch.hp.trim()
  if (patch.motor !== undefined) u.motor = patch.motor.trim()
}

export function changePassword(lama, baru) {
  const u = currentUser.value
  if (!u || u.password !== lama) return { ok: false, message: 'Password lama salah.' }
  u.password = baru
  return { ok: true }
}

/* ---------- Khusus Admin: kelola akun ---------- */
export function addUser({ nama, email, password, role, hp }) {
  const mail = email.trim().toLowerCase()
  if (db.users.some((u) => u.email === mail)) return { ok: false, message: 'Email sudah dipakai akun lain.' }
  db.users.push({ id: nextId(db.users), nama: nama.trim(), email: mail, password, role, hp: (hp || '').trim(), motor: '', dibuat: new Date().toISOString() })
  return { ok: true }
}

export function setUserRole(id, role) {
  const u = db.users.find((x) => x.id === id)
  if (!u) return { ok: false, message: 'Akun tidak ditemukan.' }
  if (u.id === currentUser.value?.id) return { ok: false, message: 'Tidak bisa mengubah peran akun sendiri.' }
  if (u.role === 'admin' && db.users.filter((x) => x.role === 'admin').length <= 1) {
    return { ok: false, message: 'Minimal harus ada satu Admin.' }
  }
  u.role = role
  return { ok: true }
}

export function removeUser(id) {
  const u = db.users.find((x) => x.id === id)
  if (!u) return { ok: false, message: 'Akun tidak ditemukan.' }
  if (u.id === currentUser.value?.id) return { ok: false, message: 'Tidak bisa menghapus akun yang sedang dipakai.' }
  if (u.role === 'admin' && db.users.filter((x) => x.role === 'admin').length <= 1) {
    return { ok: false, message: 'Minimal harus ada satu Admin.' }
  }
  db.users = db.users.filter((x) => x.id !== id)
  return { ok: true }
}
