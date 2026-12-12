<script setup>
import { ref, computed } from 'vue'
import { db } from '../../store/db.js'
import { ORDER_STATUS, ORDER_NEXT, setOrderStatus } from '../../store/orders.js'
import { showToast } from '../../store/toast.js'
import { rupiah, tanggalJam } from '../../utils.js'
import StatusBadge from '../../components/StatusBadge.vue'
import Icon from '../../components/Icon.vue'

// Dipakai Admin dan Operator untuk memproses pesanan produk dari pelanggan
const filter = ref('Semua')
const cari = ref('')
const daftarFilter = ['Semua', ...ORDER_STATUS]

const label = { Diproses: 'Proses', Selesai: 'Tandai Selesai', Dibatalkan: 'Batalkan' }
const jumlah = (s) => (s === 'Semua' ? db.orders.length : db.orders.filter((o) => o.status === s).length)

const hasil = computed(() => {
  const q = cari.value.trim().toLowerCase()
  return db.orders.filter((o) =>
    (filter.value === 'Semua' || o.status === filter.value) &&
    (!q || (o.id + ' ' + o.nama + ' ' + o.email).toLowerCase().includes(q))
  )
})

function ubah(o, status) {
  if (status === 'Dibatalkan' && !confirm(`Batalkan pesanan ${o.id}? Stok akan dikembalikan.`)) return
  const r = setOrderStatus(o.id, status)
  showToast(r.ok ? `Pesanan ${o.id} → ${status}` : r.message, r.ok ? 'ok' : 'err')
}
</script>

<template>
  <div class="toolbar">
    <div class="search"><Icon name="search" /><input v-model="cari" type="search" placeholder="Cari nomor pesanan atau nama pelanggan..." aria-label="Cari pesanan" /></div>
  </div>
  <div class="chips">
    <button v-for="s in daftarFilter" :key="s" class="chip" :class="{ on: filter === s }" @click="filter = s">{{ s }} ({{ jumlah(s) }})</button>
  </div>

  <div class="card table-card" v-if="hasil.length">
    <div class="table-wrap">
      <table>
        <thead><tr><th>Pesanan</th><th>Pelanggan</th><th>Barang</th><th class="num">Total</th><th>Status</th><th>Aksi</th></tr></thead>
        <tbody>
          <tr v-for="o in hasil" :key="o.id">
            <td><strong>{{ o.id }}</strong><small>{{ tanggalJam(o.tanggal) }}</small></td>
            <td>{{ o.nama }}<small>{{ o.email }}</small></td>
            <td class="items"><span v-for="i in o.items" :key="i.id">{{ i.nama }} &times; {{ i.qty }}</span><small v-if="o.catatan">Catatan: {{ o.catatan }}</small></td>
            <td class="num"><b>{{ rupiah(o.total) }}</b><small>{{ o.metode }}</small></td>
            <td><StatusBadge :status="o.status" /></td>
            <td class="actions">
              <button v-for="n in ORDER_NEXT[o.status]" :key="n" class="btn btn-sm" :class="n === 'Dibatalkan' ? 'btn-danger' : 'btn-red'" @click="ubah(o, n)"><span>{{ label[n] }}</span></button>
              <small v-if="!ORDER_NEXT[o.status].length" class="muted">Final</small>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
  <div class="empty" v-else><strong>Tidak ada pesanan</strong><p>Belum ada pesanan dengan filter ini.</p></div>
</template>
