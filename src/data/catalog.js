// Data awal (seed). Diambil dari data.js website lama milik FHM MOTOR.
// Setelah dijalankan pertama kali, data disalin ke localStorage dan dapat diubah lewat dashboard Admin.
// STOK adalah contoh, silakan sesuaikan.

export const kontak = {
  "alamat": "Jln.Desa Wanakarta, Ruko Bakso Khayalan",
  "nomorTampil": "0878 4696 1119",
  "jam": [
    {
      "hari": "Senin – Sabtu",
      "waktu": "09.00 – 21.00"
    },
    {
      "hari": "Minggu",
      "waktu": "Tutup"
    }
  ],
  "instagram": "@fhmmotorofficial",
  "mapSrc": "https://www.google.com/maps/embed?pb=!1m10!1m8!1m3!1d437.29142070417004!2d106.06336457688604!3d-5.985921558019719!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sid!2sid!4v1795517425343!5m2!1sid!2sid",
  "wa": "6287846961119"
}

export const kategori = ["Oli Matic","Oli Bebek","Oli Sport","Oli Gardan","Oli Lainnya"]

export const merek = ['HONDA', 'YAMAHA', 'SUZUKI', 'Kawasaki']

export const layanan = [
  {
    "judul": "Tune Up Semua Jenis",
    "ikon": "tune",
    "teks": "Menyetel ulang mesin agar tarikan halus, tenaga optimal, dan bahan bakar lebih irit.",
    "poin": [
      "Motor matic",
      "Motor bebek",
      "Motor sport"
    ]
  },
  {
    "judul": "Service Motor",
    "ikon": "service",
    "teks": "Pemeriksaan dan perawatan menyeluruh supaya motor tetap aman dan awet dipakai harian.",
    "poin": [
      "Cek mesin & kelistrikan",
      "Cek rem, rantai/CVT, kampas"
    ]
  },
  {
    "judul": "Karburator & Injeksi",
    "ikon": "bbm",
    "teks": "Pembersihan dan penyetelan sistem bahan bakar agar mesin tidak brebet dan mudah dihidupkan.",
    "poin": [
      "Service karburator",
      "Pembersihan & cek injeksi"
    ]
  },
  {
    "judul": "Ganti Oli",
    "ikon": "oli",
    "teks": "Oli segar menjaga mesin tetap dingin dan terlumasi. Perawatan paling mudah, manfaatnya paling besar.",
    "poin": [
      "Oli mesin",
      "Oli gardan (matic)"
    ]
  },
  {
    "judul": "Spareparts",
    "ikon": "gear",
    "teks": "Tersedia berbagai sparepart motor untuk kebutuhan penggantian dan perbaikan.",
    "poin": [
      "Konsultasi pilihan sparepart",
      "Dipasang langsung mekanik"
    ]
  },
  {
    "judul": "Bongkar Pasang Motor",
    "ikon": "bongkar",
    "teks": "Pembongkaran dan perakitan ulang untuk perbaikan berat atau penggantian komponen mesin.",
    "poin": [
      "Perbaikan mesin",
      "Ganti komponen dalam"
    ]
  },
  {
    "judul": "Tambal Ban",
    "ikon": "ban",
    "teks": "Ban bocor? Ditangani cepat supaya perjalanan Anda tidak terhenti lama.",
    "poin": [
      "Tubeless & biasa",
      "Cek tekanan angin"
    ]
  }
]

export const opsiLayanan = ["Tune Up","Service Motor","Karburator & Injeksi","Ganti Oli","Beli / Pasang Sparepart","Bongkar Pasang Motor","Tambal Ban","Belum tahu (konsultasi dulu)"]

export const keunggulan = [
  {
    "judul": "Pengerjaan Cepat",
    "ikon": "clock",
    "teks": "Antrean tertata dan mekanik bekerja efisien, sehingga motor Anda cepat kembali dipakai."
  },
  {
    "judul": "Diagnosa Tepat",
    "ikon": "target",
    "teks": "Masalah dicek dulu sampai ketemu sumbernya, jadi perbaikan tepat sasaran."
  },
  {
    "judul": "Terpercaya",
    "ikon": "shield",
    "teks": "Penjelasan jujur dan terbuka: apa yang rusak, apa yang perlu diganti, dan berapa biayanya."
  },
  {
    "judul": "Sparepart & Oli Lengkap",
    "ikon": "oli",
    "teks": "Tersedia berbagai oli dan sparepart motor, jadi tidak perlu keliling mencari."
  }
]

export const produkAwal = [
  {
    "id": 1,
    "nama": "Oli Mesin Matic MPX2 AHM Oil SAE 10W-30 0,8 L",
    "kategori": "Oli Matic",
    "kekentalan": "10W-30",
    "volume": "0,8 L",
    "harga": 55000,
    "deskripsi": "Oli harian untuk motor matic. Mesin lebih halus dan tarikan ringan.",
    "label": "Terlaris",
    "gambar": "oli-mpx.jpg",
    "stok": 40
  },
  {
    "id": 2,
    "nama": "Oli Mesin Matic Shell advance SAE 10W-40 0,8 L",
    "kategori": "Oli Matic",
    "kekentalan": "10W-40",
    "volume": "0,8 L",
    "harga": 58000,
    "deskripsi": "Sedikit lebih kental, cocok untuk motor matic yang sering dipakai jauh.",
    "gambar": "shell-advance.jpg",
    "stok": 35
  },
  {
    "id": 3,
    "nama": "Oli Mesin Matic Full Synthetic 0,8 L",
    "kategori": "Oli Matic",
    "kekentalan": "10W-30",
    "volume": "0,8 L",
    "harga": 95000,
    "deskripsi": "Perlindungan mesin lebih lama dan tahan panas untuk pemakaian berat.",
    "label": "Premium",
    "gambar": "",
    "stok": 12
  },
  {
    "id": 4,
    "nama": "Oli Mesin Bebek SAE 20W-50 1 L",
    "kategori": "Oli Bebek",
    "kekentalan": "20W-50",
    "volume": "1 L",
    "harga": 60000,
    "deskripsi": "Oli standar motor bebek dengan kopling manual, tahan pemakaian harian.",
    "gambar": "",
    "stok": 30
  },
  {
    "id": 5,
    "nama": "Oli Mesin Bebek SAE 10W-40 1 L",
    "kategori": "Oli Bebek",
    "kekentalan": "10W-40",
    "volume": "1 L",
    "harga": 65000,
    "deskripsi": "Lebih encer, membantu mesin cepat bersirkulasi saat dihidupkan pagi hari.",
    "gambar": "",
    "stok": 28
  },
  {
    "id": 6,
    "nama": "Oli Mesin Sport 4T SAE 10W-40 1 L",
    "kategori": "Oli Sport",
    "kekentalan": "10W-40",
    "volume": "1 L",
    "harga": 80000,
    "deskripsi": "Dirancang untuk motor sport berputaran tinggi dan kopling basah.",
    "label": "Sport",
    "gambar": "",
    "stok": 25
  },
  {
    "id": 7,
    "nama": "Oli Mesin Sport Full Synthetic 1 L",
    "kategori": "Oli Sport",
    "kekentalan": "10W-40",
    "volume": "1 L",
    "harga": 135000,
    "deskripsi": "Tahan panas dan gesekan tinggi, cocok untuk berkendara agresif.",
    "gambar": "",
    "stok": 8
  },
  {
    "id": 8,
    "nama": "Oli Gardan Matic 120 ml",
    "kategori": "Oli Gardan",
    "kekentalan": "80W-90",
    "volume": "120 ml",
    "harga": 15000,
    "deskripsi": "Melumasi gigi transmisi akhir motor matic. Ganti tiap beberapa kali ganti oli mesin.",
    "gambar": "",
    "stok": 60
  },
  {
    "id": 9,
    "nama": "Oli Gardan Matic 150 ml",
    "kategori": "Oli Gardan",
    "kekentalan": "80W-90",
    "volume": "150 ml",
    "harga": 18000,
    "deskripsi": "Ukuran lebih besar untuk matic yang kapasitas gardannya lebih banyak.",
    "gambar": "",
    "stok": 55
  },
  {
    "id": 10,
    "nama": "Oli Mesin Motor Bebek Ekonomis 800 ml",
    "kategori": "Oli Bebek",
    "kekentalan": "20W-50",
    "volume": "0,8 L",
    "harga": 42000,
    "deskripsi": "Pilihan hemat untuk perawatan rutin motor bebek.",
    "gambar": "",
    "stok": 20
  },
  {
    "id": 11,
    "nama": "Oli Samping 2T 1 L",
    "kategori": "Oli Lainnya",
    "kekentalan": "2T",
    "volume": "1 L",
    "harga": 40000,
    "deskripsi": "Khusus motor 2 tak yang memakai oli samping.",
    "gambar": "",
    "stok": 15
  },
  {
    "id": 12,
    "nama": "Oli Shockbreaker / Fork 1 L",
    "kategori": "Oli Lainnya",
    "kekentalan": "SAE 10",
    "volume": "1 L",
    "harga": 70000,
    "deskripsi": "Untuk peredam kejut depan agar suspensi tetap empuk dan stabil.",
    "gambar": "",
    "stok": 10
  },
  {
    "id": 13,
    "nama": "Pembersih Mesin (Engine Flush) 300 ml",
    "kategori": "Oli Lainnya",
    "kekentalan": "-",
    "volume": "300 ml",
    "harga": 35000,
    "deskripsi": "Dipakai sebelum ganti oli untuk membersihkan kerak di dalam mesin.",
    "gambar": "",
    "stok": 18
  },
  {
    "id": 14,
    "nama": "Oli Rantai (Chain Lube) 150 ml",
    "kategori": "Oli Lainnya",
    "kekentalan": "-",
    "volume": "150 ml",
    "harga": 30000,
    "deskripsi": "Menjaga rantai tidak berkarat dan berisik.",
    "gambar": "",
    "stok": 22
  }
]
