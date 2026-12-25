# Romantic Anniversary Website

## 1. Project Overview

**Romantic Anniversary Website** adalah website statis bergaya editorial romantis yang dibuat sebagai hadiah digital sekaligus album kenangan perjalanan hubungan pasangan.

Website ini dibangun menggunakan **HTML5**, **CSS3**, dan **Vanilla JavaScript** murni tanpa backend, database, framework, maupun library eksternal yang tidak diperlukan. Semua konten (nama pasangan, tanggal jadian, foto kenangan, cerita, hingga isi surat cinta) dapat diubah langsung melalui satu file konfigurasi JavaScript.

---

## 2. Features

- **Cinematic Opening Slideshow**: Pembuka layar penuh dengan pergantian foto lembut (*fade-in/fade-out*), efek zoom perlahan (*Ken Burns effect*), teks `"A Little Story About Us"` yang beralih menjadi `"Happy Anniversary"` setelah slideshow selesai, serta tombol `"Explore Our Story"` dan `"Replay Slideshow"`.
- **Romantic Hero Section**: Menampilkan judul `"Happy Anniversary"`, nama pasangan, tanggal anniversary, foto utama pasangan bergaya editorial, serta kutipan romantis.
- **Our Story**: Bagian cerita perjalanan hubungan dengan tata letak asimetris, ornamen bunga *botanical*, dan efek foto kertas sobek (*torn paper*).
- **Live Love Counter**: Penghitung durasi hubungan otomatis secara *real-time* (Tahun, Bulan, Hari, Jam, Menit, Detik) menggunakan objek `Date` JavaScript.
- **Our Memories Gallery**: Galeri foto kenangan bergaya gabungan editorial, polaroid scrapbook, dan *torn paper* dengan ukuran bervariasi dan animasi *scroll reveal*.
- **Interactive Lightbox**: Menampilkan foto penuh beserta tanggal dan cerita singkat saat foto diklik, lengkap dengan tombol Previous/Next, penutup modal, serta dukungan keyboard (`Escape`, panah kiri/kanan).
- **Little Moments**: Kartu editorial untuk momen-momen kecil seperti *Our First Meeting*, *Our Favorite Day*, *Little Things I Love*, dan *Moments I Never Forget*.
- **Interactive Love Letter**: Ilustrasi amplop dengan segel lilin (*wax seal*) dan tombol `"Open My Letter"`. Saat diklik, amplop terbuka lembut dan menampilkan kertas surat cream bertipografi tulisan tangan (*handwritten*).
- **Background Music**: Pemutar musik lokal (`assets/music/background-music.mp3`) dengan tombol Play/Pause, pengatur volume, ikon equalizer animasi saat diputar, serta berjalan setelah interaksi pengguna (tanpa *autoplay* paksa).
- **Soft Animation**: Animasi halus menggunakan CSS transitions, *scroll reveal* berbasis `IntersectionObserver`, *floating hearts* secukupnya, serta menghormati pengaturan `prefers-reduced-motion`.
- **Responsive Design**: Dirancang dengan pendekatan *mobile-first* agar rapi di smartphone, tablet, laptop, maupun desktop tanpa *horizontal overflow*.

---

## 3. Project Structure

```text
anniv/
├── index.html                  # Struktur halaman utama website (8 section, lightbox, music player)
├── README.md                   # Dokumentasi project
├── css/
│   └── style.css               # Styling palet warna, tipografi editorial, torn paper, animasi, dan responsif
├── js/
│   └── script.js               # Konfigurasi konten terpusat (anniversaryConfig) dan seluruh logika interaktif
└── assets/
    ├── images/
    │   ├── opening-1.jpg       # Foto slide pembuka 1
    │   ├── opening-2.jpg       # Foto slide pembuka 2
    │   ├── opening-3.jpg       # Foto slide pembuka 3
    │   ├── main-photo.jpg      # Foto utama pasangan di section Hero
    │   ├── memory-1.jpg        # Foto kenangan 1 (juga dipakai di Our Story)
    │   ├── memory-2.jpg        # Foto kenangan 2
    │   ├── memory-3.jpg        # Foto kenangan 3
    │   └── closing-photo.jpg   # Foto favorit pasangan di section Forever & Always
    ├── music/
    │   └── README-music.txt    # Panduan singkat penempatan file background-music.mp3
    └── decorations/
        └── flowers.png         # Ilustrasi dekorasi bunga botanical
```

---

## 4. Installation & Setup

Project ini bersifat statis sehingga **tidak memerlukan instalasi Node.js, npm, database, maupun backend**.

1. Download atau clone folder project ini ke komputer kamu.
2. Buka folder project menggunakan **Visual Studio Code**.
3. Pastikan seluruh folder dan file (`index.html`, `css/style.css`, `js/script.js`, dan `assets/`) berada di tempatnya.
4. Jalankan website menggunakan ekstensi **Live Server** di VS Code atau buka `index.html` langsung melalui browser.

---

## 5. Customization Guide

Buka file `js/script.js`, lalu ubah bagian `anniversaryConfig` di baris paling atas sesuai data pasanganmu:

```javascript
const anniversaryConfig = {
  coupleNames: "Nama Pasangan",
  anniversaryDate: "2025-05-18", // Format YYYY-MM-DD (dipakai untuk Hero & Love Counter)
  anniversaryMessage: "Every moment with you is special.",

  openingImages: [
    "assets/images/opening-1.jpg",
    "assets/images/opening-2.jpg",
    "assets/images/opening-3.jpg"
  ],

  mainPhoto: "assets/images/main-photo.jpg",

  story: {
    title: "How Our Pages Began",
    image: "assets/images/memory-1.jpg",
    paragraphs: [
      "Paragraf pertama cerita hubungan...",
      "Paragraf kedua..."
    ]
  },

  memories: [
    {
      image: "assets/images/memory-1.jpg",
      date: "18 Mei 2025",
      caption: "Cerita singkat kenangan pertama.",
      size: "tall" // Pilihan: "tall", "wide", atau "square"
    }
  ],

  littleMoments: [
    {
      title: "Our First Meeting",
      story: "Cerita singkat momen pertama...",
      image: "" // Kosongkan "" untuk ilustrasi bunga minimalis, atau isi path foto
    }
  ],

  loveLetter: {
    salutation: "Untukmu, yang selalu menjadi rumah,",
    paragraphs: [
      "Isi paragraf surat anniversary..."
    ],
    closing: "Dengan sepenuh hati,",
    signature: "Selalu milikmu"
  },

  closing: {
    image: "assets/images/closing-photo.jpg",
    headline: "To More Memories Together",
    message: "Kalimat penutup anniversary..."
  },

  music: {
    src: "assets/music/background-music.mp3",
    title: "Our Song",
    defaultVolume: 0.5
  }
};
```

Ringkasan hal yang paling sering diubah di `anniversaryConfig`:
- **Nama pasangan**: Ubah `coupleNames`.
- **Tanggal anniversary**: Ubah `anniversaryDate` dengan format `"YYYY-MM-DD"`.
- **Foto slideshow**: Ubah daftar path di `openingImages`.
- **Foto utama**: Ubah `mainPhoto` (dan `mainPhotoCaption` bila perlu).
- **Foto kenangan, tanggal, dan caption**: Ubah objek di dalam array `memories`.
- **Isi surat anniversary**: Ubah `salutation`, `paragraphs`, `closing`, dan `signature` di dalam `loveLetter`.
- **Background music**: Ubah `music.src` dan `music.defaultVolume`.

---

## 6. Adding Photos

Untuk menambahkan foto kenangan baru ke galeri **Our Memories**:

1. Siapkan file foto (misalnya `memory-4.jpg`) dan salin ke folder `assets/images/`.
2. Buka `js/script.js` dan cari array `memories` di dalam `anniversaryConfig`.
3. Tambahkan objek baru di dalam array `memories`:
   ```javascript
   {
     image: "assets/images/memory-4.jpg",
     date: "20 Agustus 2025",
     caption: "Cerita singkat tentang momen di foto ini.",
     size: "wide"
   }
   ```
4. Simpan file `js/script.js`.
5. Refresh halaman di browser. Foto baru otomatis muncul di galeri dan bisa dibuka di Lightbox.

---

## 7. Adding Background Music

1. Siapkan file musik berformat `.mp3`.
2. Ubah nama file menjadi `background-music.mp3` lalu salin ke folder `assets/music/`.
3. Pastikan konfigurasi di `js/script.js` mengarah ke file tersebut:
   ```javascript
   music: {
     src: "assets/music/background-music.mp3",
     title: "Our Song",
     defaultVolume: 0.5
   }
   ```
4. Klik tombol **Play Music** di sudut kanan bawah halaman untuk memutar lagu dan atur volume melalui slider di sebelahnya.

---

## 8. Running the Website

Cara paling disarankan untuk menjalankan website adalah menggunakan **Live Server** di Visual Studio Code:

1. Buka folder project di Visual Studio Code.
2. Pasang ekstensi **Live Server** (oleh Ritwick Dey) jika belum terpasang.
3. Klik kanan pada file `index.html` di panel Explorer.
4. Pilih **Open with Live Server**.
5. Browser akan membuka alamat lokal (biasanya `http://127.0.0.1:5500/index.html`) dan website siap digunakan.

---

## 9. Troubleshooting

- **Foto tidak muncul (muncul kotak "Photo Ready to Add")**
  - Pastikan nama file foto di folder `assets/images/` sama persis (termasuk huruf besar/kecil dan ekstensi `.jpg` atau `.png`) dengan yang tertulis di `js/script.js`.
- **Musik tidak dapat diputar**
  - Pastikan file `background-music.mp3` sudah diletakkan di folder `assets/music/`.
  - Browser memblokir suara otomatis sebelum ada klik pengguna, jadi pastikan kamu menekan tombol **Play Music** terlebih dahulu.
- **Love Counter tidak berjalan atau menampilkan pesan tanggal tidak valid**
  - Periksa `anniversaryDate` di `js/script.js` dan pastikan formatnya adalah `"YYYY-MM-DD"`, misalnya `"2025-05-18"`.
- **Animasi tidak muncul**
  - Periksa apakah perangkat atau sistem operasi kamu mengaktifkan mode *Reduce Motion* (`prefers-reduced-motion`). Jika aktif, website memang menonaktifkan animasi bergerak demi kenyamanan aksesibilitas.
- **Tampilan terlihat kurang rapi saat pengujian layar sempit**
  - Lakukan *hard refresh* (`Ctrl + Shift + R` di Windows) untuk memastikan file `css/style.css` terbaru sudah dimuat oleh browser.

---

## 10. Credits

Dibangun menggunakan **HTML5**, **CSS3**, dan **Vanilla JavaScript** sebagai *romantic digital memory book* statis tanpa dependensi framework maupun backend.
