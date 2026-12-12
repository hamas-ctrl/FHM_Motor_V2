// Data demo untuk akun, pesanan, dan booking. Hanya dipakai saat pertama kali dibuka
// (atau setelah "Reset Data Demo" oleh Admin).
import { produkAwal } from './catalog.js'

const hari = (n) => new Date(Date.now() - n * 86400000).toISOString()
const tgl = (n) => new Date(Date.now() + n * 86400000).toISOString().slice(0, 10)

export function seedProducts() {
  return JSON.parse(JSON.stringify(produkAwal))
}

export function seedUsers() {
  return [
    { id: 1, nama: 'Admin FHM', email: 'admin@fhm.com', password: 'admin123', role: 'admin', hp: '087846961119', motor: '', dibuat: hari(60) },
    { id: 2, nama: 'Operator FHM', email: 'operator@fhm.com', password: 'operator123', role: 'operator', hp: '087846961119', motor: '', dibuat: hari(55) },
    { id: 3, nama: 'Pelanggan Demo', email: 'user@fhm.com', password: 'user123', role: 'user', hp: '081234567890', motor: 'Honda Beat 2021', dibuat: hari(30) },
    { id: 4, nama: 'Budi Santoso', email: 'budi@mail.com', password: 'demo123', role: 'user', hp: '081311112222', motor: 'Yamaha NMAX 2020', dibuat: hari(20) },
    { id: 5, nama: 'Siti Aminah', email: 'siti@mail.com', password: 'demo123', role: 'user', hp: '085733334444', motor: 'Honda Vario 125', dibuat: hari(12) }
  ]
}

function pesanan(id, email, nama, spec, status, umur, metode) {
  const items = spec.map(([pid, qty]) => {
    const p = produkAwal.find((x) => x.id === pid)
    return { id: p.id, nama: p.nama, harga: p.harga, qty }
  })
  return {
    id, email, nama, tanggal: hari(umur), items, metode, catatan: '', status,
    total: items.reduce((t, i) => t + i.harga * i.qty, 0)
  }
}

export function seedOrders() {
  return [
    pesanan('FHM-DEMO-0001', 'user@fhm.com', 'Pelanggan Demo', [[1, 2], [8, 1]], 'Selesai', 9, 'Ambil di Bengkel'),
    pesanan('FHM-DEMO-0002', 'budi@mail.com', 'Budi Santoso', [[6, 1]], 'Selesai', 6, 'Transfer Bank'),
    pesanan('FHM-DEMO-0003', 'siti@mail.com', 'Siti Aminah', [[2, 1], [9, 1]], 'Diproses', 1, 'QRIS'),
    pesanan('FHM-DEMO-0004', 'user@fhm.com', 'Pelanggan Demo', [[3, 1]], 'Menunggu', 0, 'Ambil di Bengkel')
  ]
}

function booking(id, email, nama, motor, layanan, tanggal, status, keluhan, umur) {
  return { id, email, nama, jenis: 'Matic', motor, layanan, tanggal, keluhan, status, dibuat: hari(umur) }
}

export function seedBookings() {
  return [
    booking('BK-DEMO-0001', 'user@fhm.com', 'Pelanggan Demo', 'Honda Beat 2021', 'Ganti Oli', tgl(-7), 'Selesai', 'Ganti oli rutin', 8),
    booking('BK-DEMO-0002', 'budi@mail.com', 'Budi Santoso', 'Yamaha NMAX 2020', 'Tune Up', tgl(0), 'Dikerjakan', 'Tarikan berat dan boros bensin', 2),
    booking('BK-DEMO-0003', 'siti@mail.com', 'Siti Aminah', 'Honda Vario 125', 'Service Motor', tgl(0), 'Menunggu', 'Rem kurang pakem', 1),
    booking('BK-DEMO-0004', 'user@fhm.com', 'Pelanggan Demo', 'Honda Beat 2021', 'Karburator & Injeksi', tgl(1), 'Menunggu', 'Mesin brebet saat digas', 0)
  ]
}
