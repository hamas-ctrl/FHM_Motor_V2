<script setup>
import { ref, nextTick } from 'vue'
import { route, go } from '../router.js'
import { currentUser } from '../store/auth.js'
import { kontak } from '../data/catalog.js'
import Icon from './Icon.vue'
import { urlGambar } from '../utils.js'

const logo = urlGambar('logo.jpeg')

const open = ref(false)

// Navigasi ke bagian landing page (pakai scroll, karena hash dipakai oleh router)
function keBagian(id) {
  open.value = false
  const scroll = () => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  if (route.path !== '/') {
    go('/')
    nextTick(() => setTimeout(scroll, 60))
  } else scroll()
}
</script>

<template>
  <header class="pnav">
    <div class="container pnav-in">
      <a href="#/" class="brand" @click="open = false">
        <img :src="logo" alt="Logo FHM MOTOR" />
        <span>FHM <b>MOTOR</b></span>
      </a>
      <nav class="pnav-links" :class="{ open }">
        <a href="#/" @click.prevent="keBagian('beranda')">Beranda</a>
        <a href="#/" @click.prevent="keBagian('layanan')">Layanan</a>
        <a href="#/" @click.prevent="keBagian('keunggulan')">Keunggulan</a>
        <a href="#/" @click.prevent="keBagian('lokasi')">Lokasi</a>
        <template v-if="currentUser">
          <a href="#/dashboard" class="btn btn-red btn-sm"><span>Buka Dashboard</span></a>
        </template>
        <template v-else>
          <a href="#/login" class="btn btn-ghost btn-sm"><span>Masuk</span></a>
          <a href="#/register" class="btn btn-red btn-sm"><span>Daftar</span></a>
        </template>
      </nav>
      <button class="burger" @click="open = !open" aria-label="Buka menu"><Icon name="menu" /></button>
    </div>
  </header>

  <main><slot /></main>

  <footer class="pfoot">
    <div class="container pfoot-grid">
      <div>
        <div class="brand">
          <img :src="logo" alt="" />
          <span>FHM <b>MOTOR</b></span>
        </div>
        <p>Service &amp; sparepart motor. Cepat, tepat, terpercaya.</p>
      </div>
      <div>
        <h5>Kontak</h5>
        <ul>
          <li>{{ kontak.alamat }}</li>
          <li>WA: {{ kontak.nomorTampil }}</li>
          <li>IG: {{ kontak.instagram }}</li>
        </ul>
      </div>
      <div>
        <h5>Akses</h5>
        <ul>
          <li><a href="#/login">Masuk</a></li>
          <li><a href="#/register">Daftar Akun</a></li>
        </ul>
      </div>
    </div>
    <div class="copy">&copy; {{ new Date().getFullYear() }} <b>FHM MOTOR</b>. Semua hak dilindungi.</div>
  </footer>
</template>
