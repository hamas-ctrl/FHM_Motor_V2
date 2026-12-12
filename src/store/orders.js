// Pesanan produk & booking servis: pembuatan dan perubahan status
import { db } from './db.js'

export const ORDER_STATUS = ['Menunggu', 'Diproses', 'Selesai', 'Dibatalkan']
export const BOOKING_STATUS = ['Menunggu', 'Dikerjakan', 'Selesai', 'Dibatalkan']

const kodeTanggal = () => {
  const d = new Date()
  return `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`
}
const acak = () => Math.floor(1000 + Math.random() * 9000)

// Status berikutnya yang boleh dipilih operator/admin
export const ORDER_NEXT = { Menunggu: ['Diproses', 'Dibatalkan'], Diproses: ['Selesai', 'Dibatalkan'], Selesai: [], Dibatalkan: [] }
export const BOOKING_NEXT = { Menunggu: ['Dikerjakan', 'Dibatalkan'], Dikerjakan: ['Selesai', 'Dibatalkan'], Selesai: [], Dibatalkan: [] }

/* ---------- Pesanan ---------- */
export function buatPesanan(user, lines, metode, catatan) {
  const items = lines.map((l) => ({ id: l.product.id, nama: l.product.nama, harga: l.product.harga, qty: l.qty }))
  const order = {
    id: `FHM-${kodeTanggal()}-${acak()}`,
    email: user.email, nama: user.nama, tanggal: new Date().toISOString(),
    items, metode, catatan: catatan || '', status: 'Menunggu',
    total: items.reduce((t, i) => t + i.harga * i.qty, 0)
  }
  for (const l of lines) {
    const p = db.products.find((x) => x.id === l.product.id)
    if (p) p.stok -= l.qty
  }
  db.orders.unshift(order)
  return order
}

function kembalikanStok(order) {
  for (const i of order.items) {
    const p = db.products.find((x) => x.id === i.id)
    if (p) p.stok += i.qty
  }
}

export function setOrderStatus(id, status) {
  const o = db.orders.find((x) => x.id === id)
  if (!o || !ORDER_NEXT[o.status].includes(status)) return { ok: false, message: 'Perubahan status tidak diizinkan.' }
  if (status === 'Dibatalkan') kembalikanStok(o)
  o.status = status
  return { ok: true }
}

/* ---------- Booking servis ---------- */
export function buatBooking(user, data) {
  const b = {
    id: `BK-${kodeTanggal()}-${acak()}`,
    email: user.email, nama: user.nama, jenis: data.jenis, motor: data.motor,
    layanan: data.layanan, tanggal: data.tanggal, keluhan: data.keluhan || '',
    status: 'Menunggu', dibuat: new Date().toISOString()
  }
  db.bookings.unshift(b)
  return b
}

export function setBookingStatus(id, status) {
  const b = db.bookings.find((x) => x.id === id)
  if (!b || !BOOKING_NEXT[b.status].includes(status)) return { ok: false, message: 'Perubahan status tidak diizinkan.' }
  b.status = status
  return { ok: true }
}

// Pelanggan hanya boleh membatalkan miliknya yang masih "Menunggu"
export function batalkanPesananSaya(id, email) {
  const o = db.orders.find((x) => x.id === id && x.email === email)
  if (!o || o.status !== 'Menunggu') return { ok: false, message: 'Pesanan tidak bisa dibatalkan.' }
  return setOrderStatus(id, 'Dibatalkan')
}

export function batalkanBookingSaya(id, email) {
  const b = db.bookings.find((x) => x.id === id && x.email === email)
  if (!b || b.status !== 'Menunggu') return { ok: false, message: 'Booking tidak bisa dibatalkan.' }
  return setBookingStatus(id, 'Dibatalkan')
}
