# RakLab

Aplikasi web pengelolaan inventaris peralatan Laboratorium Teknik Informatika Universitas Pasundan. RakLab membantu mencatat aset laboratorium, memantau ketersediaan unit siap pinjam, mencari barang berdasarkan nama atau lokasi rak, serta memperbarui dan menghapus data secara langsung.

## Fitur Utama

- **Ringkasan Stok Real-Time**: Menampilkan jumlah jenis barang, total unit, dan unit siap dipinjam beserta catatan barang terbaru di halaman utama.
- **Pencarian & Filter Kategori**: Pencarian kata kunci pada nama barang dan lokasi rak, dilengkapi filter kategori (`Komputer`, `Jaringan`, `Elektronika`, `Perkakas`, `Umum`).
- **Pengelolaan Data (CRUD)**: Tambah barang baru, ubah detail barang (nama, kategori, jumlah unit, lokasi rak/ruang melalui pilihan dropdown, tanggal pembelian, dan status ketersediaan), serta hapus barang dengan konfirmasi.
- **Tampilan Responsif**: Tabel data terstruktur untuk layar desktop dan kartu ringkas untuk layar perangkat seluler.
- **Health Check API**: Menyediakan endpoint `/api/health/live` dan `/api/health/ready` untuk pemantauan kesiapan layanan dan koneksi database.

## Model Data (`Item`)

| Kolom | Tipe Data | Keterangan |
|---|---|---|
| `id` | `Int` | Nomor aset otomatis (tampil sebagai `RL-0001`, dst.) |
| `name` | `String` | Nama barang atau perangkat |
| `category` | `String` | Kategori barang (`Komputer`, `Jaringan`, `Elektronika`, `Perkakas`, `Umum`) |
| `quantity` | `Int` | Jumlah unit tersedia di rak |
| `location` | `String` | Lokasi rak atau ruangan laboratorium |
| `isAvailable` | `Boolean` | Status siap dipinjam atau sedang dipakai |
| `purchasedAt` | `DateTime` | Tanggal pembelian barang |
| `createdAt` / `updatedAt` | `DateTime` | Waktu pencatatan dan pembaruan otomatis |

## Teknologi

- **Next.js (App Router)** & **TypeScript**
- **Prisma ORM** & **PostgreSQL (Supabase)**
- **Tailwind CSS**, **Radix UI (`shadcn/ui`)**, **Magic UI**, & **Aceternity UI**
- **Zod** untuk validasi input dan **Vitest** untuk pengujian unit
