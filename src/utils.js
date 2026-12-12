// Fungsi bantu umum
export const rupiah = (n) => 'Rp ' + Number(n || 0).toLocaleString('id-ID')

export const tanggalPendek = (iso) =>
  new Date(iso).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })

export const tanggalJam = (iso) =>
  new Date(iso).toLocaleString('id-ID', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })

export const hariIni = () => {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

export const inisial = (nama = '') =>
  nama.trim().split(/\s+/).slice(0, 2).map((s) => s[0]?.toUpperCase() || '').join('') || '?'

export const urlGambar = (nama) => (nama ? `${import.meta.env.BASE_URL}img/${nama}` : '')

export const STOK_MENIPIS = 10

export function waLink(nomor, pesan) {
  return `https://wa.me/${nomor}?text=${encodeURIComponent(pesan)}`
}
