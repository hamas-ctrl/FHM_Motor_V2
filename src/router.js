// Router sederhana berbasis hash (#/login, #/dashboard, ...).
// Aman untuk GitHub Pages karena tidak butuh pengaturan server.
// Setiap route punya aturan akses (meta): guest, auth, roles.
import { shallowReactive } from 'vue'
import { currentUser, logout } from './store/auth.js'

import Landing from './views/public/Landing.vue'
import Login from './views/public/Login.vue'
import Register from './views/public/Register.vue'
import Dashboard from './views/shared/Dashboard.vue'
import Profil from './views/shared/Profil.vue'
import Pesanan from './views/shared/Pesanan.vue'
import Antrian from './views/shared/Antrian.vue'
import Produk from './views/user/Produk.vue'
import Keranjang from './views/user/Keranjang.vue'
import Booking from './views/user/Booking.vue'
import KelolaProduk from './views/admin/KelolaProduk.vue'
import KelolaPengguna from './views/admin/KelolaPengguna.vue'
import Stok from './views/operator/Stok.vue'

const dash = { layout: 'dash', auth: true }

export const routes = [
  { path: '/', component: Landing, meta: { layout: 'public', title: 'Beranda' } },
  { path: '/login', component: Login, meta: { layout: 'auth', guest: true, title: 'Masuk' } },
  { path: '/register', component: Register, meta: { layout: 'auth', guest: true, title: 'Daftar' } },
  { path: '/dashboard', component: Dashboard, meta: { ...dash, title: 'Dashboard' } },
  { path: '/profil', component: Profil, meta: { ...dash, title: 'Profil' } },
  // User
  { path: '/produk', component: Produk, meta: { ...dash, roles: ['user'], title: 'Produk' } },
  { path: '/keranjang', component: Keranjang, meta: { ...dash, roles: ['user'], title: 'Keranjang' } },
  { path: '/booking', component: Booking, meta: { ...dash, roles: ['user'], title: 'Booking Servis' } },
  // Admin & Operator
  { path: '/pesanan', component: Pesanan, meta: { ...dash, roles: ['admin', 'operator'], title: 'Pesanan Produk' } },
  { path: '/antrian', component: Antrian, meta: { ...dash, roles: ['admin', 'operator'], title: 'Antrian Servis' } },
  // Admin
  { path: '/admin/produk', component: KelolaProduk, meta: { ...dash, roles: ['admin'], title: 'Kelola Produk' } },
  { path: '/admin/pengguna', component: KelolaPengguna, meta: { ...dash, roles: ['admin'], title: 'Kelola Pengguna' } },
  // Operator
  { path: '/stok', component: Stok, meta: { ...dash, roles: ['operator'], title: 'Stok Produk' } }
]

export const route = shallowReactive({ path: '/', query: {}, component: Landing, meta: { layout: 'public' } })

function parseHash() {
  const raw = location.hash.replace(/^#/, '') || '/'
  const [path, q = ''] = raw.split('?')
  return { path: path || '/', query: Object.fromEntries(new URLSearchParams(q)) }
}

function redirect(to) {
  history.replaceState(null, '', '#' + to)
  resolve()
}

// Cocokkan alamat dengan route lalu terapkan penjagaan akses
export function resolve() {
  const { path, query } = parseHash()
  const r = routes.find((x) => x.path === path)
  if (!r) return redirect('/')
  const u = currentUser.value
  if (r.meta.guest && u) return redirect('/dashboard')
  if (r.meta.auth && !u) return redirect('/login?next=' + encodeURIComponent(path))
  if (r.meta.roles && !r.meta.roles.includes(u.role)) return redirect('/dashboard')
  route.path = path
  route.query = query
  route.component = r.component
  route.meta = r.meta
  document.title = (r.meta.title ? r.meta.title + ' | ' : '') + 'FHM MOTOR'
  window.scrollTo(0, 0)
}

export function go(to) {
  if (location.hash === '#' + to) resolve()
  else location.hash = '#' + to
}

// Keluar akun lalu kembali ke landing page
export function logoutToLanding() {
  history.replaceState(null, '', '#/')
  logout()
  resolve()
}

export function startRouter() {
  window.addEventListener('hashchange', resolve)
  resolve()
}
