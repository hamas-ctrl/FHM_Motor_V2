<script setup>
import { urlGambar } from '../utils.js'
import { kontak } from '../data/catalog.js'

const logo = urlGambar('logo.jpeg')
</script>

<template>
  <div class="auth-page">
    <aside class="auth-side">
      <div class="shape red s1"></div>
      <div class="shape gray s2"></div>
      <div class="auth-side-in">
        <img :src="logo" alt="Logo FHM MOTOR" class="auth-logo" />
        <h2><span class="metal">Selamat Datang di</span><br /><span class="red-text">FHM MOTOR</span></h2>
        <p>Service &amp; sparepart motor. Masuk untuk belanja oli, booking servis, dan memantau pesanan Anda.</p>
        <ul class="auth-points">
          <li>Cepat, tepat, terpercaya</li>
          <li>Melayani Honda, Yamaha, Suzuki, Kawasaki</li>
          <li>{{ kontak.jam[0].hari }}: {{ kontak.jam[0].waktu }}</li>
        </ul>
      </div>
    </aside>
    <section class="auth-main">
      <a href="#/" class="auth-back">&larr; Kembali ke beranda</a>
      <slot />
    </section>
  </div>
</template>
