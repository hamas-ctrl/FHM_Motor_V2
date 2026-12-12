<script setup>
import { ref, computed } from 'vue'
import { db } from '../../store/db.js'
import { BOOKING_STATUS, BOOKING_NEXT, setBookingStatus } from '../../store/orders.js'
import { showToast } from '../../store/toast.js'
import { hariIni, tanggalPendek } from '../../utils.js'
import StatusBadge from '../../components/StatusBadge.vue'
import Icon from '../../components/Icon.vue'

// Dipakai Admin dan Operator untuk mengelola antrian booking servis
const filter = ref('Aktif')
const cari = ref('')
const today = hariIni()
const daftarFilter = ['Aktif', 'Hari ini', ...BOOKING_STATUS]

const label = { Dikerjakan: 'Mulai Kerjakan', Selesai: 'Tandai Selesai', Dibatalkan: 'Batalkan' }
const aktif = (b) => ['Menunggu', 'Dikerjakan'].includes(b.status)
const cocok = (b, f) => (f === 'Aktif' ? aktif(b) : f === 'Hari ini' ? b.tanggal === today : b.status === f)
const jumlah = (f) => db.bookings.filter((b) => cocok(b, f)).length

const hasil = computed(() => {
  const q = cari.value.trim().toLowerCase()
  return [...db.bookings]
    .filter((b) => cocok(b, filter.value) && (!q || (b.id + ' ' + b.nama + ' ' + b.motor + ' ' + b.layanan).toLowerCase().includes(q)))
    .sort((a, b) => a.tanggal.localeCompare(b.tanggal))
})

function ubah(b, status) {
  if (status === 'Dibatalkan' && !confirm(`Batalkan booking ${b.id}?`)) return
  const r = setBookingStatus(b.id, status)
  showToast(r.ok ? `Booking ${b.id} → ${status}` : r.message, r.ok ? 'ok' : 'err')
}
</script>

<template>
  <div class="toolbar">
    <div class="search"><Icon name="search" /><input v-model="cari" type="search" placeholder="Cari nama, motor, layanan, atau nomor booking..." aria-label="Cari booking" /></div>
  </div>
  <div class="chips">
    <button v-for="f in daftarFilter" :key="f" class="chip" :class="{ on: filter === f }" @click="filter = f">{{ f }} ({{ jumlah(f) }})</button>
  </div>

  <div class="card table-card" v-if="hasil.length">
    <div class="table-wrap">
      <table>
        <thead><tr><th>Tanggal</th><th>Pelanggan</th><th>Motor &amp; Layanan</th><th>Keluhan</th><th>Status</th><th>Aksi</th></tr></thead>
        <tbody>
          <tr v-for="b in hasil" :key="b.id" :class="{ today: b.tanggal === today && ['Menunggu', 'Dikerjakan'].includes(b.status) }">
            <td><strong>{{ tanggalPendek(b.tanggal) }}</strong><small>{{ b.id }}</small></td>
            <td>{{ b.nama }}<small>{{ b.email }}</small></td>
            <td><strong>{{ b.layanan }}</strong><small>{{ b.jenis }} · {{ b.motor }}</small></td>
            <td class="items">{{ b.keluhan || '-' }}</td>
            <td><StatusBadge :status="b.status" /></td>
            <td class="actions">
              <button v-for="n in BOOKING_NEXT[b.status]" :key="n" class="btn btn-sm" :class="n === 'Dibatalkan' ? 'btn-danger' : 'btn-red'" @click="ubah(b, n)"><span>{{ label[n] }}</span></button>
              <small v-if="!BOOKING_NEXT[b.status].length" class="muted">Final</small>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
  <div class="empty" v-else><strong>Tidak ada booking</strong><p>Belum ada booking dengan filter ini.</p></div>
</template>
