# Sistem Informasi Mahasiswa & Program Studi

Aplikasi full-stack untuk mengelola data mahasiswa dan program studi. Aplikasi ini terdiri dari REST API berbasis Express dan MongoDB, serta single-page application berbasis React yang mengonsumsi API menggunakan Axios.

## Fitur

- Registrasi dan login pengguna dengan JWT.
- Password disimpan menggunakan hashing bcrypt.
- CRUD data mahasiswa.
- CRUD data program studi.
- Endpoint baca data dapat diakses secara publik.
- Endpoint tambah, ubah, dan hapus dilindungi token JWT.
- Pencarian mahasiswa berdasarkan nama.
- Validasi form mahasiswa dan program studi di sisi frontend.
- Pagination, filter `prodiId`, sorting, dan pemilihan field pada endpoint mahasiswa.

## Teknologi

- **Frontend:** React, Vite, React Router, Axios
- **Backend:** Node.js, Express, Mongoose
- **Database:** MongoDB atau MongoDB Atlas
- **Autentikasi:** JWT dan bcrypt

## Struktur Folder

```text
latihan-mandiri-23-25/
├── backend/
│   ├── controllers/
│   ├── middlewares/
│   ├── models/
│   ├── routes/
│   ├── app.js
│   └── .env.example
└── frontend/
    ├── src/
    │   ├── api/
    │   └── components/
    ├── index.html
    └── .env.example
```

## Prasyarat

- Node.js 18 atau versi lebih baru.
- npm.
- MongoDB lokal atau akun MongoDB Atlas.

## Instalasi dan Menjalankan Backend

Buka terminal pada folder `backend`, lalu jalankan:

```bash
npm install
```

Buat file `.env` berdasarkan `.env.example`:

```env
MONGODB_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/paw2db
JWT_SECRET=ganti-dengan-string-acak-yang-panjang-dan-rahasia
PORT=3000
```

Kemudian jalankan server:

```bash
npm start
```

Backend tersedia di `http://localhost:3000`.

## Instalasi dan Menjalankan Frontend

Buka terminal kedua pada folder `frontend`, lalu jalankan:

```bash
npm install
```

Buat file `.env` berdasarkan `.env.example`:

```env
VITE_API_BASE_URL=http://localhost:3000
```

Jalankan aplikasi React:

```bash
npm run dev
```

Buka alamat yang ditampilkan Vite, biasanya `http://localhost:5173`.

## Alur Penggunaan

1. Pastikan MongoDB aktif dan backend sudah berjalan.
2. Buat akun melalui `POST /auth/register` menggunakan Postman atau REST client.
3. Login melalui aplikasi frontend atau `POST /auth/login`.
4. Gunakan halaman Mahasiswa untuk melihat, menambah, mengubah, dan menghapus data.
5. Gunakan halaman Program Studi untuk mengelola data program studi.

## Endpoint API

Semua endpoint menggunakan base URL `http://localhost:3000`.

| Method | Endpoint | Auth | Keterangan |
|---|---|---|---|
| `GET` | `/` | Tidak | Mengecek status API |
| `POST` | `/auth/register` | Tidak | Registrasi pengguna |
| `POST` | `/auth/login` | Tidak | Login dan mendapatkan token JWT |
| `GET` | `/mahasiswa` | Tidak | Mengambil daftar mahasiswa |
| `GET` | `/mahasiswa/:id` | Tidak | Mengambil satu mahasiswa |
| `POST` | `/mahasiswa` | Ya | Menambah mahasiswa |
| `PUT` | `/mahasiswa/:id` | Ya | Mengubah mahasiswa |
| `DELETE` | `/mahasiswa/:id` | Ya | Menghapus mahasiswa |
| `GET` | `/prodi` | Tidak | Mengambil daftar program studi |
| `GET` | `/prodi/:id` | Tidak | Mengambil satu program studi |
| `POST` | `/prodi` | Ya | Menambah program studi |
| `PUT` | `/prodi/:id` | Ya | Mengubah program studi |
| `DELETE` | `/prodi/:id` | Ya | Menghapus program studi |

Untuk endpoint yang membutuhkan autentikasi, kirim header berikut:

```http
Authorization: Bearer <token>
```

Contoh request:

```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"rahasia123"}'

curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"rahasia123"}'
```

Endpoint `GET /mahasiswa` mendukung query berikut:

```text
GET /mahasiswa?page=1&limit=10&prodiId=<id>&sort=createdAt&fields=nama,nim
```

## Perintah NPM

### Backend

```bash
npm start       # menjalankan API
```

### Frontend

```bash
npm run dev     # menjalankan server development
npm run build   # membuat build production
npm run preview # melihat hasil build production
npm run lint    # menjalankan pemeriksaan lint
```

## Catatan Keamanan

- Jangan commit file `.env` ke repository.
- Gunakan `JWT_SECRET` yang panjang, acak, dan tidak dibagikan.
- Token JWT disimpan di `localStorage` frontend dan otomatis dikirim oleh interceptor Axios.
- Token JWT yang diterbitkan backend berlaku selama 24 jam.
- Jika token kedaluwarsa atau tidak valid, frontend akan menghapus token tersebut dan pengguna perlu login kembali.
