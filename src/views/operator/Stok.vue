<script setup>
import { ref, computed } from 'vue'
import { db } from '../../store/db.js'
import { setStock } from '../../store/products.js'
import { showToast } from '../../store/toast.js'
import { STOK_MENIPIS } from '../../utils.js'
import ProductThumb from '../../components/ProductThumb.vue'
import Icon from '../../components/Icon.vue'

// Operator hanya mengubah jumlah stok (harga & data produk dikelola Admin)
const cari = ref('')
const hanyaMenipis = ref(false)

const hasil = computed(() => {
  const q = cari.value.trim().toLowerCase()
  return db.products.filter((p) => (!hanyaMenipis.value || p.stok <= STOK_MENIPIS) && (!q || p.nama.toLowerCase().includes(q)))
})

function ubah(p, nilai) {
  setStock(p.id, nilai)
  showToast(`Stok ${p.nama} → ${p.stok}`)
}
</script>

<template>
  <div class="toolbar">
    <div class="search"><Icon name="search" /><input v-model="cari" type="search" placeholder="Cari produk..." aria-label="Cari produk" /></div>
    <label class="check-inline"><input v-model="hanyaMenipis" type="checkbox" /> Hanya stok menipis</label>
  </div>

  <div class="card table-card" v-if="hasil.length">
    <div class="table-wrap">
      <table>
        <thead><tr><th>Produk</th><th>Kategori</th><th class="num">Stok</th><th>Ubah stok</th></tr></thead>
        <tbody>
          <tr v-for="p in hasil" :key="p.id">
            <td><div class="cell-prod"><ProductThumb :produk="p" /><div><strong>{{ p.nama }}</strong><small>{{ p.volume }}</small></div></div></td>
            <td>{{ p.kategori }}</td>
            <td class="num"><span class="stok" :class="{ low: p.stok <= STOK_MENIPIS }">{{ p.stok }}</span></td>
            <td>
              <div class="qty">
                <button @click="ubah(p, p.stok - 1)" :disabled="p.stok <= 0" aria-label="Kurangi stok">&minus;</button>
                <input type="number" min="0" :value="p.stok" class="qty-input" :aria-label="'Stok ' + p.nama" @change="ubah(p, $event.target.value)" />
                <button @click="ubah(p, p.stok + 1)" aria-label="Tambah stok">+</button>
                <button class="btn btn-ghost btn-sm" @click="ubah(p, p.stok + 10)"><span>+10</span></button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
  <div class="empty" v-else><strong>Produk tidak ditemukan</strong></div>
</template>
