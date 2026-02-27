pengantar

Selamat! Akhirnya Anda telah sampai di penghujung pembelajaran. Anda telah mempelajari banyak hal.

Browser Object Model (BOM) dan Document Object Model (DOM) untuk memanipulasi konten atau styling halaman web.
Bermain dengan event pada elemen HTML untuk memberikan suatu instruksi. Selain itu, Anda mampu mengubah konten website melalui teknik manipulasi DOM pada saat event terjadi.
Dua jenis penyimpanan yang dapat mempertahankan data Anda di aplikasi web, yaitu localStorage dan sessionStorage.
Terakhir, Anda sudah mampu membuat website untuk mengelola daftar To-Do dengan baik menggunakan teknik manipulasi DOM, Event, dan Web Storage.
Untuk bisa lulus dan mendapatkan sertifikat dari kelas ini, Anda harus mengerjakan tugas, yakni membuat proyek pencatatan buku sesuai kriteria. Tim reviewer akan memeriksa pekerjaan Anda dan memberikan umpan balik pada proyek yang dibuat.

Tujuan Akhir
Submission ini akan meminta Anda membuat aplikasi dengan tema aplikasi pencatatan buku. Ini kita namakan “Bookshelf App”. Aplikasi tersebut Anda butuhkan sebagai salah satu syarat untuk lulus dari kelas ini. Kami mengedepankan kreativitas Anda dalam membangun aplikasi, tetapi pastikan aplikasi yang dibuat memenuhi kriteria yang akan kami jelaskan.

ketentuan tugas

Anda wajib menggunakan starter project untuk menggarap proyek submission ini. Starter project ini hanya berisi satu berkas HTML dan JavaScript. Silakan gunakan link berikut untuk mendapatkannya.

bookshelf-app-starter-project.zip


Tata Cara Pengerjaan Tugas
Berikut tata cara dalam pengerjaan tugas:

Unduh proyek yang tertera pada tautan di atas.
Ekstrak berkas ZIP tersebut dan pastikan terdapat tiga berkas yang dikeluarkan, yaitu index.html, main.js, dan README.md.
Pada berkas index.html, kami telah menyediakan templat HTML aplikasi. Namun, ada ketentuan-ketentuan yang berlaku jika ingin melakukan kustomisasi. Pastikan Anda membaca bagian Ketentuan Pengerjaan Tugas sebelum mulai mengerjakan tugas, ya.
Ketentuan Pengerjaan Tugas juga dapat Anda lihat pada berkas README.md.
Anda bisa memanfaatkan main.js untuk menulis kode JavaScript.
Tip!
Berkas README.md ditulis dengan format markdown. Agar Anda nyaman membaca isi berkasnya, kami sarankan untuk memanfaatkan markdown viewer. VSCode memiliki fitur markdown viewer dengan menekan tombol “Open Preview to the Side” (CTRL+Shift+V) sembari membuka berkas markdown tersebut.

Berikut tampilan markdown viewer di VSCode.

dos-148ca53fcdaa8ec9265f932752a31ada20240625130622.jpeg



Ketentuan Pengerjaan Tugas
Untuk mempermudah penilaian submission yang dikirim, Anda perlu memahami ketentuan-ketentuan berikut dalam mengerjakan tugas ini.

Anda wajib menggunakan starter project yang telah kami sediakan.
Anda dilarang mengedit atau menghapus atribut data-testid pada elemen-elemen HTML tertentu.
Ini masih berkaitan dengan poin sebelumnya. Jika Anda memiliki kebutuhan seperti styling elemen dan perlu menambahkan atribut seperti class, itu tidak dilarang selama atribut data-testid beserta nilainya tidak diubah atau dihapus.
Dalam menampilkan data-data buku, Anda wajib memberikan beberapa atribut pada setiap elemennya.
data-bookid: menampung nilai ID masing-masing buku.
data-testid: penanda jenis data buku yang ditampilkan. Berikut daftarnya.
bookItem: elemen kontainer yang menampung data-data buku.
bookItemTitle: judul buku
bookItemAuthor: penulis buku
bookItemYear: tahun rilis buku
bookItemIsCompleteButton: tombol untuk mengubah kondisi buku dari “Belum selesai dibaca” menjadi “Selesai dibaca” atau sebaliknya.
bookItemDeleteButton: tombol untuk menghapus buku.
Agar pengerjaan tugas lebih mudah, Anda dapat mengikuti templat berikut untuk menampilkan setiap buku. Kode bercetak tebal adalah atribut elemen wajib yang harus hadir.

<div data-bookid="123123123" data-testid="bookItem">
  <h3 data-testid="bookItemTitle">Judul Buku 1</h3>
  <p data-testid="bookItemAuthor">Penulis: Penulis Buku 1</p>
  <p data-testid="bookItemYear">Tahun: 2030</p>
  <div>
    <button data-testid="bookItemIsCompleteButton">Selesai dibaca</button>
    <button data-testid="bookItemDeleteButton">Hapus buku</button>
    <button data-testid="bookItemEditButton">Edit buku</button>
  </div>
</div>


kriteria wajib 

Buatlah aplikasi web yang dapat memasukan data buku ke dalam rak, memindahkan data buku antar rak, dan menghapus data buku dari rak.
Untuk lebih jelasnya, ada lima kriteria wajib yang harus Anda penuhi.
Kriteria Wajib 1: Gunakan localStorage sebagai Penyimpanan
•	Data buku yang ditampilkan pada rak-rak harus dapat bertahan walaupun halaman web ditutup. Dengan begitu, Anda harus menyimpan data buku pada localStorage.
•	Setiap buku harus berupa objek JavaScript yang membawa beberapa data berikut. Pastikan nama properti beserta tipe data value-nya juga sesuai.
Format objek beserta tipe data nilainya.
{
  id: string | number,
  title: string,
  author: string,
  year: number,
  isComplete: boolean,
}
Berikut contoh implementasi data buku riilnya.
{
  id: 3657848524,
  title: 'Harry Potter and the Philosopher\'s Stone',
  author: 'J.K Rowling',
  year: 1997,
  isComplete: false,
}

Kriteria Wajib 2: Mampu Menambahkan Buku
•	Aplikasi harus mampu menyimpan buku baru menggunakan formulir yang telah disediakan dalam starter project.
•	ID buku harus dihasilkan secara otomatis dan unik. Tipsnya, Anda dapat memanfaatkan timestamp sebagai nilainya. Nilai timestamp dapat diperoleh dengan kode new Date().getTime() atau Number(new Date()).
•	Formulir setidaknya bisa menghasilkan empat data berikut.
o	title: judul buku.
o	author: penulis buku.
o	year: tahun rilis buku bertipe number.
o	isComplete: kondisi apakah sudah selesai dibaca atau belum.

Kriteria Wajib 3: Memiliki Dua Rak Buku
•	Aplikasi wajib memiliki 2 Rak buku, yakni “Belum selesai dibaca” dan “Selesai dibaca”.
•	Rak "Belum selesai dibaca" hanya menyimpan buku-buku dengan isComplete bernilai false.
•	Rak "Selesai dibaca" hanya menyimpan buku-buku dengan isComplete bernilai true.

Kriteria Wajib 4: Dapat Memindahkan Buku Antar Rak
Buku-buku dalam rak harus dapat dipindahkan ke rak lainnya, baik "Belum selesai dibaca" maupun "Selesai dibaca". Pastikan perubahan ini juga tersimpan dalam localStorage.

Kriteria Wajib 5: Dapat Menghapus Data Buku
Buku yang ditampilkan pada rak, baik itu "Belum selesai dibaca" maupun "Selesai dibaca" harus dapat dihapus. Selain menghilang dari halaman, data buku dalam localStorage juga harus terhapus.



kriteria opsional

Selain kriteria utama, ada kriteria opsional juga yang dapat Anda penuhi agar mendapat penilaian yang lebih tinggi.
Kriteria Opsional 1: Menambahkan Fitur Pencarian Buku
Memiliki fitur pencarian buku yang telah disimpan dan ditampilkan pada rak sesuai dengan title buku yang dituliskan pada kolom pencarian.
Kriteria Opsional 2: Menambahkan Fitur Edit Buku
Selain dapat menambahkan baru, buku-buku yang telah tersimpan diharapkan dapat diedit.

referensi

Agar memiliki bayangan bentuk aplikasi yang harus dibangun, kami memiliki aplikasi yang bisa Anda jadikan referensi. Silakan akses aplikasinya menggunakan link berikut.

bookshelfappsdicoding.netlify.app https://bookshelfappsdicoding.netlify.app/
Selengkapnya, Anda bisa simak video singkat berikut.



penilaiian

Submission Anda akan dinilai oleh reviewer dengan penilaian bintang berskala 1-5. Penilaian ini akan diukur berdasarkan parameter yang akan kita jelaskan. Anda dapat menerapkan beberapa saran untuk mendapatkan nilai tinggi. Berikut daftarnya.
•	Menerapkan kriteria opsional pertama: Menambahkan Fitur Pencarian Buku.
•	Menerapkan kriteria opsional kedua: Menambahkan Fitur Edit Buku.
Detail penilaian submission sebagai berikut.
 
Hanya memenuhi kriteria wajib, tetapi terindikasi plagiat seperti menggunakan proyek orang lain dan hanya mengubah kontennya saja.
 
Hanya memenuhi kriteria wajib, tetapi tidak lebih baik dari latihan yang diberikan.
 
Hanya memenuhi kriteria wajib.
 
Semua kriteria wajib terpenuhi dan menerapkan minimal satu kriteria opsional di atas.
 
Semua kriteria wajib terpenuhi dan menerapkan minimal seluruh kriteria opsional di atas.



