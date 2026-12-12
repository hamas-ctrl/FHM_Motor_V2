<script setup>
import { computed } from 'vue'
import { db } from '../../store/db.js'
import { currentUser as user } from '../../store/auth.js'
import { cartCount } from '../../store/cart.js'
import { batalkanPesananSaya, batalkanBookingSaya } from '../../store/orders.js'
import { showToast } from '../../store/toast.js'
import { rupiah, tanggalPendek, waLink } from '../../utils.js'
import { kontak } from '../../data/catalog.js'
import StatCard from '../../components/StatCard.vue'
import StatusBadge from '../../components/StatusBadge.vue'
import Icon from '../../components/Icon.vue'

const pesananSaya = computed(() => db.orders.filter((o) => o.email === user.value.email))
const bookingSaya = computed(() => db.bookings.filter((b) => b.email === user.value.email))
const pesananAktif = computed(() => pesananSaya.value.filter((o) => ['Menunggu', 'Diproses'].includes(o.status)).length)
const bookingAktif = computed(() => bookingSaya.value.filter((b) => ['Menunggu', 'Dikerjakan'].includes(b.status)).length)
const totalBelanja = computed(() => pesananSaya.value.filter((o) => o.status === 'Selesai').reduce((t, o) => t + o.total, 0))

const wa = waLink(kontak.wa, 'Halo FHM MOTOR, saya mau konsultasi keluhan motor saya.')

function batalPesanan(id) {
  if (!confirm('Batalkan pesanan ini?')) return
  const r = batalkanPesananSaya(id, user.value.email)
  showToast(r.ok ? 'Pesanan dibatalkan.' : r.message, r.ok ? 'ok' : 'err')
}
function batalBooking(id) {
  if (!confirm('Batalkan booking servis ini?')) return
  const r = batalkanBookingSaya(id, user.value.email)
  showToast(r.ok ? 'Booking dibatalkan.' : r.message, r.ok ? 'ok' : 'err')
}
</script>

<template>
  <section class="welcome">
    <div>
      <span class="eyebrow">Akun Pelanggan</span>
      <h2>Halo, {{ user.nama.split(' ')[0] }}!</h2>
      <p>Mau belanja oli atau servis motor hari ini? Semua bisa dari sini.</p>
    </div>
    <div class="welcome-actions">
      <a href="#/produk" class="btn btn-red"><span>Belanja Oli</span></a>
      <a href="#/booking" class="btn btn-ghost"><span>Booking Servis</span></a>
    </div>
  </section>

  <div class="stats">
    <StatCard label="Pesanan Aktif" :value="pesananAktif" icon="box" hint="Menunggu / diproses" />
    <StatCard label="Booking Aktif" :value="bookingAktif" icon="service" hint="Menunggu / dikerjakan" />
    <StatCard label="Isi Keranjang" :value="cartCount" icon="cart" hint="Barang" />
    <StatCard label="Total Belanja" :value="rupiah(totalBelanja)" icon="chart" hint="Pesanan selesai" />
  </div>

  <div class="cols-2">
    <section class="card">
      <div class="card-head"><h3>Pesanan Saya</h3><a href="#/produk" class="link">Belanja lagi</a></div>
      <div class="empty-mini" v-if="!pesananSaya.length">Belum ada pesanan.</div>
      <ul class="list" v-else>
        <li v-for="o in pesananSaya.slice(0, 5)" :key="o.id">
          <div class="grow">
            <strong>{{ o.id }}</strong>
            <small>{{ tanggalPendek(o.tanggal) }} · {{ o.items.map((i) => i.nama + ' x' + i.qty).join(', ') }}</small>
          </div>
          <div class="right">
            <b>{{ rupiah(o.total) }}</b>
            <StatusBadge :status="o.status" />
            <button v-if="o.status === 'Menunggu'" class="link danger" @click="batalPesanan(o.id)">Batalkan</button>
          </div>
        </li>
      </ul>
    </section>

    <section class="card">
      <div class="card-head"><h3>Booking Servis Saya</h3><a href="#/booking" class="link">Booking baru</a></div>
      <div class="empty-mini" v-if="!bookingSaya.length">Belum ada booking servis.</div>
      <ul class="list" v-else>
        <li v-for="b in bookingSaya.slice(0, 5)" :key="b.id">
          <div class="grow">
            <strong>{{ b.layanan }} · {{ b.motor }}</strong>
            <small>{{ tanggalPendek(b.tanggal) }} · {{ b.id }}</small>
          </div>
          <div class="right">
            <StatusBadge :status="b.status" />
            <button v-if="b.status === 'Menunggu'" class="link danger" @click="batalBooking(b.id)">Batalkan</button>
          </div>
        </li>
      </ul>
    </section>
  </div>

  <section class="card help">
    <Icon name="wa" />
    <div class="grow">
      <h3>Butuh bantuan memilih oli atau ada keluhan?</h3>
      <p class="muted">Konsultasi langsung dengan mekanik kami lewat WhatsApp.</p>
    </div>
    <a :href="wa" target="_blank" rel="noopener" class="btn btn-red"><span>Chat WhatsApp</span></a>
  </section>
</template>
