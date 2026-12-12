<script setup>
import { reactive, ref } from 'vue'
import { cartLines, cartTotal, setQty, removeFromCart, clearCart, checkout } from '../../store/cart.js'
import { currentUser as user } from '../../store/auth.js'
import { showToast } from '../../store/toast.js'
import { kontak } from '../../data/catalog.js'
import { rupiah, waLink } from '../../utils.js'
import ProductThumb from '../../components/ProductThumb.vue'

const form = reactive({ metode: 'Ambil di Bengkel', catatan: '' })
const metode = ['Ambil di Bengkel', 'Transfer Bank', 'QRIS']
const selesai = ref(null) // pesanan yang baru dibuat

function buat() {
  const r = checkout(form)
  if (!r.ok) return showToast(r.message, 'err')
  selesai.value = r.order
  form.catatan = ''
}

function pesanWa(o) {
  const baris = o.items.map((i, n) => `${n + 1}. ${i.nama} x${i.qty}`).join('\n')
  return waLink(kontak.wa, `Halo FHM MOTOR, saya sudah membuat pesanan ${o.id}:\n${baris}\nTotal: ${rupiah(o.total)}\nAtas nama: ${user.value.nama}`)
}
</script>

<template>
  <!-- PESANAN BERHASIL -->
  <section class="card success" v-if="selesai">
    <div class="ok-mark">&#10003;</div>
    <h2>Pesanan berhasil dibuat!</h2>
    <p class="muted">Nomor pesanan Anda:</p>
    <div class="order-id">{{ selesai.id }}</div>
    <div class="sum">
      <div class="sum-row" v-for="i in selesai.items" :key="i.id"><span>{{ i.nama }} &times; {{ i.qty }}</span><b>{{ rupiah(i.harga * i.qty) }}</b></div>
      <div class="sum-row total"><span>Total ({{ selesai.metode }})</span><b>{{ rupiah(selesai.total) }}</b></div>
    </div>
    <p class="muted">Operator kami akan memproses pesanan Anda. Pantau statusnya di Dashboard.</p>
    <div class="row-btn">
      <a :href="pesanWa(selesai)" target="_blank" rel="noopener" class="btn btn-red"><span>Konfirmasi via WhatsApp</span></a>
      <a href="#/dashboard" class="btn btn-ghost"><span>Ke Dashboard</span></a>
      <a href="#/produk" class="btn btn-ghost" @click="selesai = null"><span>Belanja Lagi</span></a>
    </div>
  </section>

  <!-- KERANJANG KOSONG -->
  <div class="empty" v-else-if="!cartLines.length">
    <strong>Keranjang masih kosong</strong>
    <p>Pilih oli yang Anda butuhkan di halaman Produk.</p>
    <a href="#/produk" class="btn btn-red"><span>Lihat Produk</span></a>
  </div>

  <!-- ISI KERANJANG -->
  <div class="cart-layout" v-else>
    <section class="card">
      <div class="card-head"><h3>Barang di Keranjang</h3><button class="link danger" @click="clearCart">Kosongkan</button></div>
      <div class="cart-row" v-for="l in cartLines" :key="l.id">
        <ProductThumb :produk="l.product" />
        <div class="grow">
          <strong>{{ l.product.nama }}</strong>
          <small>{{ rupiah(l.product.harga) }} · stok {{ l.product.stok }}</small>
          <div class="qty">
            <button @click="setQty(l.id, l.qty - 1)" aria-label="Kurangi">&minus;</button>
            <b>{{ l.qty }}</b>
            <button @click="setQty(l.id, l.qty + 1)" :disabled="l.qty >= l.product.stok" aria-label="Tambah">+</button>
          </div>
        </div>
        <div class="right">
          <b>{{ rupiah(l.product.harga * l.qty) }}</b>
          <button class="link danger" @click="removeFromCart(l.id)">Hapus</button>
        </div>
      </div>
    </section>

    <aside class="card summary">
      <h3>Ringkasan</h3>
      <div class="sum-row total"><span>Total</span><b>{{ rupiah(cartTotal) }}</b></div>
      <div class="field">
        <label for="metode">Metode pembayaran <small class="muted">(simulasi)</small></label>
        <select id="metode" v-model="form.metode"><option v-for="m in metode" :key="m">{{ m }}</option></select>
      </div>
      <div class="field">
        <label for="catatan">Catatan (opsional)</label>
        <textarea id="catatan" v-model="form.catatan" rows="2" placeholder="Contoh: diambil sore hari"></textarea>
      </div>
      <button class="btn btn-red btn-block btn-lg" @click="buat"><span>Buat Pesanan</span></button>
      <a href="#/produk" class="btn btn-ghost btn-block"><span>Lanjut Belanja</span></a>
    </aside>
  </div>
</template>
