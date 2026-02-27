# Bookshelf App Starter Project

Ini adalah starter project untuk siswa yang sedang mengerjakan tugas akhir kelas Belajar Membuat Front-End Web untuk Pemula.

## Panduan Pengelolaan Proyek

Proyek ini adalah aplikasi pencatatan buku (Bookshelf App) yang berjalan di browser dan menyimpan data menggunakan `localStorage`.

### Cara Menjalankan

Disarankan menjalankan melalui server lokal agar perilaku browser konsisten.

- Opsi A (paling mudah): gunakan ekstensi “Live Server” di VS Code, lalu buka `index.html`.
- Opsi B (tanpa ekstensi, pakai Python):
  - buka terminal di folder proyek
  - jalankan py -m http.server 8000
  - buka http://localhost:8000/index.html

### Troubleshooting (Python)

- Jika halaman blank/ERR_ABORTED, pastikan URL yang dibuka adalah `http://localhost:8000/index.html` (bukan hanya `http://localhost:8000/`).
- Jika terminal Python menampilkan log seperti `GET /@vite/client 404`, itu aman diabaikan. Proyek ini bukan Vite; request tersebut biasanya berasal dari sistem preview/ekstensi dan tidak memengaruhi fungsionalitas aplikasi.
- Jika port 8000 dipakai, gunakan port lain, misalnya `py -m http.server 5500` lalu buka `http://localhost:5500/index.html`.
- Jika perintah `py` tidak dikenali:
  - coba `python -m http.server 8000`
  - atau install Python dari python.org dan pastikan “Add Python to PATH” aktif.

### Fitur yang Tersedia

- Menambah buku melalui form “Tambah Buku Baru”
- Dua rak buku:
  - “Belum selesai dibaca” (`isComplete: false`)
  - “Selesai dibaca” (`isComplete: true`)
- Memindahkan buku antar rak (tombol status)
- Menghapus buku
- Pencarian buku berdasarkan judul (title)
- Edit buku (mengisi form dari item, lalu submit untuk menyimpan perubahan)

### Penyimpanan Data (localStorage)

- Key: `BOOKSHELF_APP_BOOKS`
- Bentuk data: array of object

```js
{
  id: string | number,
  title: string,
  author: string,
  year: number,
  isComplete: boolean,
}
```

### Struktur Berkas

- `index.html`: struktur tampilan + styling sederhana.
- `main.js`: seluruh logika aplikasi (state, event, render, localStorage).

### Alur Utama di main.js

- Inisialisasi: memuat data dari `localStorage`, lalu render rak.
- Tambah/Edit: submit form `#bookForm` akan menambah buku baru atau memperbarui buku yang sedang diedit.
- Pindah rak: tombol `bookItemIsCompleteButton` mengubah `isComplete`.
- Hapus: tombol `bookItemDeleteButton` menghapus buku dari state dan `localStorage`.
- Cari: input/form pencarian memfilter daftar berdasarkan `title`.

### Cara Reset Data (untuk testing)

- Buka DevTools → Application/Storage → Local Storage → hapus key `BOOKSHELF_APP_BOOKS`, lalu refresh halaman.

## Ketentuan Pengerjaan Tugas

Untuk mempermudah penilaian submission yang dikirim, Anda perlu memahami ketentuan-ketentuan berikut dalam mengerjakan tugas ini.

- Anda dilarang mengedit atau menghapus atribut `data-testid` pada elemen-elemen HTML.
- Ini masih berkaitan dengan poin sebelumnya. Jika Anda memiliki kebutuhan seperti styling elemen dan perlu menambahkan atribut seperti class, itu tidak dilarang selama atribut `data-testid` beserta nilainya tidak diubah atau dihapus.
- Dalam menampilkan data-data buku, Anda wajib memberikan beberapa atribut pada setiap elemennya.

  - `data-bookid`: menampung nilai ID masing-masing buku.
  - `data-testid`: penanda jenis data buku yang ditampilkan. Berikut daftarnya.
    - `bookItem`: elemen kontainer yang menampung data-data buku.
    - `bookItemTitle`: judul buku
    - `bookItemAuthor`: penulis buku
    - `bookItemYear`: tahun rilis buku
    - `bookItemIsCompleteButton`: tombol untuk mengubah kondisi buku dari “Belum selesai dibaca” menjadi “Selesai dibaca” atau sebaliknya.
    - `bookItemDeleteButton`: tombol untuk menghapus buku.
    - `bookItemEditButton`: tombol untuk mengubah data buku.

  Agar pengerjaan tugas lebih mudah, Anda dapat mengikuti templat buku berikut.

```html
<div data-bookid="{{ ID_buku }}" data-testid="bookItem">
  <h3 data-testid="bookItemTitle">{{ judul_buku }}</h3>
  <p data-testid="bookItemAuthor">Penulis: {{ penulis_buku }}</p>
  <p data-testid="bookItemYear">Tahun: {{ tahun_rilis_buku }}</p>
  <div>
    <button data-testid="bookItemIsCompleteButton">{{ tombol_untuk_ubah_kondisi }}</button>
    <button data-testid="bookItemDeleteButton">{{ tombol_untuk_hapus }}</button>
    <button data-testid="bookItemEditButton">{{ tombol_untuk_edit }}</button>
  </div>
</div>
```

Selamat mengerjakan dan sukses selalu!
