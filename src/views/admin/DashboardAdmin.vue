<script setup>
import { computed } from 'vue'
import { db, resetDemo } from '../../store/db.js'
import { currentUser as user } from '../../store/auth.js'
import { ORDER_STATUS } from '../../store/orders.js'
import { showToast } from '../../store/toast.js'
import { rupiah, tanggalPendek, STOK_MENIPIS } from '../../utils.js'
import StatCard from '../../components/StatCard.vue'
import StatusBadge from '../../components/StatusBadge.vue'

const pendapatan = computed(() => db.orders.filter((o) => o.status === 'Selesai').reduce((t, o) => t + o.total, 0))
const bookingAktif = computed(() => db.bookings.filter((b) => ['Menunggu', 'Dikerjakan'].includes(b.status)).length)
const pelanggan = computed(() => db.users.filter((u) => u.role === 'user').length)
const menipis = computed(() => db.products.filter((p) => p.stok <= STOK_MENIPIS).sort((a, b) => a.stok - b.stok))
const terbaru = computed(() => db.orders.slice(0, 5))

// Penjualan per kategori (pesanan yang tidak dibatalkan)
const perKategori = computed(() => {
  const peta = {}
  for (const o of db.orders.filter((x) => x.status !== 'Dibatalkan')) {
    for (const i of o.items) {
      const k = db.products.find((p) => p.id === i.id)?.kategori || 'Lainnya'
      peta[k] = (peta[k] || 0) + i.harga * i.qty
    }
  }
  const rows = Object.entries(peta).map(([nama, nilai]) => ({ nama, nilai })).sort((a, b) => b.nilai - a.nilai)
  const max = Math.max(1, ...rows.map((r) => r.nilai))
  return rows.map((r) => ({ ...r, persen: Math.round((r.nilai / max) * 100) }))
})

const perStatus = computed(() => {
  const total = Math.max(1, db.orders.length)
  return ORDER_STATUS.map((s) => {
    const n = db.orders.filter((o) => o.status === s).length
    return { nama: s, n, persen: Math.round((n / total) * 100) }
  })
})

function reset() {
  if (!confirm('Kembalikan semua data (produk, akun, pesanan, booking) ke data demo awal? Anda akan tetap login sebagai Admin.')) return
  const email = user.value.email
  resetDemo()
  if (!db.users.some((u) => u.email === email)) showToast('Data demo dikembalikan. Silakan masuk ulang.', 'err')
  else showToast('Data demo dikembalikan.')
}
</script>

<template>
  <section class="welcome">
    <div>
      <span class="eyebrow">Panel Admin</span>
      <h2>Ringkasan Bengkel</h2>
      <p>Halo {{ user.nama.split(' ')[0] }}, berikut kondisi penjualan dan operasional FHM MOTOR.</p>
    </div>
    <div class="welcome-actions">
      <a href="#/admin/produk" class="btn btn-red"><span>Kelola Produk</span></a>
      <a href="#/admin/pengguna" class="btn btn-ghost"><span>Kelola Pengguna</span></a>
    </div>
  </section>

  <div class="stats">
    <StatCard label="Pendapatan" :value="rupiah(pendapatan)" icon="chart" hint="Dari pesanan selesai" />
    <StatCard label="Total Pesanan" :value="db.orders.length" icon="list" hint="Semua status" />
    <StatCard label="Booking Aktif" :value="bookingAktif" icon="service" hint="Menunggu / dikerjakan" />
    <StatCard label="Pelanggan" :value="pelanggan" icon="users" :hint="db.products.length + ' produk terdaftar'" />
  </div>

  <div class="cols-2">
    <section class="card">
      <div class="card-head"><h3>Penjualan per Kategori</h3></div>
      <div class="empty-mini" v-if="!perKategori.length">Belum ada penjualan.</div>
      <div class="bars" v-else>
        <div class="bar-row" v-for="r in perKategori" :key="r.nama">
          <span class="bar-name">{{ r.nama }}</span>
          <div class="bar"><i :style="{ width: r.persen + '%' }"></i></div>
          <b>{{ rupiah(r.nilai) }}</b>
        </div>
      </div>
    </section>
    <section class="card">
      <div class="card-head"><h3>Status Pesanan</h3><a href="#/pesanan" class="link">Lihat semua</a></div>
      <div class="bars">
        <div class="bar-row" v-for="r in perStatus" :key="r.nama">
          <span class="bar-name">{{ r.nama }}</span>
          <div class="bar"><i :class="'st-bar-' + r.nama.toLowerCase()" :style="{ width: r.persen + '%' }"></i></div>
          <b>{{ r.n }}</b>
        </div>
      </div>
    </section>
  </div>

  <div class="cols-2">
    <section class="card">
      <div class="card-head"><h3>Pesanan Terbaru</h3><a href="#/pesanan" class="link">Kelola</a></div>
      <ul class="list">
        <li v-for="o in terbaru" :key="o.id">
          <div class="grow"><strong>{{ o.id }}</strong><small>{{ o.nama }} · {{ tanggalPendek(o.tanggal) }}</small></div>
          <div class="right"><b>{{ rupiah(o.total) }}</b><StatusBadge :status="o.status" /></div>
        </li>
      </ul>
    </section>
    <section class="card">
      <div class="card-head"><h3>Stok Menipis</h3><a href="#/admin/produk" class="link">Kelola produk</a></div>
      <div class="empty-mini" v-if="!menipis.length">Semua stok aman.</div>
      <ul class="list" v-else>
        <li v-for="p in menipis" :key="p.id">
          <div class="grow"><strong>{{ p.nama }}</strong><small>{{ p.kategori }}</small></div>
          <div class="right"><span class="stok low">{{ p.stok ? 'Sisa ' + p.stok : 'Habis' }}</span></div>
        </li>
      </ul>
    </section>
  </div>

  <p class="foot-note">Data tersimpan di browser ini (localStorage). <button class="link danger" @click="reset">Reset data demo</button></p>
</template>
