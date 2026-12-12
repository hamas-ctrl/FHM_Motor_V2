<script setup>
import { kontak, layanan, keunggulan, merek } from '../../data/catalog.js'
import { currentUser } from '../../store/auth.js'
import { urlGambar, waLink } from '../../utils.js'
import Icon from '../../components/Icon.vue'

const logo = urlGambar('logo.jpeg')
const banner = urlGambar('banner.jpeg')
const wa = waLink(kontak.wa, 'Halo FHM MOTOR, saya mau tanya soal servis motor.')

const peran = [
  { judul: 'Pelanggan', ikon: 'user', poin: ['Belanja oli motor online', 'Booking servis tanpa antre', 'Pantau status pesanan & servis'] },
  { judul: 'Operator', ikon: 'service', poin: ['Kelola antrian servis harian', 'Proses pesanan masuk', 'Perbarui stok produk'] },
  { judul: 'Admin', ikon: 'dashboard', poin: ['Ringkasan penjualan & pendapatan', 'Kelola produk dan harga', 'Kelola akun pengguna'] }
]
</script>

<template>
  <!-- HERO -->
  <section class="hero" id="beranda">
    <div class="shape red h1"></div>
    <div class="shape gray h2"></div>
    <div class="shape silver h3"></div>
    <div class="shape red h4"></div>
    <div class="container hero-grid">
      <div>
        <div class="hero-tag">Service &amp; Sparepart Motor</div>
        <h1>
          <span class="metal">Motor Bermasalah?</span><br />
          <span class="pill"><span>Serahkan Pada Kami</span></span>
        </h1>
        <p class="lead">
          Bengkel motor yang <b>cepat, tepat, dan terpercaya</b>. Tune up, service, karburator &amp; injeksi,
          ganti oli, sampai tambal ban untuk motor matic, bebek, dan sport.
        </p>
        <div class="hero-cta">
          <a v-if="currentUser" href="#/dashboard" class="btn btn-red btn-lg"><span>Buka Dashboard</span></a>
          <template v-else>
            <a href="#/login" class="btn btn-red btn-lg"><span>Masuk</span></a>
            <a href="#/register" class="btn btn-ghost btn-lg"><span>Daftar Gratis</span></a>
          </template>
        </div>
        <div class="hero-stats">
          <div><strong class="metal">3 Jenis</strong><span>Matic · Bebek · Sport</span></div>
          <div><strong class="metal">4 Merek</strong><span>Honda · Yamaha · Suzuki · Kawasaki</span></div>
          <div><strong class="metal">{{ layanan.length }} Layanan</strong><span>Lengkap dalam satu tempat</span></div>
        </div>
      </div>
      <div class="hero-logo"><img :src="logo" alt="FHM MOTOR - Cepat, Tepat, Terpercaya" /></div>
    </div>
  </section>

  <div class="brands">
    <div class="container brands-in">
      <small>Melayani semua merek</small>
      <div class="brand-list"><span v-for="m in merek" :key="m" :class="'b-' + m.toLowerCase()">{{ m }}</span></div>
    </div>
  </div>

  <!-- KEUNGGULAN -->
  <section class="sec" id="keunggulan">
    <div class="container">
      <div class="sec-head">
        <span class="eyebrow">Kenapa FHM MOTOR</span>
        <h2><span class="metal">Cepat · Tepat ·</span> <span class="red-text">Terpercaya</span></h2>
        <p>Tiga prinsip yang kami pegang setiap kali motor Anda masuk bengkel.</p>
      </div>
      <div class="grid-4">
        <div class="feat" v-for="k in keunggulan" :key="k.judul">
          <div class="ico"><Icon :name="k.ikon" /></div>
          <h3>{{ k.judul }}</h3>
          <p>{{ k.teks }}</p>
        </div>
      </div>
    </div>
  </section>

  <!-- LAYANAN -->
  <section class="sec sec-dark" id="layanan">
    <div class="container">
      <div class="sec-head">
        <span class="eyebrow">Layanan Kami</span>
        <h2><span class="metal">Apa Saja Yang</span> <span class="red-text">Bisa Kami Kerjakan</span></h2>
        <p>Satu bengkel untuk semua kebutuhan motor Anda, dari perawatan rutin sampai perbaikan.</p>
      </div>
      <div class="grid-3">
        <div class="svc" v-for="s in layanan" :key="s.judul">
          <div class="ico"><Icon :name="s.ikon" /></div>
          <h3>{{ s.judul }}</h3>
          <p>{{ s.teks }}</p>
        </div>
      </div>
    </div>
  </section>

  <!-- BANNER -->
  <section class="sec sec-banner">
    <div class="container">
      <div class="banner-frame"><img :src="banner" alt="Banner FHM MOTOR - Service & Sparepart Motor" loading="lazy" /></div>
    </div>
  </section>

  <!-- LOKASI -->
  <section class="sec sec-dark" id="lokasi">
    <div class="container">
      <div class="sec-head">
        <span class="eyebrow">Lokasi &amp; Kontak</span>
        <h2><span class="metal">Kunjungi</span> <span class="red-text">Bengkel Kami</span></h2>
        <p>Datang langsung atau hubungi kami lewat WhatsApp.</p>
      </div>
      <div class="loc-grid">
        <div class="loc-info">
          <div class="info-box">
            <div class="ico"><Icon name="pin" /></div>
            <div><h4>Alamat</h4><p>{{ kontak.alamat }}</p></div>
          </div>
          <div class="info-box">
            <div class="ico"><Icon name="clock" /></div>
            <div class="grow">
              <h4>Jam Operasional</h4>
              <ul><li v-for="j in kontak.jam" :key="j.hari"><span>{{ j.hari }}</span><span>{{ j.waktu }}</span></li></ul>
            </div>
          </div>
          <div class="info-box">
            <div class="ico"><Icon name="phone" /></div>
            <div>
              <h4>WhatsApp &amp; Instagram</h4>
              <p><a :href="wa" target="_blank" rel="noopener">{{ kontak.nomorTampil }}</a> · {{ kontak.instagram }}</p>
            </div>
          </div>
        </div>
        <div class="map-box">
          <iframe :src="kontak.mapSrc" title="Lokasi FHM MOTOR" style="border: 0" allowfullscreen loading="lazy"
                  referrerpolicy="strict-origin-when-cross-origin"></iframe>
        </div>
      </div>
    </div>
  </section>

  <section class="cta-end">
    <div class="container">
      <h2>Jangan Tunggu Motor Mogok.<br />Servis Sekarang!</h2>
      <p>Masuk atau daftar akun untuk booking servis dan belanja oli motor.</p>
      <a :href="currentUser ? '#/dashboard' : '#/register'" class="btn btn-light btn-lg"><span>{{ currentUser ? 'Buka Dashboard' : 'Daftar Gratis' }}</span></a>
    </div>
  </section>
</template>
