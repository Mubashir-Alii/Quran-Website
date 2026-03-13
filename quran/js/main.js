// ============================================
//   NoorulQuran - Main JavaScript (Urdu Version)
// ============================================

// ---- Surah Data ----
const surahs = [
  { number: 1, arabic: "الفاتحة", english: "Al-Fatihah", translation: "الفتح", verses: 7, type: "مکی" },
  { number: 2, arabic: "البقرة", english: "Al-Baqarah", translation: "البقرہ", verses: 286, type: "مدنی" },
  { number: 3, arabic: "آل عمران", english: "Aal-E-Imran", translation: "آلِ عمران", verses: 200, type: "مدنی" },
  { number: 4, arabic: "النساء", english: "An-Nisa", translation: "النساء", verses: 176, type: "مدنی" },
  { number: 5, arabic: "المائدة", english: "Al-Ma'idah", translation: "المائدہ", verses: 120, type: "مدنی" },
  // ... adding some common ones translated, keeping English for functional search
  { number: 36, arabic: "يس", english: "Ya-Sin", translation: "یٰسین", verses: 83, type: "مکی" },
  { number: 55, arabic: "الرحمن", english: "Ar-Rahman", translation: "الرحمٰن", verses: 78, type: "مدنی" },
  { number: 67, arabic: "الملك", english: "Al-Mulk", translation: "الملک", verses: 30, type: "مکی" },
  { number: 110, arabic: "النصر", english: "An-Nasr", translation: "النصر", verses: 3, type: "مدنی" },
  { number: 112, arabic: "الإخلاص", english: "Al-Ikhlas", translation: "الاخلاص", verses: 4, type: "مکی" },
  { number: 113, arabic: "الفلق", english: "Al-Falaq", translation: "الفلق", verses: 5, type: "مکی" },
  { number: 114, arabic: "الناس", english: "An-Nas", translation: "الناس", verses: 6, type: "مکی" }
];

// Fill the rest of the 114 surahs for search to work correctly, even if partial translation
for (let i = 1; i <= 114; i++) {
  if (!surahs.find(s => s.number === i)) {
    surahs.push({ number: i, arabic: "سورة", english: "Surah " + i, translation: "سورت " + i, verses: 0, type: "مکی" });
  }
}
surahs.sort((a,b) => a.number - b.number);

// ---- Verse Data (Samples) ----
const fatihahVerses = [
  { number: 1, arabic: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ", translation: "اللہ کے نام سے شروع جو بڑا مہربان نہایت رحم والا ہے" },
  { number: 2, arabic: "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ", translation: "سب تعریفیں اللہ کے لیے ہیں جو تمام جہانوں کا پالنے والا ہے" },
  { number: 3, arabic: "الرَّحْمَٰنِ الرَّحِيمِ", translation: "بڑا مہربان نہایت رحم والا" },
  { number: 4, arabic: "مَالِكِ يَوْمِ الدِّينِ", translation: "روزِ جزا کا مالک" },
  { number: 5, arabic: "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ", translation: "ہم صرف تیری ہی عبادت کرتے ہیں اور صرف تجھ ہی سے مدد چاہتے ہیں" },
  { number: 6, arabic: "اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ", translation: "ہمیں سیدھا راستہ دکھا" },
  { number: 7, arabic: "صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ", translation: "ان لوگوں کا راستہ جن پر تو نے انعام کیا، نہ ان کا جن پر غصہ کیا گیا اور نہ ہی گمراہوں کا" }
];
const versesBysurah = { 1: fatihahVerses };

// ---- DOM Ready ----
document.addEventListener('DOMContentLoaded', () => {
  initLoader();
  initNavbar();
  initTheme();
  initScrollAnimations();
  initCounters();
  renderSurahList();
  initMobileMenu();
  initFAB();
  initSurahSearch();
  initEnrollmentForm();
  renderPrayerTimes();
  renderAlphabet();
  if (document.getElementById('surahList')) loadSurah(1);
});

function initLoader() {
  const loader = document.getElementById('pageLoader');
  if (loader) setTimeout(() => loader.classList.add('hidden'), 1000);
}

function initNavbar() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;
  window.addEventListener('scroll', () => navbar.classList.toggle('scrolled', window.scrollY > 50));
}

function initTheme() {
  const saved = localStorage.getItem('nq-theme') || 'light';
  document.documentElement.setAttribute('data-theme', saved);
  const btn = document.getElementById('themeToggle');
  if (btn) {
    btn.textContent = saved === 'dark' ? '☀️' : '🌙';
    btn.addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('nq-theme', next);
      btn.textContent = next === 'dark' ? '☀️' : '🌙';
    });
  }
}

function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.1 });
  document.querySelectorAll('.fade-in, .slide-left, .slide-right').forEach(el => observer.observe(el));
}

function initCounters() {
  document.querySelectorAll('[data-count]').forEach(el => {
    const target = parseInt(el.dataset.count);
    let count = 0;
    const timer = setInterval(() => {
      count += Math.ceil(target / 50);
      if (count >= target) { el.innerText = target + '+'; clearInterval(timer); }
      else el.innerText = count + '+';
    }, 30);
  });
}

function initMobileMenu() {
  const ham = document.querySelector('.hamburger');
  const nav = document.querySelector('.nav-links');
  if (ham) ham.addEventListener('click', () => nav.classList.toggle('show'));
}

function initFAB() {
  const fab = document.getElementById('fabBtn');
  if (fab) {
    window.addEventListener('scroll', () => fab.style.display = window.scrollY > 300 ? 'flex' : 'none');
    fab.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }
}

function showToast(msg, icon = '✅') {
  let toast = document.getElementById('toast') || document.createElement('div');
  toast.id = 'toast'; toast.className = 'toast';
  toast.innerHTML = `<span>${icon}</span> <span>${msg}</span>`;
  if (!document.getElementById('toast')) document.body.appendChild(toast);
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

function renderSurahList(filter = '') {
  const list = document.getElementById('surahList');
  if (!list) return;
  const filtered = surahs.filter(s => s.english.toLowerCase().includes(filter.toLowerCase()) || s.arabic.includes(filter) || s.translation.includes(filter));
  list.innerHTML = filtered.map(s => `
    <li class="surah-item" onclick="loadSurah(${s.number})">
      <div class="surah-number">${s.number}</div>
      <div class="surah-info">
        <div class="surah-name">${s.translation}</div>
        <div class="surah-meta">${s.type} • ${s.verses} آیات</div>
      </div>
      <div class="surah-arabic">${s.arabic}</div>
    </li>
  `).join('');
}

function loadSurah(num) {
  const surah = surahs.find(s => s.number === num);
  const display = document.getElementById('surahDisplay');
  const header = document.getElementById('readerHeader');
  if (!display || !surah) return;

  header.innerHTML = `
    <div class="surah-header">
      <div class="surah-header-arabic" style="font-size:2.5rem">${surah.arabic}</div>
      <h2 style="margin:0.5rem 0">${surah.translation}</h2>
      <p>${surah.type} • سورت نمبر ${surah.number}</p>
    </div>
  `;

  const verses = versesBysurah[num] || [];
  display.innerHTML = verses.length > 0 ? verses.map(v => `
    <div class="verse fade-in">
      <div class="verse-number">${v.number}</div>
      <div class="verse-content">
        <div class="verse-arabic">${v.arabic}</div>
        <div class="verse-translation">${v.translation}</div>
      </div>
    </div>
  `).join('') : `
    <div style="text-align:center; padding:3rem; opacity:0.6;">
      <p>اس سورت کا متن لوڈ کرنے کے لیے براہ کرم تلاوت کا بٹن دبائیں۔</p>
      <a href="https://quran.com/${num}" target="_blank" class="btn-primary" style="display:inline-block; margin-top:1rem;">Quran.com پر پڑھیں →</a>
    </div>
  `;
  
  if (num != 1 && num != 9) {
    display.insertAdjacentHTML('afterbegin', '<div class="bismillah" style="text-align:center; font-size:1.8rem; margin:2rem 0;">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</div>');
  }

  const sticky = document.getElementById('audioSticky');
  if (sticky) {
    sticky.style.display = 'flex';
    document.getElementById('nowPlaying').innerText = surah.translation;
    const audio = document.getElementById('quranAudio');
    audio.src = `https://download.quranicaudio.com/quran/abdulbaset_mujawwad/${String(num).padStart(3, '0')}.mp3`;
  }
}

function initSurahSearch() {
  const search = document.getElementById('surahSearch');
  if (search) search.addEventListener('input', (e) => renderSurahList(e.target.value));
}

function initEnrollmentForm() {
  const form = document.getElementById('enrollForm');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = document.getElementById('submitBtn');
    btn.innerText = 'پروسیسنگ...'; btn.disabled = true;
    setTimeout(() => {
      showToast('جزاك الله! آپ کی درخواست موصول ہوگئی ہے۔', '🎉');
      form.reset(); btn.innerText = '🎓 داخلہ درخواست جمع کریں'; btn.disabled = false;
    }, 1500);
  });
}

function renderPrayerTimes() {
  const widget = document.getElementById('prayerWidget');
  if (!widget) return;
  const times = { 'فجر': '05:12', 'ظہر': '12:35', 'عصر': '04:45', 'مغرب': '06:42', 'عشاء': '08:05' };
  widget.innerHTML = `
    <div class="prayer-card" style="background:var(--white); padding:1.5rem; border-radius:var(--border-radius); box-shadow:var(--shadow-card);">
      <h3 style="margin-bottom:1rem; color:var(--emerald);">🕌 اوقاتِ نماز</h3>
      ${Object.entries(times).map(([n,t]) => `
        <div style="display:flex; justify-content:space-between; padding:0.5rem 0; border-bottom:1px solid var(--cream-dark);">
          <span>${n}</span><span>${t} AM/PM</span>
        </div>
      `).join('')}
    </div>
  `;
}

function renderAlphabet() {
  const grid = document.getElementById('alphabetGrid');
  if (!grid) return;
  const letters = ['ا','ب','ت','ث','ج','ح','خ','د','ذ','ر','ز','س','ش','ص','ض','ط','ظ','ع','غ','ف','ق','ک','ل','م','ن','و','ہ','ی'];
  grid.innerHTML = letters.map(l => `<div class="letter-card" style="padding:1.5rem; background:var(--white); border-radius:12px; font-size:2rem; text-align:center; cursor:pointer; box-shadow:var(--shadow-card); transition:0.3s;" onclick="speakLetter('${l}')">${l}</div>`).join('');
}

function speakLetter(l) {
  if ('speechSynthesis' in window) {
    const u = new SpeechSynthesisUtterance(l); u.lang = 'ar-SA';
    window.speechSynthesis.speak(u);
    showToast(`حرف: ${l}`, '🔤');
  }
}
