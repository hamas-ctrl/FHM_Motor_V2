# FHM MOTOR - Website Bengkel (Vue 3 + Vite)

Website bengkel dengan **landing page publik**, **login 3 peran (User, Admin, Operator)**, dan
**dashboard yang berbeda untuk tiap peran**. Semua halaman berjalan di sisi browser; data disimpan di `localStorage`.

## Menjalankan
```bash
npm install
npm run dev        # buka http://localhost:5173
npm run build      # hasil produksi di folder dist/
```

## Akun demo
| Peran | Email | Password |
|---|---|---|
| User | user@fhm.com | user123 |
| Admin | admin@fhm.com | admin123 |
| Operator | operator@fhm.com | operator123 |

Pendaftaran di halaman Daftar selalu membuat akun **User**. Akun Admin/Operator dibuat oleh Admin
(menu Kelola Pengguna).

## Alur halaman
```
Landing (publik) -> Login (pilih User/Admin/Operator) -> Dashboard sesuai peran -> Keluar -> Landing
```

| Alamat | Siapa | Isi |
|---|---|---|
| `#/` | Publik | Info singkat bengkel, layanan, lokasi |
| `#/login`, `#/register` | Tamu | Masuk (3 peran) dan daftar akun User |
| `#/dashboard` | Semua peran | Tampilan berbeda untuk User / Admin / Operator |
| `#/produk`, `#/keranjang`, `#/booking` | User | Katalog oli, keranjang + checkout, booking servis |
| `#/pesanan`, `#/antrian` | Admin, Operator | Proses pesanan produk dan antrian servis |
| `#/admin/produk`, `#/admin/pengguna` | Admin | CRUD produk, kelola akun |
| `#/stok` | Operator | Ubah stok produk |
| `#/profil` | Semua peran | Ubah profil dan password |

Halaman yang tidak sesuai peran otomatis dialihkan (lihat `src/router.js`).

## Struktur proyek
```
src/
  main.js, App.vue, router.js
  components/   layout (Public/Auth/Dash), Icon, Modal, StatCard, ...
  views/
    public/     Landing, Login, Register
    shared/     Dashboard (pemilih peran), Profil, Pesanan, Antrian
    user/       DashboardUser, Produk, Keranjang, Booking
    admin/      DashboardAdmin, KelolaProduk, KelolaPengguna
    operator/   DashboardOperator, Stok
  store/        db (data), auth (login & peran), cart, orders, products
  data/         catalog.js (produk/layanan/kontak), seed.js (data demo), menus.js
  styles/       base.css, landing.css, dashboard.css
public/img/     logo, banner, gambar produk
```

## Mengubah isi
- Alamat, jam buka, WhatsApp, peta, layanan, dan produk awal: `src/data/catalog.js`
- Produk juga bisa diubah langsung dari dashboard Admin (gambar produk boleh diunggah).
- Gambar produk statis: taruh di `public/img/` lalu isi kolom `gambar` dengan nama filenya.

## Catatan keamanan
Login di proyek ini adalah **simulasi** untuk tugas: akun dan password disimpan di browser, jadi tidak
aman untuk website sungguhan. Website sungguhan membutuhkan server dan database.

## Upload ke GitHub
```bash
git add .
git commit -m "Rombak: landing page, login 3 peran, dashboard per peran"
git push origin main
```
