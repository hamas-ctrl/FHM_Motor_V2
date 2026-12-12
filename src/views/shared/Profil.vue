<script setup>
import { reactive, ref } from 'vue'
import { currentUser as user, updateProfile, changePassword, ROLE_LABEL } from '../../store/auth.js'
import { showToast } from '../../store/toast.js'
import { inisial, tanggalPendek } from '../../utils.js'

const data = reactive({ nama: user.value.nama, hp: user.value.hp || '', motor: user.value.motor || '' })
const errData = reactive({})
const pw = reactive({ lama: '', baru: '', konfirmasi: '' })
const errPw = ref('')

function simpan() {
  Object.keys(errData).forEach((k) => delete errData[k])
  if (data.nama.trim().length < 3) errData.nama = 'Nama minimal 3 karakter.'
  if (data.hp && !/^(\+62|62|0)8[0-9]{8,12}$/.test(data.hp.replace(/[\s-]/g, ''))) errData.hp = 'Nomor HP tidak valid.'
  if (Object.keys(errData).length) return
  updateProfile(data)
  showToast('Profil diperbarui.')
}

function ganti() {
  errPw.value = ''
  if (pw.baru.length < 6) return (errPw.value = 'Password baru minimal 6 karakter.')
  if (pw.baru !== pw.konfirmasi) return (errPw.value = 'Konfirmasi password tidak sama.')
  const r = changePassword(pw.lama, pw.baru)
  if (!r.ok) return (errPw.value = r.message)
  pw.lama = pw.baru = pw.konfirmasi = ''
  showToast('Password berhasil diganti.')
}
</script>

<template>
  <div class="cols-2 wide-left">
    <section class="card">
      <div class="profile-head">
        <div class="avatar big">{{ inisial(user.nama) }}</div>
        <div>
          <h2>{{ user.nama }}</h2>
          <span class="role-pill">{{ ROLE_LABEL[user.role] }}</span>
          <small class="muted">Bergabung {{ tanggalPendek(user.dibuat) }}</small>
        </div>
      </div>
      <form @submit.prevent="simpan" novalidate>
        <div class="field">
          <label for="p-email">Email</label>
          <input id="p-email" :value="user.email" type="email" disabled />
        </div>
        <div class="field">
          <label for="p-nama">Nama lengkap</label>
          <input id="p-nama" v-model="data.nama" type="text" />
          <small class="err" v-if="errData.nama">{{ errData.nama }}</small>
        </div>
        <div class="row-2">
          <div class="field">
            <label for="p-hp">Nomor HP</label>
            <input id="p-hp" v-model="data.hp" type="tel" placeholder="081234567890" />
            <small class="err" v-if="errData.hp">{{ errData.hp }}</small>
          </div>
          <div class="field" v-if="user.role === 'user'">
            <label for="p-motor">Motor</label>
            <input id="p-motor" v-model="data.motor" type="text" placeholder="Honda Beat 2020" />
          </div>
        </div>
        <button class="btn btn-red" type="submit"><span>Simpan Perubahan</span></button>
      </form>
    </section>

    <form class="card" @submit.prevent="ganti" novalidate>
      <div class="card-head"><h3>Ganti Password</h3></div>
      <div class="alert" v-if="errPw" role="alert">{{ errPw }}</div>
      <div class="field">
        <label for="pw-lama">Password lama</label>
        <input id="pw-lama" v-model="pw.lama" type="password" autocomplete="current-password" />
      </div>
      <div class="field">
        <label for="pw-baru">Password baru</label>
        <input id="pw-baru" v-model="pw.baru" type="password" autocomplete="new-password" />
      </div>
      <div class="field">
        <label for="pw-konf">Ulangi password baru</label>
        <input id="pw-konf" v-model="pw.konfirmasi" type="password" autocomplete="new-password" />
      </div>
      <button class="btn btn-ghost" type="submit"><span>Ganti Password</span></button>
    </form>
  </div>
</template>
