<script setup>
import { reactive, ref } from 'vue'
import { login } from '../../store/auth.js'
import { route, go } from '../../router.js'
import Icon from '../../components/Icon.vue'

const form = reactive({ email: '', password: '' })
const error = ref('')
const lihat = ref(false)

function kirim() {
  error.value = ''
  if (!/^\S+@\S+\.\S+$/.test(form.email)) return (error.value = 'Format email tidak valid.')
  if (!form.password) return (error.value = 'Password wajib diisi.')
  // Peran (user/admin/operator) dikenali otomatis dari akun yang dipakai login.
  const r = login(form.email, form.password)
  if (!r.ok) return (error.value = r.message)
  const next = route.query.next
  go(next && next.startsWith('/') && !next.startsWith('//') ? next : '/dashboard')
}
</script>

<template>
  <form class="auth-card" @submit.prevent="kirim" novalidate>
    <h1>Masuk</h1>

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

    <button class="btn btn-red btn-block btn-lg" type="submit"><span>Masuk</span></button>
  </form>
</template>