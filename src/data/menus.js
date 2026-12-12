// Menu sidebar untuk setiap peran. Tampilan setelah login berbeda sesuai peran.
export const menus = {
  user: [
    { to: '/dashboard', label: 'Dashboard', icon: 'dashboard' },
    { to: '/produk', label: 'Produk', icon: 'box' },
    { to: '/keranjang', label: 'Keranjang', icon: 'cart', badge: 'cart' },
    { to: '/booking', label: 'Booking Servis', icon: 'service' },
    { to: '/profil', label: 'Profil', icon: 'user' }
  ],
  admin: [
    { to: '/dashboard', label: 'Dashboard', icon: 'dashboard' },
    { to: '/admin/produk', label: 'Kelola Produk', icon: 'box' },
    { to: '/pesanan', label: 'Pesanan', icon: 'list' },
    { to: '/antrian', label: 'Antrian Servis', icon: 'service' },
    { to: '/admin/pengguna', label: 'Kelola Pengguna', icon: 'users' },
    { to: '/profil', label: 'Profil', icon: 'user' }
  ],
  operator: [
    { to: '/dashboard', label: 'Dashboard', icon: 'dashboard' },
    { to: '/antrian', label: 'Antrian Servis', icon: 'service' },
    { to: '/pesanan', label: 'Pesanan', icon: 'list' },
    { to: '/stok', label: 'Stok Produk', icon: 'box' },
    { to: '/profil', label: 'Profil', icon: 'user' }
  ]
}

export const panelName = {
  user: 'Akun Pelanggan',
  admin: 'Panel Admin',
  operator: 'Panel Operator'
}
