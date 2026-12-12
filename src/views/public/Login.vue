<script setup>
import { reactive, ref } from 'vue'
import { login, ROLES, ROLE_LABEL } from '../../store/auth.js'
import { route, go } from '../../router.js'
import Icon from '../../components/Icon.vue'

const role = ref('user')
const form = reactive({ email: '', password: '' })
const error = ref('')
const lihat = ref(false)

// Akun demo agar mudah dicoba (data ada di src/data/seed.js)
const demo = {
  user: { email: 'user@fhm.com', password: 'user123' },
  admin: { email: 'admin@fhm.com', password: 'admin123' },
  operator: { email: 'operator@fhm.com', password: 'operator123' }
}
const deskripsi = {
  user: 'Belanja oli, booking servis, dan pantau pesanan Anda.',
  admin: 'Kelola produk, pengguna, dan lihat ringkasan penjualan.',
  operator: 'Kelola antrian servis, pesanan masuk, dan stok produk.'
}

function isiDemo() {
  form.email = demo[role.value].email
  form.password = demo[role.value].password
  error.value = ''
}

function kirim() {
  error.value = ''
  if (!/^\S+@\S+\.\S+$/.test(form.email)) return (error.value = 'Format email tidak valid.')
  if (!form.password) return (error.value = 'Password wajib diisi.')
  const r = login(form.email, form.password, role.value)
  if (!r.ok) return (error.value = r.message)
  const next = route.query.next
  go(next && next.startsWith('/') && !next.startsWith('//') ? next : '/dashboard')
}
</script>

<template>
  <form class="auth-card" @submit.prevent="kirim" novalidate>
    <h1>Masuk</h1>
    <p class="muted">Pilih jenis akun, lalu masukkan email dan password.</p>

    <div class="role-tabs" role="tablist">
      <button type="button" v-for="r in ROLES" :key="r" role="tab" :aria-selected="role === r"
              class="role-tab" :class="['rt-' + r, { on: role === r }]" @click="role = r; error = ''">
        {{ ROLE_LABEL[r] }}
      </button>
    </div>
    <p class="role-desc">{{ deskripsi[role] }}</p>

    <div class="alert" v-if="error" role="alert"><Icon name="alert" /> {{ error }}</div>

    <div class="field">
      <label for="email">Email</label>
      <input id="email" v-model="form.email" type="email" placeholder="nama@email.com" autocomplete="email" />
    </div>
    <div class="field">
      <label for="password">Password</label>
      <div class="pw">
        <input id="password" v-model="form.password" :type="lihat ? 'text' : 'password'" placeholder="Password" autocomplete="current-password" />
        <button type="button" class="pw-toggle" @click="lihat = !lihat">{{ lihat ? 'Sembunyi' : 'Lihat' }}</button>
      </div>
    </div>

    <button class="btn btn-red btn-block btn-lg" type="submit"><span>Masuk sebagai {{ ROLE_LABEL[role] }}</span></button>

    <div class="demo-box">
      <span>Akun demo {{ ROLE_LABEL[role] }}: <b>{{ demo[role].email }}</b> / <b>{{ demo[role].password }}</b></span>
      <button type="button" class="link" @click="isiDemo">Isi otomatis</button>
    </div>

    <p class="switch" v-if="role === 'user'">Belum punya akun? <a href="#/register">Daftar di sini</a></p>
    <p class="switch" v-else>Akun {{ ROLE_LABEL[role] }} dibuat oleh Admin.</p>
  </form>
</template>
