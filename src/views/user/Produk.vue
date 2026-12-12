<script setup>
import { ref, computed } from 'vue'
import { db } from '../../store/db.js'
import { kategori } from '../../data/catalog.js'
import { addToCart, cartCount } from '../../store/cart.js'
import { showToast } from '../../store/toast.js'
import { rupiah, STOK_MENIPIS } from '../../utils.js'
import ProductThumb from '../../components/ProductThumb.vue'
import Icon from '../../components/Icon.vue'

const cari = ref('')
const kat = ref('Semua')
const urut = ref('default')
const daftarKat = ['Semua', ...kategori]

const hasil = computed(() => {
  const q = cari.value.trim().toLowerCase()
  let list = db.products.filter((p) =>
    (kat.value === 'Semua' || p.kategori === kat.value) &&
    (!q || (p.nama + ' ' + p.kekentalan).toLowerCase().includes(q))
  )
  if (urut.value === 'murah') list = [...list].sort((a, b) => a.harga - b.harga)
  if (urut.value === 'mahal') list = [...list].sort((a, b) => b.harga - a.harga)
  if (urut.value === 'nama') list = [...list].sort((a, b) => a.nama.localeCompare(b.nama))
  return list
})

function tambah(p) {
  const r = addToCart(p.id)
  showToast(r.ok ? `${p.nama} ditambahkan.` : r.message, r.ok ? 'ok' : 'err')
}
function reset() {
  cari.value = ''
  kat.value = 'Semua'
  urut.value = 'default'
}
</script>

<template>
  <div class="toolbar">
    <div class="search"><Icon name="search" /><input v-model="cari" type="search" placeholder="Cari oli, mis. matic, 10W-40, gardan..." aria-label="Cari produk" /></div>
    <select v-model="urut" aria-label="Urutkan">
      <option value="default">Urutan awal</option>
      <option value="murah">Harga terendah</option>
      <option value="mahal">Harga tertinggi</option>
      <option value="nama">Nama A–Z</option>
    </select>
    <a href="#/keranjang" class="btn btn-red"><span><Icon name="cart" /> Keranjang ({{ cartCount }})</span></a>
  </div>

  <div class="chips">
    <button v-for="k in daftarKat" :key="k" class="chip" :class="{ on: kat === k }" @click="kat = k">{{ k }}</button>
  </div>
  <p class="result">Menampilkan {{ hasil.length }} dari {{ db.products.length }} produk</p>

  <div class="products" v-if="hasil.length">
    <article class="pcard" v-for="p in hasil" :key="p.id">
      <div class="pcard-img">
        <span class="tag" v-if="p.label">{{ p.label }}</span>
        <ProductThumb :produk="p" />
      </div>
      <div class="pcard-body">
        <span class="pcat">{{ p.kategori }}</span>
        <h3>{{ p.nama }}</h3>
        <div class="spec"><span v-if="p.kekentalan && p.kekentalan !== '-'">{{ p.kekentalan }}</span><span>{{ p.volume }}</span></div>
        <p>{{ p.deskripsi }}</p>
        <div class="stok" :class="{ low: p.stok <= STOK_MENIPIS }">{{ p.stok ? 'Stok: ' + p.stok : 'Stok habis' }}</div>
        <div class="pcard-foot">
          <span class="price">{{ rupiah(p.harga) }}</span>
          <button class="btn btn-red btn-sm" :disabled="!p.stok" @click="tambah(p)"><span>+ Keranjang</span></button>
        </div>
      </div>
    </article>
  </div>
  <div class="empty" v-else>
    <strong>Produk tidak ditemukan</strong>
    <p>Coba kata kunci atau kategori lain.</p>
    <button class="btn btn-red" @click="reset"><span>Reset pencarian</span></button>
  </div>
</template>
