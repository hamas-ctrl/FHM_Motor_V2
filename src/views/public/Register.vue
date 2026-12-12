<script setup>
import { reactive, ref } from 'vue'
import { register } from '../../store/auth.js'
import { go } from '../../router.js'
import Icon from '../../components/Icon.vue'

const form = reactive({ nama: '', email: '', hp: '', motor: '', password: '', konfirmasi: '' })
const error = reactive({})
const gagal = ref('')

function kirim() {
  Object.keys(error).forEach((k) => delete error[k])
  gagal.value = ''
  if (form.nama.trim().length < 3) error.nama = 'Nama minimal 3 karakter.'
  if (!/^\S+@\S+\.\S+$/.test(form.email)) error.email = 'Format email tidak valid.'
  if (!/^(\+62|62|0)8[0-9]{8,12}$/.test(form.hp.replace(/[\s-]/g, ''))) error.hp = 'Nomor HP tidak valid (contoh: 081234567890).'
  if (form.password.length < 6) error.password = 'Password minimal 6 karakter.'
  if (form.konfirmasi !== form.password) error.konfirmasi = 'Konfirmasi password tidak sama.'
  if (Object.keys(error).length) return
  const r = register(form)
  if (!r.ok) return (gagal.value = r.message)
  go('/dashboard')
}
</script>

<template>
  <form class="auth-card" @submit.prevent="kirim" novalidate>
    <h1>Daftar Akun</h1>
    <p class="muted">Akun baru otomatis terdaftar sebagai <b>User</b> (pelanggan).</p>
    <div class="alert" v-if="gagal" role="alert"><Icon name="alert" /> {{ gagal }}</div>

    <div class="field">
      <label for="nama">Nama lengkap</label>
      <input id="nama" v-model="form.nama" type="text" placeholder="Nama Anda" autocomplete="name" />
      <small class="err" v-if="error.nama">{{ error.nama }}</small>
    </div>
    <div class="field">
      <label for="email">Email</label>
      <input id="email" v-model="form.email" type="email" placeholder="nama@email.com" autocomplete="email" />
      <small class="err" v-if="error.email">{{ error.email }}</small>
    </div>
    <div class="row-2">
      <div class="field">
        <label for="hp">Nomor HP</label>
        <input id="hp" v-model="form.hp" type="tel" placeholder="081234567890" autocomplete="tel" />
        <small class="err" v-if="error.hp">{{ error.hp }}</small>
      </div>
      <div class="field">
        <label for="motor">Motor (opsional)</label>
        <input id="motor" v-model="form.motor" type="text" placeholder="Honda Beat 2020" />
      </div>
    </div>
    <div class="row-2">
      <div class="field">
        <label for="password">Password</label>
        <input id="password" v-model="form.password" type="password" placeholder="Minimal 6 karakter" autocomplete="new-password" />
        <small class="err" v-if="error.password">{{ error.password }}</small>
      </div>
      <div class="field">
        <label for="konfirmasi">Ulangi password</label>
        <input id="konfirmasi" v-model="form.konfirmasi" type="password" placeholder="Ulangi password" autocomplete="new-password" />
        <small class="err" v-if="error.konfirmasi">{{ error.konfirmasi }}</small>
      </div>
    </div>

    <button class="btn btn-red btn-block btn-lg" type="submit"><span>Daftar</span></button>
    <p class="switch">Sudah punya akun? <a href="#/login">Masuk di sini</a></p>
  </form>
</template>
