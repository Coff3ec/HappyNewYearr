/* =========================================================
   PENGATURAN UTAMA (UBAH DI SINI AJA)
   ========================================================= */
var CONFIG = {
  // Tempel link YouTube di antara tanda kutip ini
  // Contoh: 'https://youtu.be/xxxxxxxxxxx'
  YOUTUBE_URL: 'https://youtu.be/-Bo4oWK22bk?si=uFKCbpjECk-CG5VJ',

  // Mulai lagu dari detik ke berapa (0 = dari awal)
  START_SECONDS: 0,

  // Nama pengirim
  SENDER_NAME: 'Lune Wetherby'
};

/* =========================================================
   ELEMEN DOM
   ========================================================= */
var slide1 = document.getElementById('slide-1');
var slide2 = document.getElementById('slide-2');
var slide3 = document.getElementById('slide-3');
var slide4 = document.getElementById('slide-4');
var slide5 = document.getElementById('slide-5');
var slide6 = document.getElementById('slide-6');
var allSlides = [slide1, slide2, slide3, slide4, slide5, slide6];
var dotNodes = document.querySelectorAll('#progress-dots .dot');

var audioBtn = document.getElementById('audio-btn');
var boardToast = document.getElementById('board-toast');

var visitorNameInput = document.getElementById('visitor-name');
var openBtn = document.getElementById('open-btn');

/* Slide 2 - Tiket */
var ticketCard = document.getElementById('ticket-card');
var ticketNameEl = document.getElementById('ticket-name');
var ticketStatusEl = document.getElementById('ticket-status');
var ticketStampEl = document.getElementById('ticket-stamp');
var ticketHintEl = document.getElementById('ticket-hint');
var toSlide3Btn = document.getElementById('to-slide-3-btn');

/* Slide 3 - Kembang api */
var toSlide4Btn = document.getElementById('to-slide-4-btn');

/* Slide 4 - Lentera */
var lanternFlyLayer = document.getElementById('lantern-fly-layer');
var wishChips = document.querySelectorAll('.wish-chip');
var lanternInput = document.getElementById('lantern-input');
var lanternFlyBtn = document.getElementById('lantern-fly-btn');
var lanternStatusEl = document.getElementById('lantern-status');
var toSlide5Btn = document.getElementById('to-slide-5-btn');

/* Slide 5 - Surat */
var letterNameEl = document.getElementById('letter-name');
var toSlide6Btn = document.getElementById('to-slide-6-btn');

/* Slide 6 - Kalender & Replay */
var calFlipBtn = document.getElementById('cal-flip-btn');
var calPage = document.getElementById('cal-page');
var calMonthEl = document.getElementById('cal-month');
var calDayEl = document.getElementById('cal-day');
var calHintEl = document.getElementById('cal-hint');
var replayBtn = document.getElementById('replay-btn');

/* Isi nama pengirim dari CONFIG */
var senderNodes = document.querySelectorAll('.sender-text');
for (var s = 0; s < senderNodes.length; s++) {
  senderNodes[s].textContent = CONFIG.SENDER_NAME;
}

/* =========================================================
   TOAST, CONFETTI & EFEK TAP SPARKLE
   ========================================================= */
var toastTimer = null;
var PASTEL_COLORS = ['#f9e7a2', '#d7e5cf', '#ffd6c4', '#e8d7f5', '#efd06d'];

/** @param {string} text */
function showToast(text) {
  boardToast.textContent = text;
  boardToast.classList.add('is-show');
  if (toastTimer) {
    clearTimeout(toastTimer);
  }
  toastTimer = setTimeout(function () {
    boardToast.classList.remove('is-show');
  }, 2400);
}

/**
 * @param {HTMLElement} targetEl
 * @param {number} [count]
 */
function popConfetti(targetEl, count) {
  var rect = targetEl.getBoundingClientRect();
  var ox = rect.left + rect.width / 2;
  var oy = rect.top + rect.height / 2;
  var total = count || 14;

  for (var i = 0; i < total; i++) {
    (function (idx) {
      var dot = document.createElement('span');
      dot.className = 'confetti-dot';
      dot.style.left = ox + 'px';
      dot.style.top = oy + 'px';
      dot.style.backgroundColor = PASTEL_COLORS[idx % PASTEL_COLORS.length];
      dot.style.borderRadius = idx % 2 === 0 ? '50%' : '3px';
      document.body.appendChild(dot);

      var angle = (Math.PI * 2 * idx) / total + (Math.random() - 0.5) * 0.45;
      var dist = 50 + Math.random() * 68;
      var tx = Math.cos(angle) * dist;
      var ty = Math.sin(angle) * dist - 18;
      var rot = Math.floor((Math.random() - 0.5) * 260);

      setTimeout(function () {
        dot.style.transform = 'translate(' + tx + 'px, ' + ty + 'px) rotate(' + rot + 'deg) scale(0.7)';
        dot.style.opacity = '0';
      }, 20);

      setTimeout(function () {
        if (dot.parentNode) {
          dot.parentNode.removeChild(dot);
        }
      }, 920);
    })(i);
  }
}

/**
 * @param {number} x
 * @param {number} y
 */
function spawnTapSparkle(x, y) {
  var count = 5;
  for (var i = 0; i < count; i++) {
    (function (idx) {
      var sp = document.createElement('span');
      sp.className = 'tap-spark';
      sp.style.left = x + 'px';
      sp.style.top = y + 'px';
      sp.style.backgroundColor = PASTEL_COLORS[Math.floor(Math.random() * PASTEL_COLORS.length)];
      if (idx % 2 === 0) {
        sp.style.borderRadius = '2px';
      }
      document.body.appendChild(sp);

      var angle = (Math.PI * 2 * idx) / count + Math.random() * 0.5;
      var dist = 20 + Math.random() * 24;
      var tx = Math.cos(angle) * dist;
      var ty = Math.sin(angle) * dist - 6;

      setTimeout(function () {
        sp.style.transform = 'translate(' + tx + 'px, ' + ty + 'px) rotate(45deg) scale(0.45)';
        sp.style.opacity = '0';
      }, 16);

      setTimeout(function () {
        if (sp.parentNode) {
          sp.parentNode.removeChild(sp);
        }
      }, 650);
    })(i);
  }
}

var currentSlideNum = 1;

document.addEventListener('click', function (e) {
  if (currentSlideNum === 3) {
    return;
  }
  var tag = e.target && e.target.tagName ? e.target.tagName.toLowerCase() : '';
  if (tag === 'input' || tag === 'textarea') {
    return;
  }
  if (typeof e.clientX === 'number' && typeof e.clientY === 'number' && (e.clientX > 0 || e.clientY > 0)) {
    spawnTapSparkle(e.clientX, e.clientY);
  }
});

/* =========================================================
   AUDIO YOUTUBE IFRAME API
   ========================================================= */
var ytPlayer = null;
var ytReady = false;
var pendingPlay = false;
var isAudioPlaying = false;

/** @param {string} url */
function extractYouTubeId(url) {
  if (!url || typeof url !== 'string') {
    return '';
  }
  var clean = url.replace(/^\s+|\s+$/g, '');
  if (!clean) {
    return '';
  }
  if (/^[a-zA-Z0-9_-]{11}$/.test(clean)) {
    return clean;
  }
  var match = clean.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?.*?v=|embed\/|shorts\/|v\/))([a-zA-Z0-9_-]{11})/);
  return match ? match[1] : '';
}

var youtubeVideoId = extractYouTubeId(CONFIG.YOUTUBE_URL);

/** @param {boolean} playing */
function setAudioUi(playing) {
  isAudioPlaying = playing;
  if (playing) {
    audioBtn.classList.add('is-playing');
  } else {
    audioBtn.classList.remove('is-playing');
  }
}

function initYouTubeApi() {
  if (!youtubeVideoId) {
    return;
  }
  var tag = document.createElement('script');
  tag.src = 'https://www.youtube.com/iframe_api';
  var firstScript = document.getElementsByTagName('script')[0];
  firstScript.parentNode.insertBefore(tag, firstScript);
}

window.onYouTubeIframeAPIReady = function () {
  if (!youtubeVideoId || typeof YT === 'undefined' || !YT.Player) {
    return;
  }
  var startSec = parseInt(CONFIG.START_SECONDS, 10);
  if (isNaN(startSec) || startSec < 0) {
    startSec = 0;
  }

  ytPlayer = new YT.Player('yt-player', {
    width: '1',
    height: '1',
    videoId: youtubeVideoId,
    playerVars: {
      autoplay: 0,
      controls: 0,
      disablekb: 1,
      fs: 0,
      loop: 1,
      modestbranding: 1,
      playsinline: 1,
      playlist: youtubeVideoId,
      rel: 0,
      start: startSec
    },
    events: {
      onReady: function () {
        ytReady = true;
        if (pendingPlay) {
          playMusic();
        }
      },
      /** @param {{ data: number }} event */
      onStateChange: function (event) {
        if (event.data === YT.PlayerState.PLAYING) {
          pendingPlay = false;
          setAudioUi(true);
        } else if (event.data === YT.PlayerState.PAUSED) {
          setAudioUi(false);
        } else if (event.data === YT.PlayerState.ENDED) {
          try {
            ytPlayer.seekTo(startSec, true);
            ytPlayer.playVideo();
          } catch (err) {
            setAudioUi(false);
          }
        }
      },
      onError: function () {
        pendingPlay = false;
        setAudioUi(false);
        showToast('Audio YouTube gagal dimuat.');
      }
    }
  });
};

function playMusic() {
  if (!youtubeVideoId) {
    return;
  }
  if (!ytReady || !ytPlayer) {
    pendingPlay = true;
    return;
  }
  try {
    ytPlayer.unMute();
    ytPlayer.playVideo();
    setAudioUi(true);
  } catch (err) {
    pendingPlay = false;
    setAudioUi(false);
  }
}

function pauseMusic() {
  pendingPlay = false;
  if (!ytReady || !ytPlayer) {
    setAudioUi(false);
    return;
  }
  try {
    ytPlayer.pauseVideo();
    setAudioUi(false);
  } catch (err) {
    setAudioUi(false);
  }
}

audioBtn.addEventListener('click', function (e) {
  e.stopPropagation();
  if (!youtubeVideoId) {
    showToast('Link YouTube belum diisi di baris atas script.js');
    return;
  }
  if (isAudioPlaying || pendingPlay) {
    pauseMusic();
  } else {
    playMusic();
  }
});

initYouTubeApi();

/* =========================================================
   NAVIGASI SLIDE
   ========================================================= */
var slideTimers = [];

function clearSlideTimers() {
  for (var i = 0; i < slideTimers.length; i++) {
    clearTimeout(slideTimers[i]);
  }
  slideTimers = [];
}

/** @param {number} activeNumber */
function updateDots(activeNumber) {
  for (var i = 0; i < dotNodes.length; i++) {
    dotNodes[i].classList.remove('is-active');
    dotNodes[i].classList.remove('is-done');
    if (i + 1 < activeNumber) {
      dotNodes[i].classList.add('is-done');
    } else if (i + 1 === activeNumber) {
      dotNodes[i].classList.add('is-active');
    }
  }
}

/** @param {number} number */
function goToSlide(number) {
  clearSlideTimers();
  currentSlideNum = number;

  for (var i = 0; i < allSlides.length; i++) {
    allSlides[i].classList.remove('active');
  }

  var target = allSlides[number - 1];
  target.classList.add('active');
  target.scrollTop = 0;
  updateDots(number);

  if (number === 3 || number === 4) {
    document.body.classList.add('is-night-slide');
  } else {
    document.body.classList.remove('is-night-slide');
  }

  if (number === 3) {
    startFireworks();
  } else {
    stopFireworks();
  }

  if (number !== 4) {
    clearFlyingLanterns();
  }
}

function syncVisitorName() {
  var raw = visitorNameInput.value.replace(/^\s+|\s+$/g, '');
  ticketNameEl.textContent = raw ? raw : 'Kamu';
  letterNameEl.textContent = raw ? raw : 'kamu';
}

/* =========================================================
   SLIDE 2 - TIKET
   ========================================================= */
var isTicketStamped = false;

function resetTicket() {
  isTicketStamped = false;
  ticketCard.classList.remove('is-stamped');
  ticketStatusEl.textContent = 'Siap dicap';
  ticketStampEl.textContent = 'READY';
  ticketHintEl.textContent = 'Tap tiketnya';
  toSlide3Btn.classList.add('is-hidden');
}

function stampTicket() {
  if (!isTicketStamped) {
    isTicketStamped = true;
    ticketCard.classList.add('is-stamped');
    ticketStatusEl.textContent = 'Siap masuk!';
    ticketStampEl.textContent = 'VALID';
    ticketHintEl.textContent = 'Tiket aman.';
    toSlide3Btn.classList.remove('is-hidden');
    popConfetti(ticketCard, 16);
  } else {
    popConfetti(ticketStampEl, 10);
  }
}

ticketCard.addEventListener('click', stampTicket);
ticketCard.addEventListener('keydown', function (e) {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    stampTicket();
  }
});

/* =========================================================
   SLIDE 3 - KEMBANG API CANVAS (PASTEL & EMAS)
   ========================================================= */
var canvas = document.getElementById('fireworks-canvas');
var ctx = canvas.getContext('2d');
var cw = window.innerWidth;
var ch = window.innerHeight;
var rockets = [];
var particles = [];
var fwRunning = false;
var fwRafId = null;
var nextAutoLaunch = 0;
var MAX_PARTICLES = 210;

var FW_PALETTES = [
  ['#fff8dc', '#f9e7a2', '#efd06d'],
  ['#ffeae0', '#ffd6c4', '#f4a98c'],
  ['#eff8eb', '#d7e5cf', '#a6c49a'],
  ['#f4edff', '#ded0f7', '#f9e7a2']
];

function resizeCanvas() {
  var dpr = window.devicePixelRatio || 1;
  if (dpr > 1.5) {
    dpr = 1.5;
  }
  cw = window.innerWidth;
  ch = window.innerHeight;
  canvas.width = Math.floor(cw * dpr);
  canvas.height = Math.floor(ch * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

resizeCanvas();
window.addEventListener('resize', resizeCanvas);

function pickPalette() {
  return FW_PALETTES[Math.floor(Math.random() * FW_PALETTES.length)];
}

/**
 * @param {number} x
 * @param {number} y
 * @param {number} [scale]
 */
function createBurst(x, y, scale) {
  var palette = pickPalette();
  var count = Math.floor((24 + Math.random() * 12) * (scale || 1));
  if (particles.length + count > MAX_PARTICLES) {
    count = MAX_PARTICLES - particles.length;
  }
  if (count <= 0) {
    return;
  }

  var ring = Math.random() > 0.45;
  var baseSpeed = (2 + Math.random() * 2.1) * (scale || 1);

  for (var i = 0; i < count; i++) {
    var angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.22;
    var speed = ring ? baseSpeed * (0.72 + Math.random() * 0.3) : baseSpeed * (0.3 + Math.random() * 0.88);
    particles.push({
      x: x,
      y: y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      alpha: 1,
      decay: 0.013 + Math.random() * 0.012,
      size: 1.8 + Math.random() * 2,
      color: palette[Math.floor(Math.random() * palette.length)]
    });
  }

  particles.push({
    x: x,
    y: y,
    vx: 0,
    vy: 0,
    alpha: 0.85,
    decay: 0.075,
    size: 11 * (scale || 1),
    color: '#fffdf4'
  });
}

/**
 * @param {number} [startX]
 * @param {number} [targetY]
 */
function launchRocket(startX, targetY) {
  var x = typeof startX === 'number' ? startX : cw * (0.14 + Math.random() * 0.72);
  var ty = typeof targetY === 'number' ? targetY : ch * (0.15 + Math.random() * 0.36);
  var dist = ch - ty;
  var speed = Math.sqrt(dist * 0.2) + Math.random() * 1.4;
  var palette = pickPalette();

  rockets.push({
    x: x,
    y: ch + 8,
    vx: (Math.random() - 0.5) * 1.4,
    vy: -speed,
    targetY: ty,
    color: palette[0]
  });
}

/** @param {number} timestamp */
function fwLoop(timestamp) {
  if (!fwRunning) {
    return;
  }

  ctx.globalCompositeOperation = 'destination-out';
  ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
  ctx.fillRect(0, 0, cw, ch);

  ctx.globalCompositeOperation = 'lighter';

  if (timestamp > nextAutoLaunch) {
    launchRocket();
    if (Math.random() > 0.55) {
      launchRocket();
    }
    nextAutoLaunch = timestamp + 700 + Math.random() * 650;
  }

  for (var r = rockets.length - 1; r >= 0; r--) {
    var rk = rockets[r];
    rk.x += rk.vx;
    rk.y += rk.vy;
    rk.vy += 0.085;

    ctx.beginPath();
    ctx.arc(rk.x, rk.y, 2.3, 0, Math.PI * 2);
    ctx.fillStyle = rk.color;
    ctx.fill();

    if (rk.y <= rk.targetY || rk.vy >= -0.8) {
      createBurst(rk.x, rk.y, 0.92 + Math.random() * 0.24);
      rockets.splice(r, 1);
    }
  }

  for (var p = particles.length - 1; p >= 0; p--) {
    var pt = particles[p];
    pt.x += pt.vx;
    pt.y += pt.vy;
    pt.vx *= 0.965;
    pt.vy = pt.vy * 0.965 + 0.042;
    pt.alpha -= pt.decay;

    if (pt.alpha <= 0.02) {
      particles.splice(p, 1);
    } else {
      ctx.globalAlpha = pt.alpha;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
      ctx.fillStyle = pt.color;
      ctx.fill();
    }
  }

  ctx.globalAlpha = 1;
  ctx.globalCompositeOperation = 'source-over';
  fwRafId = window.requestAnimationFrame(fwLoop);
}

function startFireworks() {
  resizeCanvas();
  rockets = [];
  particles = [];
  ctx.clearRect(0, 0, cw, ch);
  toSlide4Btn.classList.remove('is-visible');

  fwRunning = true;
  nextAutoLaunch = (window.performance ? performance.now() : Date.now()) + 850;

  createBurst(cw * 0.26, ch * 0.26, 0.95);
  createBurst(cw * 0.74, ch * 0.24, 0.95);

  for (var i = 0; i < 3; i++) {
    (function (idx) {
      slideTimers.push(setTimeout(function () {
        if (fwRunning) {
          launchRocket();
        }
      }, idx * 280));
    })(i);
  }

  slideTimers.push(setTimeout(function () {
    toSlide4Btn.classList.add('is-visible');
  }, 1500));

  if (fwRafId) {
    window.cancelAnimationFrame(fwRafId);
  }
  fwRafId = window.requestAnimationFrame(fwLoop);
}

function stopFireworks() {
  fwRunning = false;
  if (fwRafId) {
    window.cancelAnimationFrame(fwRafId);
    fwRafId = null;
  }
  rockets = [];
  particles = [];
  ctx.clearRect(0, 0, cw, ch);
}

slide3.addEventListener('click', function (e) {
  if (!fwRunning) {
    return;
  }
  var rect = canvas.getBoundingClientRect();
  createBurst(e.clientX - rect.left, e.clientY - rect.top, 1.05);
});

/* =========================================================
   SLIDE 4 - LENTERA HARAPAN
   ========================================================= */
var lanternCount = 0;
var activeLanterns = [];

function clearWishChips() {
  for (var i = 0; i < wishChips.length; i++) {
    wishChips[i].classList.remove('is-selected');
  }
}

for (var c = 0; c < wishChips.length; c++) {
  (function (chip) {
    chip.addEventListener('click', function () {
      clearWishChips();
      chip.classList.add('is-selected');
      lanternInput.value = chip.getAttribute('data-wish') || '';
    });
  })(wishChips[c]);
}

lanternInput.addEventListener('input', clearWishChips);

function clearFlyingLanterns() {
  for (var i = 0; i < activeLanterns.length; i++) {
    if (activeLanterns[i].parentNode) {
      activeLanterns[i].parentNode.removeChild(activeLanterns[i]);
    }
  }
  activeLanterns = [];
}

function resetLanternSlide() {
  lanternCount = 0;
  clearWishChips();
  lanternInput.value = '';
  clearFlyingLanterns();
  lanternStatusEl.classList.remove('is-sent');
  lanternStatusEl.textContent = 'Cuma muncul di layarmu.';
}

function buildLanternSvg() {
  return (
    '<svg class="flying-svg" viewBox="0 0 64 72" fill="none">' +
      '<path d="M16 20C16 11 23 7 32 7C41 7 48 11 48 20L44 50H20L16 20Z" fill="#f7d277" stroke="#fff3c9" stroke-width="1.6"></path>' +
      '<ellipse cx="32" cy="34" rx="10" ry="12" fill="#fff5cf"></ellipse>' +
      '<ellipse cx="32" cy="50" rx="12" ry="3.4" fill="#7c5636" stroke="#f9e7a2" stroke-width="1"></ellipse>' +
      '<ellipse cx="32" cy="49.5" rx="4.5" ry="2" fill="#fff9e2"></ellipse>' +
      '<line x1="25" y1="53" x2="25" y2="62" stroke="#f9e7a2" stroke-width="1.4" stroke-linecap="round"></line>' +
      '<line x1="39" y1="53" x2="39" y2="62" stroke="#f9e7a2" stroke-width="1.4" stroke-linecap="round"></line>' +
    '</svg>'
  );
}

function launchLantern() {
  var rawWish = lanternInput.value.replace(/^\s+|\s+$/g, '');
  var wishText = rawWish ? rawWish : 'Tahun 2027 yang enak';

  if (activeLanterns.length >= 4) {
    var oldest = activeLanterns.shift();
    if (oldest && oldest.parentNode) {
      oldest.parentNode.removeChild(oldest);
    }
  }

  var wrapper = document.createElement('div');
  wrapper.className = 'flying-lantern';
  wrapper.style.left = (50 + (Math.random() - 0.5) * 36) + '%';

  var sway = document.createElement('div');
  sway.className = 'flying-sway';
  sway.innerHTML = buildLanternSvg();

  var tag = document.createElement('div');
  tag.className = 'wish-tag';
  tag.textContent = wishText;

  sway.appendChild(tag);
  wrapper.appendChild(sway);
  lanternFlyLayer.appendChild(wrapper);
  activeLanterns.push(wrapper);

  lanternCount += 1;
  lanternStatusEl.classList.add('is-sent');
  lanternStatusEl.textContent = lanternCount === 1
    ? 'Lenteramu udah terbang.'
    : lanternCount + ' lentera udah terbang.';

  setTimeout(function () {
    if (wrapper.parentNode) {
      wrapper.parentNode.removeChild(wrapper);
    }
    var idx = activeLanterns.indexOf(wrapper);
    if (idx !== -1) {
      activeLanterns.splice(idx, 1);
    }
  }, 7200);
}

lanternFlyBtn.addEventListener('click', launchLantern);

/* =========================================================
   SLIDE 6 - KALENDER FLIP
   ========================================================= */
var isNewYearDate = false;

/** @param {boolean} animate */
function renderCalendar(animate) {
  if (isNewYearDate) {
    calFlipBtn.classList.add('is-jan');
    calMonthEl.textContent = 'JAN 2027';
    calDayEl.textContent = '01';
    calHintEl.textContent = 'Udah 2027!';
  } else {
    calFlipBtn.classList.remove('is-jan');
    calMonthEl.textContent = 'DES 2026';
    calDayEl.textContent = '31';
    calHintEl.textContent = 'Tap buat balik';
  }
  if (animate) {
    calPage.classList.remove('is-flipping');
    void calPage.offsetWidth;
    calPage.classList.add('is-flipping');
  }
}

calFlipBtn.addEventListener('click', function () {
  isNewYearDate = !isNewYearDate;
  renderCalendar(true);
  if (isNewYearDate) {
    popConfetti(calFlipBtn, 16);
  }
});

/* =========================================================
   EVENT TOMBOL PINDAH SLIDE
   ========================================================= */
openBtn.addEventListener('click', function () {
  syncVisitorName();
  playMusic();
  resetTicket();
  resetLanternSlide();
  isNewYearDate = false;
  renderCalendar(false);
  goToSlide(2);
});

toSlide3Btn.addEventListener('click', function () {
  goToSlide(3);
});

toSlide4Btn.addEventListener('click', function (e) {
  e.stopPropagation();
  goToSlide(4);
});

toSlide5Btn.addEventListener('click', function () {
  goToSlide(5);
});

toSlide6Btn.addEventListener('click', function () {
  goToSlide(6);
});

replayBtn.addEventListener('click', function () {
  resetTicket();
  resetLanternSlide();
  isNewYearDate = false;
  renderCalendar(false);
  goToSlide(1);
});
