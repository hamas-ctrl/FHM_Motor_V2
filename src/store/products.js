// Aksi untuk data produk (dipakai Admin dan Operator)
import { db, nextId } from './db.js'

export const productById = (id) => db.products.find((p) => p.id === Number(id))

export function addProduct(data) {
  const p = { ...data, id: nextId(db.products) }
  db.products.push(p)
  return p
}

export function updateProduct(id, data) {
  const p = productById(id)
  if (p) Object.assign(p, data)
}

export function removeProduct(id) {
  db.products = db.products.filter((p) => p.id !== Number(id))
}

export function setStock(id, stok) {
  const p = productById(id)
  if (p) p.stok = Math.max(0, Math.floor(Number(stok) || 0))
}
