<script setup>
import { ref, reactive, computed } from 'vue'
import { db } from '../../store/db.js'
import { addProduct, updateProduct, removeProduct } from '../../store/products.js'
import { kategori } from '../../data/catalog.js'
import { showToast } from '../../store/toast.js'
import { rupiah, STOK_MENIPIS } from '../../utils.js'
import ProductThumb from '../../components/ProductThumb.vue'
import Modal from '../../components/Modal.vue'
import Icon from '../../components/Icon.vue'

const cari = ref('')
const kat = ref('Semua')
const modal = ref(false)
const editId = ref(null)
const form = reactive({ nama: '', kategori: kategori[0], kekentalan: '', volume: '', harga: '', stok: '', label: '', deskripsi: '', gambar: '' })
const error = reactive({})

const hasil = computed(() => {
  const q = cari.value.trim().toLowerCase()
  return db.products.filter((p) => (kat.value === 'Semua' || p.kategori === kat.value) && (!q || p.nama.toLowerCase().includes(q)))
})

function buka(p) {
  Object.keys(error).forEach((k) => delete error[k])
  editId.value = p ? p.id : null
  Object.assign(form, p
    ? { nama: p.nama, kategori: p.kategori, kekentalan: p.kekentalan || '', volume: p.volume || '', harga: p.harga, stok: p.stok, label: p.label || '', deskripsi: p.deskripsi || '', gambar: p.gambar || '' }
    : { nama: '', kategori: kategori[0], kekentalan: '', volume: '', harga: '', stok: '', label: '', deskripsi: '', gambar: '' })
  modal.value = true
}

// Perkecil gambar sebelum disimpan agar localStorage tidak penuh
function pilihGambar(e) {
  const file = e.target.files?.[0]
  if (!file) return
  if (!file.type.startsWith('image/')) return showToast('File harus berupa gambar.', 'err')
  const reader = new FileReader()
  reader.onload = () => {
    const img = new Image()
    img.onload = () => {
      const maks = 480
      const skala = Math.min(1, maks / Math.max(img.width, img.height))
      const c = document.createElement('canvas')
      c.width = Math.round(img.width * skala)
      c.height = Math.round(img.height * skala)
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height)
      form.gambar = c.toDataURL('image/jpeg', 0.8)
    }
    img.src = reader.result
  }
  reader.readAsDataURL(file)
}

function simpan() {
  Object.keys(error).forEach((k) => delete error[k])
  if (form.nama.trim().length < 3) error.nama = 'Nama produk minimal 3 karakter.'
  if (!(Number(form.harga) > 0)) error.harga = 'Harga harus lebih dari 0.'
  if (form.stok === '' || Number(form.stok) < 0) error.stok = 'Stok tidak boleh kosong atau negatif.'
  if (Object.keys(error).length) return
  const data = {
    nama: form.nama.trim(), kategori: form.kategori, kekentalan: form.kekentalan.trim() || '-', volume: form.volume.trim(),
    harga: Math.round(Number(form.harga)), stok: Math.floor(Number(form.stok)), label: form.label.trim(),
    deskripsi: form.deskripsi.trim(), gambar: form.gambar
  }
  if (editId.value) updateProduct(editId.value, data)
  else addProduct(data)
  showToast(editId.value ? 'Produk diperbarui.' : 'Produk ditambahkan.')
  modal.value = false
}

function hapus(p) {
  if (!confirm(`Hapus produk "${p.nama}"?`)) return
  removeProduct(p.id)
  showToast('Produk dihapus.')
}
</script>

<template>
  <div class="toolbar">
    <div class="search"><Icon name="search" /><input v-model="cari" type="search" placeholder="Cari produk..." aria-label="Cari produk" /></div>
    <select v-model="kat" aria-label="Kategori"><option>Semua</option><option v-for="k in kategori" :key="k">{{ k }}</option></select>
    <button class="btn btn-red" @click="buka(null)"><span><Icon name="plus" /> Tambah Produk</span></button>
  </div>

  <div class="card table-card" v-if="hasil.length">
    <div class="table-wrap">
      <table>
        <thead><tr><th>Produk</th><th>Kategori</th><th class="num">Harga</th><th class="num">Stok</th><th>Aksi</th></tr></thead>
        <tbody>
          <tr v-for="p in hasil" :key="p.id">
            <td><div class="cell-prod"><ProductThumb :produk="p" /><div><strong>{{ p.nama }}</strong><small>{{ p.kekentalan !== '-' ? p.kekentalan + ' · ' : '' }}{{ p.volume }}<template v-if="p.label"> · {{ p.label }}</template></small></div></div></td>
            <td>{{ p.kategori }}</td>
            <td class="num"><b>{{ rupiah(p.harga) }}</b></td>
            <td class="num"><span class="stok" :class="{ low: p.stok <= STOK_MENIPIS }">{{ p.stok }}</span></td>
            <td class="actions">
              <button class="icon-btn" @click="buka(p)" :aria-label="'Edit ' + p.nama"><Icon name="edit" /></button>
              <button class="icon-btn danger" @click="hapus(p)" :aria-label="'Hapus ' + p.nama"><Icon name="trash" /></button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
  <div class="empty" v-else><strong>Produk tidak ditemukan</strong></div>

  <Modal v-if="modal" :title="editId ? 'Edit Produk' : 'Tambah Produk'" @close="modal = false">
    <form @submit.prevent="simpan" novalidate>
      <div class="field">
        <label for="f-nama">Nama produk</label>
        <input id="f-nama" v-model="form.nama" type="text" />
        <small class="err" v-if="error.nama">{{ error.nama }}</small>
      </div>
      <div class="row-2">
        <div class="field">
          <label for="f-kat">Kategori</label>
          <select id="f-kat" v-model="form.kategori"><option v-for="k in kategori" :key="k">{{ k }}</option></select>
        </div>
        <div class="field">
          <label for="f-label">Label (opsional)</label>
          <input id="f-label" v-model="form.label" type="text" placeholder="Terlaris / Premium" />
        </div>
      </div>
      <div class="row-2">
        <div class="field"><label for="f-kek">Kekentalan</label><input id="f-kek" v-model="form.kekentalan" type="text" placeholder="10W-30" /></div>
        <div class="field"><label for="f-vol">Volume</label><input id="f-vol" v-model="form.volume" type="text" placeholder="0,8 L" /></div>
      </div>
      <div class="row-2">
        <div class="field">
          <label for="f-harga">Harga (Rp)</label>
          <input id="f-harga" v-model="form.harga" type="number" min="0" />
          <small class="err" v-if="error.harga">{{ error.harga }}</small>
        </div>
        <div class="field">
          <label for="f-stok">Stok</label>
          <input id="f-stok" v-model="form.stok" type="number" min="0" />
          <small class="err" v-if="error.stok">{{ error.stok }}</small>
        </div>
      </div>
      <div class="field">
        <label for="f-desk">Deskripsi</label>
        <textarea id="f-desk" v-model="form.deskripsi" rows="2"></textarea>
      </div>
      <div class="field">
        <label for="f-img">Gambar produk (opsional)</label>
        <div class="img-pick">
          <ProductThumb :produk="{ nama: form.nama, gambar: form.gambar }" />
          <input id="f-img" type="file" accept="image/*" @change="pilihGambar" />
          <button type="button" class="link danger" v-if="form.gambar" @click="form.gambar = ''">Hapus gambar</button>
        </div>
      </div>
      <div class="modal-foot">
        <button type="button" class="btn btn-ghost" @click="modal = false"><span>Batal</span></button>
        <button type="submit" class="btn btn-red"><span>Simpan</span></button>
      </div>
    </form>
  </Modal>
</template>
