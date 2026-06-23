# AutoQC - Quality Control Monitoring System

AutoQC adalah sistem monitoring Quality Control. Proyek ini mendukung dua mode operasional:
1. **Standalone Mode (Direkomendasikan/Default)**: Frontend berjalan secara mandiri 100% di browser. Seluruh dummy data dan operasi CRUD (seperti menandai alert terbaca) dikelola langsung di sisi klien menggunakan `localStorage` dengan simulasi latensi jaringan (100ms). **Tidak membutuhkan database MongoDB maupun backend server Python untuk berjalan.**
2. **Full-Stack Mode**: Menggunakan backend FastAPI dan database MongoDB lokal untuk penyimpanan persisten.

Komponen proyek:
- **Frontend**: Aplikasi web SPA berbasis React.js (menggunakan Tailwind CSS, Craco, dan SWR) yang dikelola menggunakan **pnpm**.
- **Backend**: REST API berbasis FastAPI (Python 3.12, MongoDB dengan Motor AsyncIO) yang dikelola menggunakan **uv**.
- **Database**: MongoDB yang dijalankan melalui Docker.

---

## 🛠️ Prasyarat (Prerequisites)

Pastikan peralatan berikut sudah terinstal di sistem Anda:
1. **Node.js** (v20 ke atas, direkomendasikan v26+)
2. **Python** (v3.12 ke atas)
3. **Docker & Docker Compose** (untuk menjalankan MongoDB)
4. **uv** (Python package manager super cepat)
5. **pnpm** (Node package manager yang efisien)

---

## 🚀 Langkah-Langkah Setup

### 1. Menjalankan Database MongoDB (Docker)
Gunakan Docker untuk menjalankan MongoDB dengan cepat pada port default `27017`:
```bash
docker run -d --name mongodb -p 27017:27017 mongo:latest
```
Untuk menghentikan atau menjalankan kembali container di masa mendatang:
```bash
docker stop mongodb
docker start mongodb
```

### 2. Setup Backend (Python & uv)
Masuk ke direktori `backend`, dan lakukan sinkronisasi proyek menggunakan `uv`:
```bash
cd backend

# Sinkronisasi dependensi proyek menggunakan lockfile
uv sync
```
*Catatan: Proyek backend ini sudah dikonfigurasi menggunakan standar modern `pyproject.toml` dan `uv.lock`. Dependensi berbahaya `emergentintegrations` telah dihapus secara permanen.*

#### Konfigurasi Environment (.env)
File `.env` telah dibuat secara otomatis di dalam direktori `backend/` dengan konfigurasi sebagai berikut:
```env
MONGO_URL=mongodb://localhost:27017
DB_NAME=autoqc
CORS_ORIGINS=http://localhost:3000
```

### 3. Setup Frontend (React & pnpm)
Masuk ke direktori `frontend` dan instal dependensi menggunakan `pnpm`:
```bash
cd ../frontend

# Menginstal dependensi
pnpm install
```
*Catatan: Berkas `yarn.lock` lama telah dihapus untuk menghindari konflik antar-package manager. Konfigurasi `pnpm-workspace.yaml` telah ditambahkan untuk mengizinkan script post-install dari dependencies (`core-js`) sesuai aturan pnpm v11.*

#### Konfigurasi Environment (.env)
File `.env` telah dibuat di dalam direktori `frontend/` dengan konfigurasi sebagai berikut:
```env
REACT_APP_BACKEND_URL=http://localhost:8000
DISABLE_ESLINT_PLUGIN=true
```
*Catatan: `DISABLE_ESLINT_PLUGIN=true` diaktifkan karena versi ESLint v9 yang digunakan memiliki opsi CLI yang tidak kompatibel dengan Create React App v5 secara bawaan. Menonaktifkannya memungkinkan aplikasi melakukan kompilasi dengan lancar.*

---

## 🖥️ Cara Menjalankan Aplikasi

### Pilihan A: Mode Standalone (Tercepat & Direkomendasikan)
Cukup jalankan frontend dev server saja. Aplikasi akan otomatis menggunakan simulasi basis data di browser.
```bash
cd frontend
pnpm run start
```
Aplikasi frontend akan terbuka di browser Anda pada alamat [http://localhost:3000](http://localhost:3000) dan siap digunakan sepenuhnya.

---

### Pilihan B: Mode Full-Stack
Jika Anda ingin menguji integrasi backend FastAPI dengan database MongoDB nyata:

#### Langkah 1: Jalankan MongoDB (Docker)
Pastikan kontainer Docker MongoDB Anda berjalan:
```bash
docker start mongodb
```

#### Langkah 2: Jalankan Backend Server
Dari direktori `backend`, jalankan server FastAPI menggunakan `uv run`:
```bash
cd backend
uv run fastapi dev server.py --host 127.0.0.1 --port 8000
```
Server akan berjalan di [http://localhost:8000](http://localhost:8000). Saat pertama kali dijalankan, server secara otomatis akan memasukkan data awal (seeding) ke dalam database MongoDB.

#### Langkah 3: Jalankan Frontend Dev Server
Ubah konfigurasi berkas `frontend/.env` jika ingin menyambungkan ke backend nyata (pastikan `REACT_APP_BACKEND_URL` diarahkan ke backend server Anda), lalu jalankan frontend:
```bash
cd frontend
pnpm run start
```

---

## 🧪 Cara Menjalankan Pengujian (Testing)

Proyek ini dilengkapi dengan unit test untuk API backend. Anda dapat menjalankannya dengan langkah berikut:

1. Pastikan backend server lokal Anda sedang berjalan pada port 8000.
2. Dari direktori `backend`, jalankan pengujian menggunakan `pytest` melalui `uv`:
```bash
cd backend
REACT_APP_BACKEND_URL=http://127.0.0.1:8000 uv run pytest
```

---

## 📦 Produksi (Production Build)
Untuk melakukan kompilasi versi produksi dari frontend:
```bash
cd frontend
pnpm run build
```
Hasil build akan berada di direktori `frontend/build/` dan siap dideploy ke web server statis.
