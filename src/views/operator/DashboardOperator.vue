<script setup>
import { computed } from 'vue'
import { db } from '../../store/db.js'
import { currentUser as user } from '../../store/auth.js'
import { BOOKING_NEXT, ORDER_NEXT, setBookingStatus, setOrderStatus } from '../../store/orders.js'
import { showToast } from '../../store/toast.js'
import { hariIni, rupiah, tanggalPendek, STOK_MENIPIS } from '../../utils.js'
import StatCard from '../../components/StatCard.vue'
import StatusBadge from '../../components/StatusBadge.vue'

const today = hariIni()
const antrian = computed(() =>
  db.bookings.filter((b) => ['Menunggu', 'Dikerjakan'].includes(b.status)).sort((a, b) => a.tanggal.localeCompare(b.tanggal))
)
const hariIniCount = computed(() => antrian.value.filter((b) => b.tanggal === today).length)
const dikerjakan = computed(() => db.bookings.filter((b) => b.status === 'Dikerjakan').length)
const pesananMasuk = computed(() => db.orders.filter((o) => ['Menunggu', 'Diproses'].includes(o.status)))
const menipis = computed(() => db.products.filter((p) => p.stok <= STOK_MENIPIS).sort((a, b) => a.stok - b.stok))

function majuBooking(b) {
  const next = BOOKING_NEXT[b.status].find((s) => s !== 'Dibatalkan')
  const r = setBookingStatus(b.id, next)
  showToast(r.ok ? `Booking → ${next}` : r.message, r.ok ? 'ok' : 'err')
}
function majuPesanan(o) {
  const next = ORDER_NEXT[o.status].find((s) => s !== 'Dibatalkan')
  const r = setOrderStatus(o.id, next)
  showToast(r.ok ? `Pesanan → ${next}` : r.message, r.ok ? 'ok' : 'err')
}
const labelBooking = { Menunggu: 'Mulai Kerjakan', Dikerjakan: 'Selesai' }
const labelPesanan = { Menunggu: 'Proses', Diproses: 'Selesai' }
</script>

<template>
  <section class="welcome">
    <div>
      <span class="eyebrow">Panel Operator</span>
      <h2>Pekerjaan Hari Ini</h2>
      <p>Halo {{ user.nama.split(' ')[0] }}, ini antrian servis dan pesanan yang perlu ditangani.</p>
    </div>
    <div class="welcome-actions">
      <a href="#/antrian" class="btn btn-red"><span>Antrian Servis</span></a>
      <a href="#/stok" class="btn btn-ghost"><span>Update Stok</span></a>
    </div>
  </section>

  <div class="stats">
    <StatCard label="Antrian Hari Ini" :value="hariIniCount" icon="clock" hint="Booking tanggal hari ini" />
    <StatCard label="Sedang Dikerjakan" :value="dikerjakan" icon="service" hint="Motor di bengkel" />
    <StatCard label="Pesanan Perlu Diproses" :value="pesananMasuk.length" icon="list" hint="Menunggu / diproses" />
    <StatCard label="Stok Menipis" :value="menipis.length" icon="alert" :hint="'Sisa ≤ ' + STOK_MENIPIS" />
  </div>

  <div class="cols-2">
    <section class="card">
      <div class="card-head"><h3>Antrian Servis Aktif</h3><a href="#/antrian" class="link">Semua antrian</a></div>
      <div class="empty-mini" v-if="!antrian.length">Tidak ada antrian aktif.</div>
      <ul class="list" v-else>
        <li v-for="b in antrian.slice(0, 6)" :key="b.id">
          <div class="grow">
            <strong>{{ b.layanan }} · {{ b.motor }}</strong>
            <small>{{ b.nama }} · {{ b.tanggal === today ? 'Hari ini' : tanggalPendek(b.tanggal) }}</small>
          </div>
          <div class="right">
            <StatusBadge :status="b.status" />
            <button class="btn btn-red btn-sm" @click="majuBooking(b)"><span>{{ labelBooking[b.status] }}</span></button>
          </div>
        </li>
      </ul>
    </section>

    <section class="card">
      <div class="card-head"><h3>Pesanan Masuk</h3><a href="#/pesanan" class="link">Semua pesanan</a></div>
      <div class="empty-mini" v-if="!pesananMasuk.length">Tidak ada pesanan yang perlu diproses.</div>
      <ul class="list" v-else>
        <li v-for="o in pesananMasuk.slice(0, 6)" :key="o.id">
          <div class="grow">
            <strong>{{ o.id }}</strong>
            <small>{{ o.nama }} · {{ rupiah(o.total) }}</small>
          </div>
          <div class="right">
            <StatusBadge :status="o.status" />
            <button class="btn btn-red btn-sm" @click="majuPesanan(o)"><span>{{ labelPesanan[o.status] }}</span></button>
          </div>
        </li>
      </ul>
    </section>
  </div>

  <section class="card">
    <div class="card-head"><h3>Stok Menipis</h3><a href="#/stok" class="link">Update stok</a></div>
    <div class="empty-mini" v-if="!menipis.length">Semua stok aman.</div>
    <ul class="list" v-else>
      <li v-for="p in menipis" :key="p.id">
        <div class="grow"><strong>{{ p.nama }}</strong><small>{{ p.kategori }}</small></div>
        <div class="right"><span class="stok low">{{ p.stok ? 'Sisa ' + p.stok : 'Habis' }}</span></div>
      </li>
    </ul>
  </section>
</template>
