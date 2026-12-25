/* ==========================================================================
   KONFIGURASI UTAMA WEBSITE ANNIVERSARY
   Edit bagian `anniversaryConfig` di bawah ini untuk mengganti nama pasangan,
   tanggal jadian, foto kenangan, cerita, momen kecil, isi surat, dan musik
   tanpa perlu mengubah struktur HTML.
   ========================================================================== */

const anniversaryConfig = {
  // 1. NAMA PASANGAN & PESAN UTAMA
  coupleNames: "Danang & Husnul",
  // Format tanggal jadian / anniversary: "YYYY-MM-DD" (digunakan juga untuk Love Counter)
  anniversaryDate: "2024-12-25",
  anniversaryMessage: "Every moment with you is special.",

  // 2. PENGATURAN CINEMATIC OPENING SLIDESHOW (SECTION 1)
  opening: {
    kicker: "Chapter of Us",
    initialHeadline: "A Little Story About Us",
    finalHeadline: "Happy Anniversary",
    subtext: "Every quiet afternoon, every shared laugh, kept gently in one place.",
    slideDurationMs: 3800
  },
  // Daftar foto untuk slideshow pembuka (letakkan file di folder assets/images/)
  openingImages: [
    "assets/images/opening-1.jpg",
    "assets/images/opening-2.jpg",
    "assets/images/opening-3.jpg"
  ],

  // 3. FOTO UTAMA PASANGAN DI HERO (SECTION 2)
  mainPhoto: "assets/images/main-photo.jpg",
  mainPhotoCaption: "Collected Memories",

  // 4. CERITA PERJALANAN HUBUNGAN (SECTION 3 — OUR STORY)
  story: {
    title: "How Our Pages Began",
    image: "assets/images/memory-1.jpg",
    paragraphs: [
      "Awalnya, aku adalah seseorang yang masih merasa canggung untuk memulai. Di satu sisi, ada seseorang yang masih menyimpan ketakutan dari luka masa lalunya, sementara di sisi lain, ada seseorang yang mencoba memberanikan diri untuk memulai sebuah kisah cinta. Tidak semuanya berjalan mudah, tetapi perlahan, dua orang dengan cerita masing-masing mulai belajar untuk saling mengenal, memahami, dan membuka hati.",
      "Seiring berjalannya waktu, kita belajar merayakan hal-hal kecil: jalan sore tanpa tujuan, tawa di tengah hari yang melelahkan, dan rasa tenang karena tahu selalu ada tempat untuk kembali.",
      "Halaman ini adalah arsip kecil dari perjalanan yang sudah kita lewati, dan pengingat hangat untuk semua bab indah yang masih menanti di depan."
    ]
  },

  // 5. GALERI FOTO KENANGAN (SECTION 5 — OUR MEMORIES)
  // Untuk menambah foto baru: salin file ke assets/images/ lalu tambahkan objek baru di array ini.
  // Opsi size: "tall", "wide", atau "square" (boleh dikosongkan untuk pengaturan otomatis).
  memories: [
    {
      image: "assets/images/memory-1.jpg",
      date: "25 April 2025",
      caption: "Dikala itu kamu masih malu-malu menatap mataku, tapi aku tahu di balik senyummu ada rasa yang sama.",
      size: "tall"
    },
    {
      image: "assets/images/memory-2.jpg",
      date: "25 Oktober 2025",
      caption: "Foto sederhana yang selalu berhasil membuat kita tersenyum setiap kali melihatnya lagi.",
      size: "square"
    },
    {
      image: "assets/images/memory-3.jpg",
      date: "01 Desember 2025",
      caption: "Disini aku pertama kali makan sushi bersama kamuu babe hehehe.",
      size: "tall"
    },
    {
      image: "assets/images/memory-4.jpg",
      date: "03 Juli 2025",
      caption: "Salah satu momen favorit kita, menghabiskan waktu bersama dengan berjalan-jalan di TMII dan obrolan tanpa henti.",
      size: "wide"
    },
    {
      image: "assets/images/memory-5.jpg",
      date: "14 Juli 2025",
      caption: "Momen pertama kali kita ke taman kotaa, setelah perkuliahan selesai. Sungguh hari yang menyenangkan dan penuh tawa.",
      size: "wide"
    },
    {
      image: "assets/images/memory-6.jpg",
      date: "26 Juni 2025",
      caption: "Story perjalan dari fotobox ini sangat lucu, penuh emosi, dan membuat kita tertawa setiap kali mengingatnya hehehe.",
      size: "tall"
    },
    {
      image: "assets/images/memory-7.jpg",
      date: "20 September 2025",
      caption: "Foto sederhana saat kita pergi makan miegogo yang sudah tutup dan jadi kenangan indah untuk kita berdua.",
      size: "square"
    },
    {
      image: "assets/images/memory-8.jpg",
      date: "06 Januari 2025",
      caption: "Disini kamu semangat banget buat foto sama aku ayyy :)",
      size: "tall"
    },
    {
      image: "assets/images/memory-9.jpg",
      date: "09 Januari 2026",
      caption: "Saat itu kita pergi ke Ragunan, dan aku masih ingat betapa senang dan melelahkannya kita berdua saat itu.",
      size: "wide"
    },
    {
      image: "assets/images/memory-10.jpg",
      date: "11 Maret 2026",
      caption: "Foto ini melihatkan, betapa indahnya bidadari yang turun saat bulan Ramadhan.",
      size: "wide"
    },
    {
      image: "assets/images/memory-11.jpg",
      date: "31 Maret 2026",
      caption: "Dikala itu kamu masih malu-malu menatap mataku, tapi aku tahu di balik senyummu ada rasa yang sama.",
      size: "tall"
    },
    {
      image: "assets/images/memory-12.jpg",
      date: "15 April 2026",
      caption: "Jalan-jalan siang menjelang sore ditemani dengan tawa, cerita dan burger blenger.",
      size: "square"
    },
    {
      image: "assets/images/memory-13.jpg",
      date: "01 Mei 2026",
      caption: "Momen kita setelah menyelesaikan tugas KP yang bikin stress",
      size: "tall"
    },
    {
      image: "assets/images/memory-14.jpg",
      date: "15 Mei 2026",
      caption: "Potongan kecil dari hari yang penuh tawa, sejuknya alam, dan hangatnya kebersamaan kita.",
      size: "wide"
    },
    {
      image: "assets/images/memory-15.jpg",
      date: "24 Juni 2026",
      caption: "Bukan cuma soal berkas KP yang akhirnya selesai, tapi soal bersyukurnya aku bisa melewati semua proses ini bareng kamu.",
      size: "wide"
    },
    {
      image: "assets/images/memory-16.jpg",
      date: "18 Agustus 2026",
      caption: "Perayaan ulang tahun yang hangat, sederhana, dan selalu terasa lengkap karena ada kamu.",
      size: "tall"
    },
    {
      image: "assets/images/memory-17.jpg",
      date: "08 September 2026",
      caption: "Pose bebas, senyum lepas, dan kue manis yang kalah manis sama momen perayaan birthday itu hehehe.",
      size: "square"
    },
    {
      image: "assets/images/memory-18.jpg",
      date: "29 Oktober 2026",
      caption: "Bukan cuma soal sempro yang akhirnya selesai, tapi soal bersyukurnya aku punya kamu yang selalu ada di setiap langkah perjuanganku.",
      size: "tall"
    },
    { image: "assets/images/memory-19.jpg",
      date: "22 November 2026",
      caption: "Misi sukses nganter Haikal lomba paskibra! nyempetin selfie biar momennya nggak lewat gitu aja hehehe.",
      size: "wide"
    },
    {
      image: "assets/images/memory-20.jpg",
      date: "19 Desember 2026",
      caption: "Udara sejuk Puncak, bunga-bunga bermekaran, dan senyummu yang selalu jadi pemandangan terindah di setiap perjalanan kita.",
      size: "wide"
    }
  ],

  // 6. MOMEN-MOMEN KECIL (SECTION 6 — LITTLE MOMENTS)
  // Isi `image` dengan path foto jika ingin menampilkan foto, atau biarkan "" untuk ilustrasi bunga minimalis.
  littleMoments: [
    {
      title: "Still a bit shy",
      story: "Dikala itu kamu masih malu-malu menatap mataku, tapi aku tahu di balik senyummu ada rasa yang sama.",
      image: "assets/images/memory-1.jpg"
    },
    {
      title: "Our Favorite Day 25",
      story: "Foto sederhana yang selalu berhasil membuat kita tersenyum setiap kali melihatnya lagi.",
      image: "assets/images/memory-2.jpg"
    },
    {
      title: "Little Things I Love",
      story: "Cara kamu memperkenalkan aku tentang hal-hal yang belum pernah aku ketahui sebelumnya.",
      image: "assets/images/memory-3.jpg"
    },
    {
      title: "Moments I Never Forget",
      story: "Setiap tatapan tenang diholiday ini yang diam-diam mengingatkan bahwa bersamamu adalah rumah.",
      image: "assets/images/memory-4.jpg"
    },
    {
      title: "Our Quiet Afternoons",
      story: "Siang hari yang kita habiskan tanpa tujuan, hanya duduk bersama dan membiarkan dunia berlalu di sekitar kita.",
      image: "assets/images/memory-5.jpg"
    },
    {
      title: "Shared Laughter",
      story: "Tawa yang kita bagi, kadang tanpa alasan, tapi selalu terasa begitu tulus dan menghangatkan hati.",
      image: "assets/images/memory-6.jpg"
    },
    {
      title: "Evening Walks",
      story: "Jalan-jalan malam yang sederhana, dengan mencoba makanan baru dan berbicara tentang impian kita.",
      image: "assets/images/memory-7.jpg"
    },
    {
      title: "One of the favorite places",
      story: "Tempat dimana kita mengobrol dengan memamakan dimsum",
      image: "assets/images/memory-8.jpg"
    },  
    {
      title: "Our Little Adventures",
      story: "Lelah berjalan seharian di Ragunan terbayar lunas hanya dengan berdiri berdampingan dan menikmati pemandangan bareng kamu.",
      image: "assets/images/memory-9.jpg"
    },
    {
      title: "My Favorite View",
      story: "Cukup melihat senyummu sang bidadari dari seberang meja seperti ini, semua lelah di hari itu rasanya langsung hilang begitu saja",
      image: "assets/images/memory-10.jpg"
    },
    {
      title: "Closer Than Ever",
      story: "Dua senyum dalam satu frame sederhana, yang diam-diam selalu mengingatkan aku betapa beruntungnya memilikimu",
      image: "assets/images/memory-11.jpg"
    },
    {
      title: "Afternoon Stroll",
      story: "Langkah santai di sore yang teduh, cukup jalan beriringan sambil bercerita tentang apa saja.",
      image: "assets/images/memory-12.jpg"
    },
    {
      title: "Surviving Together",
      story: "Muka lega setelah akhirnya berhasil menaklukkan tugas KP yang bikin pusing semuanya terasa jauh lebih ringan karena dijalani bareng kamu.",
      image: "assets/images/memory-13.jpg"
    },
    {
      title: "Frames in the Breeze",
      story: "Dua lembar fotobox di tengah sejuknya pemandangan hijau, jadi pengingat kecil tentang hari yang penuh tawa dan ketenangan.",
      image: "assets/images/memory-14.jpg"
    },
    {
      title: "Mission Accomplished",
      story: "Akhirnya berkas KP resmi selesai! Terima kasih sudah jadi partner berjuang terbaik dari awal sampai kita bisa tersenyum lega seperti ini.",
      image: "assets/images/memory-15.jpg"
    },
    {
      title: "Make a Wish",
      story: "Kue kecil, lilin menyala, dan doa terbaik di hari ulang tahun. semoga kita selalu bisa merayakan hari-hari spesial seperti ini bersama lagi.",
      image: "assets/images/memory-16.jpg"
    },
    {
      title: "Sweetest Celebration",
      story: "Empat frame kecil penuh pose bebas dan tawa lepas,kue ulang tahunnya memang manis, tapi tetap kalah manis sama momen kita hari itu.",
      image: "assets/images/memory-17.jpg"
    },
    {
      title: "A Proud Milestone",
      story: "Satu langkah besar resmi terlewati di hari sempro. Terima kasih sudah ikut mendampingi, mendoakan, dan merayakan pencapaian ini bareng aku.",
      image: "assets/images/memory-18.jpg"
    },
    {
      title: "Simple Errands, Big Smiles",
      story: "Misi pengawalan kepada sang adik Husnul Khotimah.",
      image: "assets/images/memory-19.jpg"
    },
    {
      title: "Blooming in December",
      story: "Menutup tahun dengan udara sejuk, menyejukan hati dan pikiran, apalagi ditemani orang tercintaaa.",
      image: "assets/images/memory-20.jpg"
    }
  ],

  // 7. ISI SURAT CINTA INTERAKTIF (SECTION 7 — LOVE LETTER)
  loveLetter: {
    salutation: ["Untukmu, yang selalu menjadi rumah,"],
    paragraphs: [
      "Selamat hari jadi untuk kita berdua. Terima kasih sudah berjalan sejauh ini bersama, dengan segala tawa, sabar, dan pengertian yang kamu beri setiap hari.",
      "Bersamamu, aku belajar bahwa cinta tidak selalu tentang perayaan besar, melainkan tentang kehadiran yang tulus dalam hal-hal paling sederhana.",
      "Semoga di tahun-tahun berikutnya kita terus bertumbuh bersama, menjaga kehangatan ini, dan menulis lebih banyak kenangan yang kelak selalu ingin kita baca ulang."
    ],
    closing: "Dengan sepenuh hati,",
    signature: "Selalu milikmu"
  },

  // 8. SECTION PENUTUP (SECTION 8 — FOREVER & ALWAYS)
  closing: {
    image: "assets/images/closing-photo.jpg",
    headline: "To More Memories Together",
    message: "Terima kasih telah menjadi pasangan cerita terbaik, tempat paling tenang untuk pulang, dan alasan di balik begitu banyak senyum."
  },

  // 9. MUSIK LATAR (BACKGROUND MUSIC)
  // Letakkan file MP3 kamu di folder assets/music/ dengan nama background-music.mp3
  music: {
    src: "assets/music/background-music.mp3",
    title: "Our Song",
    defaultVolume: 0.5
  }
};

/* ==========================================================================
   INISIALISASI & LOGIKA APLIKASI
   ========================================================================== */

(function initAnniversaryBook() {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Helper: Escape HTML untuk keamanan konten teks
  function escapeHtml(value) {
    const div = document.createElement("div");
    div.textContent = String(value ?? "");
    return div.innerHTML;
  }

  // Helper: Parse tanggal YYYY-MM-DD ke waktu lokal tanpa bug pergeseran UTC
  function parseLocalDate(dateString) {
    if (typeof dateString !== "string") return null;
    const match = dateString.trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!match) {
      const parsed = new Date(dateString);
      return Number.isNaN(parsed.getTime()) ? null : parsed;
    }
    const year = Number(match[1]);
    const month = Number(match[2]) - 1;
    const day = Number(match[3]);
    return new Date(year, month, day, 0, 0, 0);
  }

  // Helper: Format tanggal menjadi tampilan elegan (contoh: 18 Mei 2025)
  function formatEditorialDate(dateObj) {
    if (!dateObj) return anniversaryConfig.anniversaryDate;
    return new Intl.DateTimeFormat("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric"
    }).format(dateObj);
  }

  // Helper: Penanganan jika file gambar belum ada atau gagal dimuat
  function attachImageFallback(imgElement, expectedPath) {
    if (!imgElement) return;
    imgElement.addEventListener("error", () => {
      const parent = imgElement.parentElement;
      if (!parent || parent.querySelector(".img-fallback")) return;

      imgElement.style.display = "none";
      const fallback = document.createElement("div");
      fallback.className = "img-fallback";
      fallback.innerHTML = `
        <span class="img-fallback-title">Photo Ready to Add</span>
        <span class="img-fallback-path">${escapeHtml(expectedPath || "assets/images/")}</span>
      `;
      parent.appendChild(fallback);
    }, { once: true });
  }

  /* ------------------------------------------------------------------------
     1. POPULASI KONTEN DARI KONFIGURASI
     ------------------------------------------------------------------------ */
  function populateStaticContent() {
    const startDate = parseLocalDate(anniversaryConfig.anniversaryDate);
    const formattedDate = formatEditorialDate(startDate);

    document.title = `${anniversaryConfig.coupleNames} | Anniversary Memory Book`;

    const navBrand = document.getElementById("nav-couple-names");
    const heroNames = document.getElementById("hero-couple-names");
    const heroDate = document.getElementById("hero-date");
    const heroMessage = document.getElementById("hero-message");
    const heroPhoto = document.getElementById("hero-main-photo");
    const heroCaption = document.getElementById("hero-photo-caption");

    if (navBrand) navBrand.textContent = anniversaryConfig.coupleNames;
    if (heroNames) heroNames.textContent = anniversaryConfig.coupleNames;
    if (heroDate) heroDate.textContent = formattedDate;
    if (heroMessage) heroMessage.textContent = anniversaryConfig.anniversaryMessage;
    if (heroCaption) heroCaption.textContent = anniversaryConfig.mainPhotoCaption || "Collected Memories";
    if (heroPhoto) {
      heroPhoto.src = anniversaryConfig.mainPhoto;
      heroPhoto.alt = `Main couple portrait of ${anniversaryConfig.coupleNames}`;
      attachImageFallback(heroPhoto, anniversaryConfig.mainPhoto);
    }

    // Our Story
    const storyTitle = document.getElementById("story-title");
    const storyImage = document.getElementById("story-image");
    const storyParagraphs = document.getElementById("story-paragraphs");

    if (storyTitle) storyTitle.textContent = anniversaryConfig.story.title;
    if (storyImage) {
      storyImage.src = anniversaryConfig.story.image;
      attachImageFallback(storyImage, anniversaryConfig.story.image);
    }
    if (storyParagraphs) {
      storyParagraphs.innerHTML = (anniversaryConfig.story.paragraphs || [])
        .map((p) => `<p>${escapeHtml(p)}</p>`)
        .join("");
    }

    // Counter subtitle
    const counterSince = document.getElementById("counter-since");
    if (counterSince) {
      counterSince.textContent = `Sejak ${formattedDate}`;
    }

    // Love Letter
    const salutation = document.getElementById("letter-salutation");
    const letterBody = document.getElementById("letter-body");
    const closing = document.getElementById("letter-closing");
    const signature = document.getElementById("letter-signature");

    if (salutation) salutation.textContent = anniversaryConfig.loveLetter.salutation;
    if (letterBody) {
      letterBody.innerHTML = (anniversaryConfig.loveLetter.paragraphs || [])
        .map((p) => `<p>${escapeHtml(p)}</p>`)
        .join("");
    }
    if (closing) closing.textContent = anniversaryConfig.loveLetter.closing;
    if (signature) signature.textContent = anniversaryConfig.loveLetter.signature;

    // Closing Forever & Always
    const closingPhoto = document.getElementById("closing-photo");
    const foreverHeading = document.getElementById("forever-heading");
    const closingMessage = document.getElementById("closing-message");
    const footerNames = document.getElementById("footer-names");
    const footerYear = document.getElementById("footer-year");

    if (closingPhoto) {
      closingPhoto.src = anniversaryConfig.closing.image;
      attachImageFallback(closingPhoto, anniversaryConfig.closing.image);
    }
    if (foreverHeading) foreverHeading.textContent = anniversaryConfig.closing.headline;
    if (closingMessage) closingMessage.textContent = anniversaryConfig.closing.message;
    if (footerNames) footerNames.textContent = anniversaryConfig.coupleNames;
    if (footerYear) {
      const year = startDate ? startDate.getFullYear() : new Date().getFullYear();
      footerYear.textContent = `Digital Memory Book ${year}`;
    }
  }

  /* ------------------------------------------------------------------------
     2. SECTION 1: CINEMATIC OPENING SLIDESHOW
     ------------------------------------------------------------------------ */
  function initOpeningSlideshow() {
    const slidesContainer = document.getElementById("opening-slides");
    const dotsContainer = document.getElementById("opening-dots");
    const statusEl = document.getElementById("opening-status");
    const kickerEl = document.getElementById("opening-kicker");
    const headlineEl = document.getElementById("opening-headline");
    const subtextEl = document.getElementById("opening-subtext");
    const replayBtn = document.getElementById("replay-opening-btn");

    // Tetap tampilkan teks utama
    if (kickerEl) kickerEl.textContent = anniversaryConfig.opening.kicker;
    if (headlineEl) headlineEl.textContent = anniversaryConfig.opening.finalHeadline;
    if (subtextEl) subtextEl.textContent = anniversaryConfig.opening.subtext;

    // Kosongkan gambar slide & sembunyikan elemen kontrol slideshow
    if (slidesContainer) slidesContainer.innerHTML = "";
    if (dotsContainer) dotsContainer.hidden = true;
    if (statusEl) statusEl.hidden = true;
    if (replayBtn) replayBtn.hidden = true;
  }

  /* ------------------------------------------------------------------------
     3. HEADER NAVIGATION & SCROLL VISIBILITY
     ------------------------------------------------------------------------ */
  function initNavigation() {
    const header = document.getElementById("site-header");
    const opening = document.getElementById("opening");
    const navToggle = document.getElementById("nav-toggle");
    const primaryNav = document.getElementById("primary-nav");

    if (header && opening && "IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            header.classList.toggle("is-visible", !entry.isIntersecting);
          });
        },
        { threshold: 0.25 }
      );
      observer.observe(opening);
    } else if (header) {
      header.classList.add("is-visible");
    }

    if (navToggle && primaryNav) {
      navToggle.addEventListener("click", () => {
        const isOpen = primaryNav.classList.toggle("is-open");
        navToggle.setAttribute("aria-expanded", String(isOpen));
      });

      primaryNav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          primaryNav.classList.remove("is-open");
          navToggle.setAttribute("aria-expanded", "false");
        });
      });

      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && primaryNav.classList.contains("is-open")) {
          primaryNav.classList.remove("is-open");
          navToggle.setAttribute("aria-expanded", "false");
          navToggle.focus();
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     4. REAL-TIME LOVE COUNTER (JAVASCRIPT DATE)
     ------------------------------------------------------------------------ */
  function initLoveCounter() {
    const yearsEl = document.getElementById("count-years");
    const monthsEl = document.getElementById("count-months");
    const daysEl = document.getElementById("count-days");
    const hoursEl = document.getElementById("count-hours");
    const minutesEl = document.getElementById("count-minutes");
    const secondsEl = document.getElementById("count-seconds");
    const noteEl = document.getElementById("counter-note");

    const startDate = parseLocalDate(anniversaryConfig.anniversaryDate);
    if (!startDate) {
      if (noteEl) noteEl.textContent = "Format tanggal pada anniversaryConfig.anniversaryDate belum valid.";
      return;
    }

    function calculateCalendarDiff(fromDate, toDate) {
      let start = fromDate;
      let end = toDate;
      let isFuture = false;

      if (end < start) {
        isFuture = true;
        start = toDate;
        end = fromDate;
      }

      let years = end.getFullYear() - start.getFullYear();
      let months = end.getMonth() - start.getMonth();
      let days = end.getDate() - start.getDate();
      let hours = end.getHours() - start.getHours();
      let minutes = end.getMinutes() - start.getMinutes();
      let seconds = end.getSeconds() - start.getSeconds();

      if (seconds < 0) {
        seconds += 60;
        minutes -= 1;
      }
      if (minutes < 0) {
        minutes += 60;
        hours -= 1;
      }
      if (hours < 0) {
        hours += 24;
        days -= 1;
      }
      if (days < 0) {
        // Ambil jumlah hari pada bulan sebelum `end.getMonth()`
        const daysInPrevMonth = new Date(end.getFullYear(), end.getMonth(), 0).getDate();
        days += daysInPrevMonth;
        months -= 1;
      }
      if (months < 0) {
        months += 12;
        years -= 1;
      }

      return { years, months, days, hours, minutes, seconds, isFuture };
    }

    function renderCounter() {
      const now = new Date();
      const diff = calculateCalendarDiff(startDate, now);

      if (yearsEl) yearsEl.textContent = String(diff.years);
      if (monthsEl) monthsEl.textContent = String(diff.months);
      if (daysEl) daysEl.textContent = String(diff.days);
      if (hoursEl) hoursEl.textContent = String(diff.hours).padStart(2, "0");
      if (minutesEl) minutesEl.textContent = String(diff.minutes).padStart(2, "0");
      if (secondsEl) secondsEl.textContent = String(diff.seconds).padStart(2, "0");

      if (noteEl) {
        noteEl.textContent = diff.isFuture
          ? "Menghitung mundur menuju tanggal spesial kita."
          : "Terus berjalan setiap detik bersama kamu.";
      }
    }

    renderCounter();
    window.setInterval(renderCounter, 1000);
  }

  /* ------------------------------------------------------------------------
     5. GALERI OUR MEMORIES & LIGHTBOX INTERAKTIF
     ------------------------------------------------------------------------ */
  function initMemoriesAndLightbox() {
    const gallery = document.getElementById("memories-gallery");
    const lightbox = document.getElementById("lightbox");
    const lightboxBackdrop = document.getElementById("lightbox-backdrop");
    const lightboxClose = document.getElementById("lightbox-close");
    const lightboxPrev = document.getElementById("lightbox-prev");
    const lightboxNext = document.getElementById("lightbox-next");
    const lightboxImg = document.getElementById("lightbox-img");
    const lightboxDate = document.getElementById("lightbox-date");
    const lightboxCounter = document.getElementById("lightbox-counter");
    const lightboxCaption = document.getElementById("lightbox-caption");

    const memories = Array.isArray(anniversaryConfig.memories) ? anniversaryConfig.memories : [];
    if (!gallery) return;

    if (memories.length === 0) {
      gallery.innerHTML = `
        <div class="empty-state-box">
          Belum ada foto kenangan. Tambahkan objek kenangan di <code>js/script.js</code> pada array <code>memories</code>.
        </div>
      `;
      return;
    }

    const sizePattern = ["tall", "wide", "square"];
    let activeIndex = 0;
    let lastFocusedTrigger = null;

    gallery.innerHTML = "";
    memories.forEach((memory, index) => {
      const sizeVariant = memory.size || sizePattern[index % sizePattern.length];
      const card = document.createElement("article");
      card.className = `memory-card memory-card--${sizeVariant} reveal`;

      const trigger = document.createElement("button");
      trigger.type = "button";
      trigger.className = "memory-trigger";
      trigger.setAttribute("aria-label", `Buka foto kenangan ${memory.date || index + 1}`);

      const photoWrap = document.createElement("div");
      photoWrap.className = "media-box memory-photo-wrap torn-photo";

      const img = document.createElement("img");
      img.src = memory.image;
      img.alt = memory.caption || `Kenangan ${index + 1}`;
      img.loading = "lazy";
      img.className = "managed-img";
      attachImageFallback(img, memory.image);

      photoWrap.appendChild(img);

      const meta = document.createElement("div");
      meta.className = "memory-meta";
      meta.innerHTML = `
        <span class="memory-date">${escapeHtml(memory.date || "")}</span>
        <p class="memory-caption">${escapeHtml(memory.caption || "")}</p>
      `;

      trigger.appendChild(photoWrap);
      trigger.appendChild(meta);
      trigger.addEventListener("click", () => openLightbox(index, trigger));
      card.appendChild(trigger);
      gallery.appendChild(card);
    });

    function showLightboxSlide(index) {
      if (!memories.length) return;
      activeIndex = (index + memories.length) % memories.length;
      const item = memories[activeIndex];

      // Reset fallback lama jika ada
      const imgWrap = lightboxImg.parentElement;
      const oldFallback = imgWrap.querySelector(".img-fallback");
      if (oldFallback) oldFallback.remove();

      lightboxImg.style.display = "block";
      lightboxImg.src = item.image;
      lightboxImg.alt = item.caption || `Kenangan ${activeIndex + 1}`;
      attachImageFallback(lightboxImg, item.image);

      if (lightboxDate) lightboxDate.textContent = item.date || "";
      if (lightboxCaption) lightboxCaption.textContent = item.caption || "";
      if (lightboxCounter) lightboxCounter.textContent = `${activeIndex + 1} / ${memories.length}`;
    }

    function openLightbox(index, triggerEl) {
      if (!lightbox) return;
      lastFocusedTrigger = triggerEl || document.activeElement;
      showLightboxSlide(index);
      lightbox.hidden = false;
      document.body.style.overflow = "hidden";
      if (lightboxClose) lightboxClose.focus();
    }

    function closeLightbox() {
      if (!lightbox || lightbox.hidden) return;
      lightbox.hidden = true;
      document.body.style.overflow = "";
      if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === "function") {
        lastFocusedTrigger.focus();
      }
    }

    if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
    if (lightboxBackdrop) lightboxBackdrop.addEventListener("click", closeLightbox);
    if (lightboxPrev) lightboxPrev.addEventListener("click", () => showLightboxSlide(activeIndex - 1));
    if (lightboxNext) lightboxNext.addEventListener("click", () => showLightboxSlide(activeIndex + 1));

    document.addEventListener("keydown", (event) => {
      if (!lightbox || lightbox.hidden) return;
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") showLightboxSlide(activeIndex - 1);
      if (event.key === "ArrowRight") showLightboxSlide(activeIndex + 1);
    });
  }

  /* ------------------------------------------------------------------------
     6. SECTION 6: LITTLE MOMENTS
     ------------------------------------------------------------------------ */
  function initLittleMoments() {
    const grid = document.getElementById("moments-grid");
    const moments = Array.isArray(anniversaryConfig.littleMoments)
      ? anniversaryConfig.littleMoments
      : [];

    if (!grid) return;

    if (moments.length === 0) {
      grid.innerHTML = `
        <div class="empty-state-box">
          Belum ada catatan momen kecil. Tambahkan di <code>anniversaryConfig.littleMoments</code>.
        </div>
      `;
      return;
    }

    const botanicalIllustrationSvg = `
      <div class="moment-illustration" aria-hidden="true">
        <svg viewBox="0 0 80 80" fill="none">
          <path d="M18 64 C28 46, 40 34, 60 18" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>
          <path d="M32 45 C26 34, 30 24, 42 22 C41 33, 37 40, 32 45Z" stroke="currentColor" stroke-width="1.2"/>
          <path d="M44 35 C54 32, 62 35, 67 42 C57 43, 50 40, 44 35Z" stroke="currentColor" stroke-width="1.2"/>
          <circle cx="62" cy="17" r="4" stroke="currentColor" stroke-width="1.2"/>
        </svg>
      </div>
    `;

    grid.innerHTML = "";
    moments.forEach((item, index) => {
      const card = document.createElement("article");
      card.className = "moment-card reveal";

      const numberLabel = String(index + 1).padStart(2, "0");

      if (item.image) {
        const media = document.createElement("div");
        media.className = "media-box moment-media";
        const img = document.createElement("img");
        img.src = item.image;
        img.alt = item.title || `Moment ${numberLabel}`;
        img.loading = "lazy";
        img.className = "managed-img";
        attachImageFallback(img, item.image);
        media.appendChild(img);
        card.appendChild(media);
      } else {
        card.insertAdjacentHTML("beforeend", botanicalIllustrationSvg);
      }

      const body = document.createElement("div");
      body.innerHTML = `
        <span class="moment-index">Moment ${numberLabel}</span>
        <h3 class="moment-title">${escapeHtml(item.title || "")}</h3>
        <p class="moment-text">${escapeHtml(item.story || "")}</p>
      `;
      card.appendChild(body);
      grid.appendChild(card);
    });
  }

  /* ------------------------------------------------------------------------
     7. SECTION 7: INTERACTIVE LOVE LETTER
     ------------------------------------------------------------------------ */
  function initLoveLetter() {
    const envelope = document.getElementById("envelope");
    const openBtn = document.getElementById("open-letter-btn");
    const closeBtn = document.getElementById("close-letter-btn");
    const paper = document.getElementById("letter-paper");

    if (!envelope || !openBtn || !paper) return;

    let isOpen = false;

    function openLetter() {
      if (isOpen) return;
      isOpen = true;
      envelope.classList.add("is-open");
      openBtn.setAttribute("aria-expanded", "true");
      openBtn.hidden = true;

      window.setTimeout(() => {
        paper.hidden = false;
        paper.setAttribute("tabindex", "-1");
        window.requestAnimationFrame(() => {
          paper.classList.add("is-revealed");
          paper.focus({ preventScroll: true });
        });
      }, prefersReducedMotion ? 0 : 320);
    }

    function closeLetter() {
      if (!isOpen) return;
      isOpen = false;
      paper.classList.remove("is-revealed");

      window.setTimeout(() => {
        paper.hidden = true;
        envelope.classList.remove("is-open");
        openBtn.hidden = false;
        openBtn.setAttribute("aria-expanded", "false");
        openBtn.focus();
      }, prefersReducedMotion ? 0 : 380);
    }

    openBtn.addEventListener("click", openLetter);
    if (closeBtn) closeBtn.addEventListener("click", closeLetter);
  }

  /* ------------------------------------------------------------------------
     8. BACKGROUND MUSIC PLAYER (USER-INITIATED)
     ------------------------------------------------------------------------ */
  function initMusicPlayer() {
    const player = document.getElementById("music-player");
    const audio = document.getElementById("bg-audio");
    const toggleBtn = document.getElementById("music-toggle");
    const btnText = document.getElementById("music-btn-text");
    const volumeSlider = document.getElementById("music-volume");
    const statusEl = document.getElementById("music-status");

    if (!player || !audio || !toggleBtn) return;

    const musicSrc = anniversaryConfig.music?.src || "assets/music/background-music.mp3";
    const defaultVol = typeof anniversaryConfig.music?.defaultVolume === "number"
      ? Math.min(1, Math.max(0, anniversaryConfig.music.defaultVolume))
      : 0.5;

    audio.volume = defaultVol;
    if (volumeSlider) volumeSlider.value = String(defaultVol);

    let sourceLoaded = false;
    let statusTimer = null;

    function showMusicStatus(message) {
      if (!statusEl) return;
      statusEl.textContent = message;
      statusEl.hidden = false;
      window.clearTimeout(statusTimer);
      statusTimer = window.setTimeout(() => {
        statusEl.hidden = true;
      }, 4500);
    }

    function setPlayingState(playing) {
      player.classList.toggle("is-playing", playing);
      toggleBtn.setAttribute("aria-pressed", String(playing));
      toggleBtn.setAttribute("aria-label", playing ? "Pause background music" : "Play background music");
      if (btnText) {
        btnText.textContent = playing ? "Pause" : "Play Music";
      }
    }

    audio.addEventListener("error", () => {
      setPlayingState(false);
      showMusicStatus(`Tambahkan file MP3 ke ${musicSrc}`);
    });

    toggleBtn.addEventListener("click", async () => {
      if (!sourceLoaded) {
        audio.src = musicSrc;
        sourceLoaded = true;
      }

      if (audio.paused) {
        try {
          await audio.play();
          setPlayingState(true);
        } catch (_err) {
          setPlayingState(false);
          showMusicStatus(`Musik belum tersedia di ${musicSrc}`);
        }
      } else {
        audio.pause();
        setPlayingState(false);
      }
    });

    if (volumeSlider) {
      volumeSlider.addEventListener("input", (event) => {
        audio.volume = Number(event.target.value);
      });
    }
  }

  /* ------------------------------------------------------------------------
     9. FLOATING HEARTS & INTERSECTION OBSERVER SCROLL REVEAL
     ------------------------------------------------------------------------ */
  function initFloatingHearts() {
    if (prefersReducedMotion) return;
    const container = document.getElementById("floating-hearts");
    if (!container) return;

    const totalHearts = 6;
    for (let i = 0; i < totalHearts; i += 1) {
      const heart = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      heart.setAttribute("viewBox", "0 0 24 24");
      heart.setAttribute("fill", "currentColor");
      heart.classList.add("floating-heart");

      const size = 14 + (i % 3) * 6;
      heart.style.width = `${size}px`;
      heart.style.height = `${size}px`;
      heart.style.left = `${10 + i * 15}%`;
      heart.style.animationDuration = `${11 + (i % 4) * 2.5}s`;
      heart.style.animationDelay = `${i * 1.4}s`;

      const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      path.setAttribute(
        "d",
        "M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
      );
      heart.appendChild(path);
      container.appendChild(heart);
    }
  }

  function initScrollReveal() {
    const revealEls = document.querySelectorAll(".reveal");
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -30px 0px" }
    );

    revealEls.forEach((el) => observer.observe(el));
  }

  // Jalankan seluruh modul setelah DOM siap
  populateStaticContent();
  initOpeningSlideshow();
  initNavigation();
  initLoveCounter();
  initMemoriesAndLightbox();
  initLittleMoments();
  initLoveLetter();
  initMusicPlayer();
  initFloatingHearts();
  initScrollReveal();
})();
