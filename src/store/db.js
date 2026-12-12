// "Database" sederhana di localStorage: produk, pengguna, pesanan, dan booking.
// Dipakai bersama oleh semua halaman. Perubahan otomatis tersimpan.
import { reactive, watch } from 'vue'
import { load, save } from './storage.js'
import { seedProducts, seedUsers, seedOrders, seedBookings } from '../data/seed.js'

const PREFIX = 'fhm_'

export const db = reactive({
  products: load(PREFIX + 'products', null) || seedProducts(),
  users: load(PREFIX + 'users', null) || seedUsers(),
  orders: load(PREFIX + 'orders', null) || seedOrders(),
  bookings: load(PREFIX + 'bookings', null) || seedBookings()
})

// simpan setiap koleksi saat berubah (juga menyimpan data awal pertama kali)
for (const key of Object.keys(db)) {
  save(PREFIX + key, db[key])
  watch(() => db[key], (v) => save(PREFIX + key, v), { deep: true })
}

export function nextId(list) {
  return list.reduce((m, x) => Math.max(m, Number(x.id) || 0), 0) + 1
}

// Kembalikan semua data ke kondisi awal (data demo)
export function resetDemo() {
  db.products = seedProducts()
  db.users = seedUsers()
  db.orders = seedOrders()
  db.bookings = seedBookings()
}
