<script setup>
import { ref, reactive, computed } from 'vue'
import { db } from '../../store/db.js'
import { currentUser as me, addUser, removeUser, setUserRole, ROLES, ROLE_LABEL } from '../../store/auth.js'
import { showToast } from '../../store/toast.js'
import { tanggalPendek } from '../../utils.js'
import Modal from '../../components/Modal.vue'
import Icon from '../../components/Icon.vue'

const cari = ref('')
const filter = ref('Semua')
const modal = ref(false)
const form = reactive({ nama: '', email: '', hp: '', password: '', role: 'operator' })
const error = reactive({})

const hasil = computed(() => {
  const q = cari.value.trim().toLowerCase()
  return db.users.filter((u) => (filter.value === 'Semua' || u.role === filter.value) && (!q || (u.nama + ' ' + u.email).toLowerCase().includes(q)))
})
const jumlah = (r) => (r === 'Semua' ? db.users.length : db.users.filter((u) => u.role === r).length)

function buka() {
  Object.keys(error).forEach((k) => delete error[k])
  Object.assign(form, { nama: '', email: '', hp: '', password: '', role: 'operator' })
  modal.value = true
}

function simpan() {
  Object.keys(error).forEach((k) => delete error[k])
  if (form.nama.trim().length < 3) error.nama = 'Nama minimal 3 karakter.'
  if (!/^\S+@\S+\.\S+$/.test(form.email)) error.email = 'Format email tidak valid.'
  if (form.password.length < 6) error.password = 'Password minimal 6 karakter.'
  if (Object.keys(error).length) return
  const r = addUser(form)
  if (!r.ok) return (error.email = r.message)
  showToast(`Akun ${ROLE_LABEL[form.role]} dibuat.`)
  modal.value = false
}

function ubahRole(u, role) {
  const r = setUserRole(u.id, role)
  showToast(r.ok ? `${u.nama} sekarang ${ROLE_LABEL[role]}.` : r.message, r.ok ? 'ok' : 'err')
}

function hapus(u) {
  if (!confirm(`Hapus akun ${u.nama} (${u.email})?`)) return
  const r = removeUser(u.id)
  showToast(r.ok ? 'Akun dihapus.' : r.message, r.ok ? 'ok' : 'err')
}
</script>

<template>
  <div class="toolbar">
    <div class="search"><Icon name="search" /><input v-model="cari" type="search" placeholder="Cari nama atau email..." aria-label="Cari pengguna" /></div>
    <button class="btn btn-red" @click="buka"><span><Icon name="plus" /> Tambah Akun</span></button>
  </div>
  <div class="chips">
    <button v-for="r in ['Semua', ...ROLES]" :key="r" class="chip" :class="{ on: filter === r }" @click="filter = r">
      {{ r === 'Semua' ? 'Semua' : ROLE_LABEL[r] }} ({{ jumlah(r) }})
    </button>
  </div>

  <div class="card table-card">
    <div class="table-wrap">
      <table>
        <thead><tr><th>Nama</th><th>Email</th><th>HP</th><th>Peran</th><th>Bergabung</th><th>Aksi</th></tr></thead>
        <tbody>
          <tr v-for="u in hasil" :key="u.id">
            <td><strong>{{ u.nama }}</strong><small v-if="u.id === me.id">Akun Anda</small></td>
            <td>{{ u.email }}</td>
            <td>{{ u.hp || '-' }}</td>
            <td>
              <select class="select-sm" :value="u.role" :disabled="u.id === me.id" @change="ubahRole(u, $event.target.value)" :aria-label="'Peran ' + u.nama">
                <option v-for="r in ROLES" :key="r" :value="r">{{ ROLE_LABEL[r] }}</option>
              </select>
            </td>
            <td>{{ tanggalPendek(u.dibuat) }}</td>
            <td class="actions"><button class="icon-btn danger" :disabled="u.id === me.id" @click="hapus(u)" :aria-label="'Hapus ' + u.nama"><Icon name="trash" /></button></td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>

  <Modal v-if="modal" title="Tambah Akun" @close="modal = false">
    <form @submit.prevent="simpan" novalidate>
      <div class="field">
        <label for="u-nama">Nama lengkap</label>
        <input id="u-nama" v-model="form.nama" type="text" />
        <small class="err" v-if="error.nama">{{ error.nama }}</small>
      </div>
      <div class="field">
        <label for="u-email">Email</label>
        <input id="u-email" v-model="form.email" type="email" />
        <small class="err" v-if="error.email">{{ error.email }}</small>
      </div>
      <div class="row-2">
        <div class="field"><label for="u-hp">Nomor HP</label><input id="u-hp" v-model="form.hp" type="tel" /></div>
        <div class="field">
          <label for="u-role">Peran</label>
          <select id="u-role" v-model="form.role"><option v-for="r in ROLES" :key="r" :value="r">{{ ROLE_LABEL[r] }}</option></select>
        </div>
      </div>
      <div class="field">
        <label for="u-pw">Password awal</label>
        <input id="u-pw" v-model="form.password" type="text" />
        <small class="err" v-if="error.password">{{ error.password }}</small>
      </div>
      <div class="modal-foot">
        <button type="button" class="btn btn-ghost" @click="modal = false"><span>Batal</span></button>
        <button type="submit" class="btn btn-red"><span>Buat Akun</span></button>
      </div>
    </form>
  </Modal>
</template>
