<script setup>
import { reactive, computed } from 'vue'
import { db } from '../../store/db.js'
import { currentUser as user } from '../../store/auth.js'
import { buatBooking, batalkanBookingSaya } from '../../store/orders.js'
import { showToast } from '../../store/toast.js'
import { opsiLayanan } from '../../data/catalog.js'
import { hariIni, tanggalPendek } from '../../utils.js'
import StatusBadge from '../../components/StatusBadge.vue'

const form = reactive({ jenis: '', motor: user.value.motor || '', layanan: '', tanggal: '', keluhan: '' })
const error = reactive({})
const minTanggal = hariIni()
const saya = computed(() => db.bookings.filter((b) => b.email === user.value.email))

function kirim() {
  Object.keys(error).forEach((k) => delete error[k])
  if (!form.jenis) error.jenis = 'Pilih jenis motor.'
  if (form.motor.trim().length < 3) error.motor = 'Isi merek & tipe motor.'
  if (!form.layanan) error.layanan = 'Pilih layanan.'
  if (!form.tanggal || form.tanggal < minTanggal) error.tanggal = 'Pilih tanggal mulai hari ini.'
  if (Object.keys(error).length) return
  buatBooking(user.value, { ...form, motor: form.motor.trim(), keluhan: form.keluhan.trim() })
  showToast('Booking servis berhasil dibuat.')
  form.jenis = ''; form.layanan = ''; form.tanggal = ''; form.keluhan = ''
}

function batal(id) {
  if (!confirm('Batalkan booking ini?')) return
  const r = batalkanBookingSaya(id, user.value.email)
  showToast(r.ok ? 'Booking dibatalkan.' : r.message, r.ok ? 'ok' : 'err')
}
</script>

<template>
  <div class="cols-2 wide-left">
    <form class="card" @submit.prevent="kirim" novalidate>
      <div class="card-head"><h3>Form Booking Servis</h3></div>
      <div class="row-2">
        <div class="field">
          <label for="jenis">Jenis motor</label>
          <select id="jenis" v-model="form.jenis"><option value="">Pilih jenis</option><option>Matic</option><option>Bebek</option><option>Sport</option></select>
          <small class="err" v-if="error.jenis">{{ error.jenis }}</small>
        </div>
        <div class="field">
          <label for="motor">Merek &amp; tipe</label>
          <input id="motor" v-model="form.motor" type="text" placeholder="Honda Beat 2020" />
          <small class="err" v-if="error.motor">{{ error.motor }}</small>
        </div>
      </div>
      <div class="row-2">
        <div class="field">
          <label for="layanan">Layanan</label>
          <select id="layanan" v-model="form.layanan"><option value="">Pilih layanan</option><option v-for="o in opsiLayanan" :key="o">{{ o }}</option></select>
          <small class="err" v-if="error.layanan">{{ error.layanan }}</small>
        </div>
        <div class="field">
          <label for="tanggal">Rencana tanggal</label>
          <input id="tanggal" v-model="form.tanggal" type="date" :min="minTanggal" />
          <small class="err" v-if="error.tanggal">{{ error.tanggal }}</small>
        </div>
      </div>
      <div class="field">
        <label for="keluhan">Keluhan (opsional)</label>
        <textarea id="keluhan" v-model="form.keluhan" rows="3" placeholder="Contoh: mesin brebet saat digas, susah dihidupkan pagi hari"></textarea>
      </div>
      <button type="submit" class="btn btn-red btn-lg"><span>Kirim Booking</span></button>
    </form>

    <section class="card">
      <div class="card-head"><h3>Booking Saya</h3></div>
      <div class="empty-mini" v-if="!saya.length">Belum ada booking servis.</div>
      <ul class="list" v-else>
        <li v-for="b in saya" :key="b.id">
          <div class="grow">
            <strong>{{ b.layanan }}</strong>
            <small>{{ b.motor }} · {{ tanggalPendek(b.tanggal) }}</small>
            <small v-if="b.keluhan">"{{ b.keluhan }}"</small>
          </div>
          <div class="right">
            <StatusBadge :status="b.status" />
            <button v-if="b.status === 'Menunggu'" class="link danger" @click="batal(b.id)">Batalkan</button>
          </div>
        </li>
      </ul>
    </section>
  </div>
</template>
