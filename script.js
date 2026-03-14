// ==============================
// FITUR 1: DARK MODE TOGGLE
// ==============================

const darkToggleBtn = document.querySelector('#dark-toggle');
const body = document.body;

// TANTANGAN EKSTRA 1: Simpan preferensi dark mode ke localStorage
if (localStorage.getItem('darkMode') === 'true') {
  body.classList.add('dark-mode');
  darkToggleBtn.textContent = '☀️ Light Mode';
}

darkToggleBtn.addEventListener('click', function() {
  body.classList.toggle('dark-mode');

  const isDarkMode = body.classList.contains('dark-mode');

  if (isDarkMode) {
    darkToggleBtn.textContent = '☀️ Light Mode';
  } else {
    darkToggleBtn.textContent = '🌙 Dark Mode';
  }

  // Simpan state ke localStorage agar tidak reset saat refresh
  localStorage.setItem('darkMode', isDarkMode);
});


// ==============================
// FITUR 2: COUNTER
// ==============================

let count = 0;
let totalKlik = 0; // Untuk fitur konfeti (tantangan ekstra 4)

const angkaDisplay = document.querySelector('#angka-counter');
const pesanDisplay = document.querySelector('#counter-pesan');
const btnTambah = document.querySelector('#btn-tambah');
const btnKurang = document.querySelector('#btn-kurang');

function updatePesan(n) {
  if (n === 0) pesanDisplay.textContent = 'Yuk mulai minum air!';
  else if (n < 4) pesanDisplay.textContent = 'Kurang minum nih...';
  else if (n < 8) pesanDisplay.textContent = 'Lumayan, terus tambah! 💧';
  else pesanDisplay.textContent = 'Keren! Sudah cukup minum air hari ini! 🎉';
}

// TANTANGAN EKSTRA 2: Animasi angka "meloncat" menggunakan CSS keyframes
function animasiAngka() {
  angkaDisplay.classList.remove('counter-bounce');
  // Trigger reflow agar animasi bisa diulang setiap klik
  void angkaDisplay.offsetWidth;
  angkaDisplay.classList.add('counter-bounce');
}

// TANTANGAN EKSTRA 4: Konfeti emoji saat tombol diklik kelipatan 10x
function buatKonfeti() {
  const konfetis = ['🎉', '🎊', '✨', '💧', '⭐', '🌟', '💦'];
  const jumlah = 18;

  for (let i = 0; i < jumlah; i++) {
    const el = document.createElement('span');
    el.classList.add('konfeti-item');
    el.textContent = konfetis[Math.floor(Math.random() * konfetis.length)];

    // Posisi horizontal acak
    el.style.left = Math.random() * 100 + 'vw';
    // Delay acak agar tidak semua muncul bersamaan
    el.style.animationDelay = Math.random() * 0.8 + 's';
    // Ukuran sedikit bervariasi
    el.style.fontSize = (Math.random() * 16 + 18) + 'px';

    document.body.appendChild(el);

    // Hapus elemen setelah animasi selesai
    el.addEventListener('animationend', () => el.remove());
  }
}

btnTambah.addEventListener('click', function() {
  count++;
  totalKlik++;
  angkaDisplay.textContent = count;
  updatePesan(count);
  animasiAngka(); // Tantangan 2

  // Tantangan 4: Setiap kelipatan 10 klik, muncul konfeti
  if (totalKlik % 10 === 0) {
    buatKonfeti();
  }
});

btnKurang.addEventListener('click', function() {
  if (count > 0) {
    count--;
    totalKlik++;
    angkaDisplay.textContent = count;
    updatePesan(count);
    animasiAngka(); // Tantangan 2

    // Tantangan 4: Setiap kelipatan 10 klik, muncul konfeti
    if (totalKlik % 10 === 0) {
      buatKonfeti();
    }
  }
});


// ==============================
// FITUR 3: VALIDASI FORM
// ==============================

const btnKirim = document.querySelector('#btn-kirim');
const inputNama = document.querySelector('#input-nama');
const inputEmail = document.querySelector('#input-email');
const inputPesan = document.querySelector('#input-pesan');
const formFeedback = document.querySelector('#form-feedback');

function tampilkanPesan(teks, tipe) {
  formFeedback.textContent = teks;
  formFeedback.className = 'feedback ' + tipe;
}

// TANTANGAN EKSTRA 3: Validasi email ketat menggunakan regex
function isEmailValid(email) {
  const regex = /^[a-z0-9.]+@[a-z]+\.[a-z]{2,}$/i;
  return regex.test(email);
}

btnKirim.addEventListener('click', function() {
  const nama = inputNama.value.trim();
  const email = inputEmail.value.trim();
  const pesan = inputPesan.value.trim();

  if (nama === '' || email === '' || pesan === '') {
    tampilkanPesan('⚠️ Semua field harus diisi!', 'error');
    return;
  }

  if (!isEmailValid(email)) {
    tampilkanPesan('⚠️ Format email tidak valid! Contoh: nama@email.com', 'error');
    return;
  }

  tampilkanPesan('✅ Pesan berhasil dikirim! Terima kasih, ' + nama + '!', 'success');

  inputNama.value = '';
  inputEmail.value = '';
  inputPesan.value = '';
});


// ==============================
// FITUR 4: STICKY NAVBAR SCROLL EFFECT
// ==============================

const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', function() {
  if (window.scrollY > 60) {
    navbar.classList.add('navbar--scrolled');
  } else {
    navbar.classList.remove('navbar--scrolled');
  }
});


// ==============================
// FITUR 5: SMOOTH SCROLL (nav links)
// ==============================

const navLinks = document.querySelectorAll('.nav-link');

navLinks.forEach(function(link) {
  link.addEventListener('click', function(e) {
    const href = link.getAttribute('href');
    // Hanya intercept link internal (#...)
    if (href && href.startsWith('#')) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        const offsetTop = target.getBoundingClientRect().top + window.scrollY - 66;
        window.scrollTo({ top: offsetTop, behavior: 'smooth' });
      }
    }
  });
});


// ==============================
// FITUR 6: ANIMASI COUNTER STATS
// ==============================

// Fungsi untuk animasi angka naik dari 0 ke target
function animasiCounter(el, target, durasi) {
  let mulai = 0;
  const increment = target / (durasi / 16); // ~60fps
  const timer = setInterval(function() {
    mulai += increment;
    if (mulai >= target) {
      mulai = target;
      clearInterval(timer);
    }
    el.textContent = Math.floor(mulai) + '+';
  }, 16);
}

// Gunakan IntersectionObserver agar animasi jalan saat elemen terlihat
const statBoxes = document.querySelectorAll('.stat-box strong');

// Data target untuk setiap stat (sesuai urutan di HTML: 12+, 3+, 8+)
const statTargets = [12, 3, 8];

let sudahAnimasi = false; // Cegah animasi diulang saat scroll kembali

const observerStats = new IntersectionObserver(function(entries) {
  entries.forEach(function(entry) {
    if (entry.isIntersecting && !sudahAnimasi) {
      sudahAnimasi = true;
      statBoxes.forEach(function(el, i) {
        // Tunda sedikit tiap elemen agar efek bergantian
        setTimeout(function() {
          animasiCounter(el, statTargets[i], 1200);
        }, i * 200);
      });
    }
  });
}, { threshold: 0.5 });

// Observe container stat (parent dari stat boxes)
const aboutStats = document.querySelector('.about__stats');
if (aboutStats) {
  observerStats.observe(aboutStats);
}