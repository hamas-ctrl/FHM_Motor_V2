// Keranjang belanja milik user yang sedang login (disimpan per akun di localStorage)
import { reactive, computed, watch } from 'vue'
import { db } from './db.js'
import { currentUser } from './auth.js'
import { load, save } from './storage.js'
import { buatPesanan } from './orders.js'

const carts = reactive(load('fhm_carts', {}))
watch(carts, (v) => save('fhm_carts', v), { deep: true })

const key = () => currentUser.value?.email

export const cartLines = computed(() => {
  const items = carts[key()] || []
  return items
    .map((i) => ({ id: i.id, qty: i.qty, product: db.products.find((p) => p.id === i.id) }))
    .filter((l) => l.product)
})
export const cartCount = computed(() => cartLines.value.reduce((t, l) => t + l.qty, 0))
export const cartTotal = computed(() => cartLines.value.reduce((t, l) => t + l.qty * l.product.harga, 0))

export function addToCart(id, qty = 1) {
  const e = key()
  const p = db.products.find((x) => x.id === id)
  if (!e || !p) return { ok: false, message: 'Produk tidak ditemukan.' }
  const list = (carts[e] ||= [])
  const ada = list.find((i) => i.id === id)
  const total = (ada ? ada.qty : 0) + qty
  if (total > p.stok) return { ok: false, message: p.stok ? `Stok ${p.nama} hanya ${p.stok}.` : `${p.nama} sedang habis.` }
  if (ada) ada.qty = total
  else list.push({ id, qty })
  return { ok: true, message: 'Ditambahkan ke keranjang.' }
}

export function setQty(id, qty) {
  const e = key()
  const list = carts[e]
  const item = list?.find((i) => i.id === id)
  const p = db.products.find((x) => x.id === id)
  if (!item || !p) return
  if (qty <= 0) return removeFromCart(id)
  item.qty = Math.min(qty, p.stok)
}

export function removeFromCart(id) {
  const e = key()
  if (carts[e]) carts[e] = carts[e].filter((i) => i.id !== id)
}

export function clearCart() {
  const e = key()
  if (e) carts[e] = []
}

// Ubah isi keranjang menjadi pesanan (stok berkurang)
export function checkout({ metode, catatan }) {
  const u = currentUser.value
  if (!u || !cartLines.value.length) return { ok: false, message: 'Keranjang masih kosong.' }
  for (const l of cartLines.value) {
    if (l.qty > l.product.stok) return { ok: false, message: `Stok ${l.product.nama} tidak cukup (tersisa ${l.product.stok}).` }
  }
  const order = buatPesanan(u, cartLines.value, metode, catatan)
  clearCart()
  return { ok: true, order }
}
