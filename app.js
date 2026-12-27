/* ============================================================
   Саша & Лиза — 2 месяца
   ============================================================ */
(() => {
  "use strict";

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const pad = (n) => String(n).padStart(2, "0");

  /* ------------------------------------------------------------
     1. Даты: старт 29 октября, праздник — через 2 месяца
     ------------------------------------------------------------ */
  const MONTHS_RU = [
    "января", "февраля", "марта", "апреля", "мая", "июня",
    "июля", "августа", "сентября", "октября", "ноября", "декабря",
  ];

  function getStartDate() {
    const now = new Date();
    let start = new Date(now.getFullYear(), 9, 29, 0, 0, 0); // 29 октября
    if (start > now) start = new Date(now.getFullYear() - 1, 9, 29, 0, 0, 0);
    return start;
  }

  const START = getStartDate();
  const HOLIDAY = new Date(START.getFullYear(), START.getMonth() + 2, START.getDate());
  const DAYS_TOGETHER = Math.round((HOLIDAY - START) / 86400000);

  const startLabel = $("#startDateLabel");
  if (startLabel) startLabel.textContent = `${START.getDate()} ${MONTHS_RU[START.getMonth()]}`;

  const timelineTitle = $("#timelineList")?.closest(".section")?.querySelector(".section__title");
  if (timelineTitle) timelineTitle.textContent = `${DAYS_TOGETHER} день вместе`;

  const els = {
    days: $("#days"),
    hours: $("#hours"),
    minutes: $("#minutes"),
    seconds: $("#seconds"),
  };

  function tickTogether() {
    const diff = Math.max(0, Date.now() - START.getTime());
    const totalSec = Math.floor(diff / 1000);
    const d = Math.floor(totalSec / 86400);
    const h = Math.floor((totalSec % 86400) / 3600);
    const m = Math.floor((totalSec % 3600) / 60);
    const s = totalSec % 60;

    if (els.days) els.days.textContent = d;
    if (els.hours) els.hours.textContent = pad(h);
    if (els.minutes) els.minutes.textContent = pad(m);
    if (els.seconds) els.seconds.textContent = pad(s);
  }

  tickTogether();
  setInterval(tickTogether, 1000);

  /* Обратный отсчёт до праздника (29 декабря) */
  const countdownEl = $("#holidayCountdown");
  function tickHoliday() {
    if (!countdownEl) return;
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    let holiday = new Date(today.getFullYear(), 11, 29); // 29 декабря
    if (holiday < today) holiday = new Date(today.getFullYear() + 1, 11, 29);
    const diffDays = Math.round((holiday - today) / 86400000);

    if (diffDays === 0) {
      countdownEl.innerHTML = "Сегодня наш день ♥";
    } else if (diffDays === 1) {
      countdownEl.innerHTML = "До нашего праздника остался <strong>1 день</strong>";
    } else if (diffDays <= 5) {
      countdownEl.innerHTML = `До нашего праздника осталось <strong>${diffDays} дня</strong>`;
    } else {
      countdownEl.innerHTML = `До нашего праздника осталось <strong>${diffDays} дней</strong>`;
    }
    countdownEl.hidden = false;
  }
  tickHoliday();

  /* ------------------------------------------------------------
     2. Галерея: photos/1.jpg … photos/6.jpg
     ------------------------------------------------------------ */
  const PHOTOS = [
    { file: "1", emoji: "🌸", title: "Лиза", sub: "Единственная и не повторимая" },
    { file: "2", emoji: "🌙", title: "Наши прогулки", sub: "Вечерние улицы и тёплые руки" },
    { file: "3", emoji: "🎮", title: "Вместе даже в Roblox", sub: "Наш собственный мир" },
    { file: "4", emoji: "🥂", title: "Твоё День Рождение", sub: "За столом, плечом к плечу" },
    { file: "7", emoji: "🪿", title: "Вечерние посиделки", sub: "Самые тёплые вечера, проведённые вместе" },
    { file: "6", emoji: "🤞", title: "Саша", sub: "Твой любимый человек" },
  ];

  const EXTS = ["jpg", "jpeg", "png", "webp"];
  const galleryGrid = $("#galleryGrid");

  function loadPhoto(basePath, exts, onLoad, onFail) {
    let i = 0;
    const tryNext = () => {
      if (i >= exts.length) return onFail();
      const img = new Image();
      img.alt = "";
      img.decoding = "async";
      img.onload = () => onLoad(img);
      img.onerror = () => {
        i += 1;
        tryNext();
      };
      img.src = `${basePath}.${exts[i]}`;
    };
    tryNext();
  }

  if (galleryGrid) {
    PHOTOS.forEach((p, idx) => {
      const item = document.createElement("figure");
      item.className = "gallery__item";
      item.style.setProperty("--i", idx);

      const media = document.createElement("div");
      media.className = "gallery__media";

      const cap = document.createElement("figcaption");
      cap.className = "gallery__cap";
      cap.innerHTML = `<div class="gallery__title">${p.title}</div><div class="gallery__sub">${p.sub}</div>`;

      item.appendChild(media);
      item.appendChild(cap);
      galleryGrid.appendChild(item);

      loadPhoto(`photos/${p.file}`, EXTS, (img) => {
        img.alt = p.title;
        media.appendChild(img);
        if (p.file === "1") setDiscCover(img.src);
      }, () => {
        const ph = document.createElement("div");
        ph.className = "gallery__placeholder";
        ph.innerHTML = `
          <span class="gallery__placeholder-emoji">${p.emoji}</span>
          <span class="gallery__placeholder-text">Наше фото скоро появится</span>`;
        media.appendChild(ph);
      });
    });
  }

  /* ------------------------------------------------------------
     3. Причины
     ------------------------------------------------------------ */
  const REASONS = [
    "За твою улыбку, от которой у меня внутри становится тепло",
    "За наши вечерние прогулки за руку",
    "За то, что с тобой даже обычный день становится особенным",
    "За твой смех, который я хочу слышать каждый день",
    "За то, что ты понимаешь меня без слов",
    "За то, как ты заботишься и обнимаешь",
    "За то, что ты — моя, а я — твой",
  ];

  const EXTRA_REASONS = [
    "За то, как ты смотришь на меня, когда думаешь, что я не вижу",
    "За наши глупые шутки, понятные только нам двоим",
    "За то, что рядом с тобой я могу быть собой",
    "За твой голос, который успокаивает лучше любой музыки",
    "За каждый «доброе утро» и «спокойной ночи»",
    "За то, что ты моя, и я твой",
    "За тёплые объятия, из которых не хочется выходить",
    "За то, что ты веришь в меня",
  ];

  const reasonsGrid = $("#reasonsGrid");
  if (reasonsGrid) {
    REASONS.forEach((text, i) => {
      const card = document.createElement("article");
      card.className = "reason";
      card.style.setProperty("--i", i);
      card.innerHTML = `
        <span class="reason__num">№ ${i + 1}</span>
        <p class="reason__text">${text}</p>`;
      reasonsGrid.appendChild(card);
    });
  }

  const reasonBtn = $("#reasonBtn");
  const reasonExtra = $("#reasonExtra");
  if (reasonBtn && reasonExtra) {
    let last = -1;
    reasonBtn.addEventListener("click", () => {
      let idx = Math.floor(Math.random() * EXTRA_REASONS.length);
      if (idx === last) idx = (idx + 1) % EXTRA_REASONS.length;
      last = idx;
      reasonExtra.classList.remove("is-shown");
      // небольшая пауза, чтобы анимация повторилась
      setTimeout(() => {
        reasonExtra.textContent = EXTRA_REASONS[idx];
        reasonExtra.classList.add("is-shown");
      }, 120);
    });
  }

  /* ------------------------------------------------------------
     4. Плеер: GONE.Fludd — «Любовь и Хардкор»
        Если есть audio/love-and-hardcore.mp3 — играет он,
        иначе — синтезированный тёплый lo-fi бит через Web Audio API.
     ------------------------------------------------------------ */
  const disc = $("#disc");
  const playBtn = $("#playBtn");
  const progressFill = $("#progressFill");
  const progressBar = $("#progressBar");
  const timeCurrent = $("#timeCurrent");
  const timeTotal = $("#timeTotal");
  const lyricLine = $("#lyricLine");
  const playerHint = $("#playerHint");
  const discCover = $("#discCover");
  const discLabel = disc ? $(".disc__label", disc) : null;

  if (discLabel && !discLabel.querySelector("img[src]")) discLabel.classList.add("is-empty");

  function setDiscCover(src) {
    const cover = document.getElementById("discCover");
    const label = document.querySelector(".disc__label");
    if (!cover || !label) return;
    cover.src = src;
    label.classList.remove("is-empty");
  }

  const fmtTime = (sec) => {
    if (!isFinite(sec) || sec < 0) sec = 0;
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${pad(s)}`;
  };

  const Player = (() => {
  const CANDIDATES = window.location.protocol === "file:"
    ? [
        "file:///C:/Users/ALEKS/Desktop/SL/audio/love-and-hardcore.mp3",
        "audio/love-and-hardcore.mp3"
      ]
    : [
        "audio/love-and-hardcore.mp3",
        "../audio/love-and-hardcore.mp3",
        "../SL/audio/love-and-hardcore.mp3"
      ];

  const audio = new Audio();
  audio.preload = "auto";

  let playing = false;
  let mode = null;
  let candidateIndex = 0;
  let onStateChange = () => {};

  function setPlaying(value) {
    playing = value;
    mode = value ? "file" : null;
    onStateChange(value);
  }

  function fileError() {
    if (playerHint) {
      playerHint.textContent =
        "Песня не найдена. Проверьте, что файл находится в папке audio рядом с index.html.";
    }
    setPlaying(false);
  }

  async function play() {
    while (candidateIndex < CANDIDATES.length) {
      audio.src = CANDIDATES[candidateIndex];

      try {
        if (audio.ended) audio.currentTime = 0;
        await audio.play();

        setPlaying(true);
        if (playerHint) {
          playerHint.textContent =
            "Играет GONE.Fludd — «Любовь и Хардкор». Нажмите ещё раз, чтобы поставить на паузу.";
        }
        return;
      } catch (e) {
        candidateIndex++;
      }
    }

    fileError();
  }

  function pause() {
    audio.pause();
    setPlaying(false);
  }

  function toggle() {
    playing ? pause() : play();
  }

  audio.addEventListener("ended", () => setPlaying(false));

  audio.addEventListener("loadedmetadata", () => {
    if (playerHint) {
      playerHint.textContent =
        "Нажмите на пластинку или проигрыватель — заиграет наш трек.";
    }
  });

  audio.addEventListener("error", () => {
    if (playing) fileError();
  });

  // Сразу загружаем первый вариант пути
  audio.src = CANDIDATES[0];
  audio.load();

  return {
    toggle,
    play,
    pause,

    seek(fraction) {
      fraction = Math.min(1, Math.max(0, fraction));
      if (audio.duration) {
        audio.currentTime = fraction * audio.duration;
      }
    },

    getPosition() {
      return {
        current: audio.currentTime || 0,
        duration: audio.duration || 0
      };
    },

    getAnalyser() {
      return null;
    },

    getMode() {
      return mode;
    },

    isPlaying() {
      return playing;
    },

    setOnStateChange(fn) {
      onStateChange = fn;
    },

    LOOP: 0
  };
})();

  /* ---------- UI плеера ---------- */
  let lyricTimer = null;
  const lyricWords = lyricLine ? $$("span", lyricLine) : [];

  function resetLyrics() {
    if (lyricTimer) clearInterval(lyricTimer);
    lyricTimer = null;
    lyricWords.forEach((w) => w.classList.remove("is-sung"));
  }

  function startLyrics() {
    resetLyrics();
    let i = 0;
    lyricTimer = setInterval(() => {
      if (i >= lyricWords.length) {
        clearInterval(lyricTimer);
        lyricTimer = null;
        return;
      }
      lyricWords[i].classList.add("is-sung");
      i += 1;
    }, 420);
  }

  Player.setOnStateChange((isPlaying) => {
    if (playBtn) {
      playBtn.classList.toggle("is-playing", isPlaying);
      playBtn.setAttribute("aria-pressed", String(isPlaying));
      playBtn.setAttribute("aria-label", isPlaying ? "Пауза" : "Играть отрывок");
    }
    if (disc) disc.classList.toggle("is-spinning", isPlaying);
    if (isPlaying) startLyrics();
    else resetLyrics();
  });

  if (playBtn) playBtn.addEventListener("click", () => Player.toggle());
  if (disc) {
    disc.addEventListener("click", () => Player.toggle());
    disc.setAttribute("role", "button");
    disc.setAttribute("tabindex", "0");
    disc.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        Player.toggle();
      }
    });
  }

  if (progressBar) {
    const seekFromEvent = (e) => {
      const rect = progressBar.getBoundingClientRect();
      const x = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left;
      Player.seek(x / rect.width);
    };
    progressBar.addEventListener("click", seekFromEvent);
    progressBar.addEventListener("keydown", (e) => {
      const pos = Player.getPosition();
      const frac = pos.duration ? pos.current / pos.duration : 0;
      if (e.key === "ArrowRight") Player.seek(frac + 0.05);
      if (e.key === "ArrowLeft") Player.seek(frac - 0.05);
    });
  }

  /* ---------- Визуализатор ---------- */
  const vizCanvas = $("#visualizer");
  if (vizCanvas) {
    const vctx = vizCanvas.getContext("2d");
    let data = null;

    const resizeViz = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = vizCanvas.clientWidth;
      const h = vizCanvas.clientHeight;
      if (!w || !h) return;
      vizCanvas.width = Math.round(w * dpr);
      vizCanvas.height = Math.round(h * dpr);
      vctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resizeViz();
    window.addEventListener("resize", resizeViz);

    const BARS = 42;

    function drawViz() {
      const w = vizCanvas.clientWidth;
      const h = vizCanvas.clientHeight;
      if (!w || !h) {
        requestAnimationFrame(drawViz);
        return;
      }
      vctx.clearRect(0, 0, w, h);

      const analyser = Player.getAnalyser();
      if (analyser) {
        if (!data || data.length !== analyser.frequencyBinCount) {
          data = new Uint8Array(analyser.frequencyBinCount);
        }
        analyser.getByteFrequencyData(data);
      }

      const gap = 4;
      const barW = Math.max(2, (w - gap * (BARS - 1)) / BARS);
      const grad = vctx.createLinearGradient(0, h, 0, 0);
      grad.addColorStop(0, "rgba(217, 160, 102, 0.55)");
      grad.addColorStop(1, "rgba(232, 192, 138, 1)");

      for (let i = 0; i < BARS; i++) {
        let v = 0.06;
        if (data) {
          // берём низкие и средние частоты — там больше «тепла»
          const idx = Math.floor(Math.pow(i / BARS, 1.4) * (data.length * 0.7)) + 1;
          v = Math.max(0.06, (data[Math.min(idx, data.length - 1)] / 255) * 1.15);
        }
        const bh = Math.max(3, v * h);
        const x = i * (barW + gap);
        const y = h - bh;
        vctx.fillStyle = grad;
        vctx.beginPath();
        const r = Math.min(barW / 2, 3);
        vctx.roundRect ? vctx.roundRect(x, y, barW, bh, r) : vctx.rect(x, y, barW, bh);
        vctx.fill();
      }

      requestAnimationFrame(drawViz);
    }
    requestAnimationFrame(drawViz);
  }

  /* ---------- Прогресс и время ---------- */
  let uiRaf = null;
  let lastPos = 0;

  function updatePlayerUI() {
    const pos = Player.getPosition();
    if (pos.duration > 0) {
      const frac = Math.min(1, pos.current / pos.duration);
      if (progressFill) progressFill.style.width = `${frac * 100}%`;
      if (progressBar) progressBar.setAttribute("aria-valuenow", String(Math.round(frac * 100)));
      if (timeTotal) timeTotal.textContent = fmtTime(pos.duration);
    }
    if (timeCurrent) timeCurrent.textContent = fmtTime(pos.current);
    lastPos = pos.current;
    uiRaf = requestAnimationFrame(updatePlayerUI);
  }
  updatePlayerUI();

  /* ------------------------------------------------------------
     5. Появление блоков при скролле
     ------------------------------------------------------------ */
  const revealTargets = [
    ".section__head",
    ".player",
    ".letter",
    ".reasons__more",
  ];
  $$(revealTargets.join(",")).forEach((el) => el.classList.add("reveal"));

  const staggerTargets = [".gallery", ".reasons", ".timeline"];
  const qsa = (sel) => Array.from(document.querySelectorAll(sel));
  qsa(staggerTargets.join(",")).forEach((el) => el.classList.add("stagger"));
  qsa(".timeline__item").forEach((li, i) => li.style.setProperty("--i", i));

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });

  $$(".reveal, .stagger").forEach((el) => io.observe(el));

  /* ------------------------------------------------------------
     6. Плавающие сердечки на фоне
     ------------------------------------------------------------ */
  const heartsCanvas = $("#hearts");
  if (heartsCanvas) {
    const hctx = heartsCanvas.getContext("2d");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let hearts = [];
    let hw = 0;
    let hh = 0;

    const resizeHearts = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      hw = window.innerWidth;
      hh = window.innerHeight;
      heartsCanvas.width = Math.round(hw * dpr);
      heartsCanvas.height = Math.round(hh * dpr);
      hctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resizeHearts();
    window.addEventListener("resize", resizeHearts);

    const COLORS = [
      "217, 160, 102", // карамель
      "227, 166, 143", // роза
      "196, 162, 136", // бежевый
    ];

    function makeHeart(randomY) {
      return {
        x: Math.random() * hw,
        y: randomY ? Math.random() * hh : hh + 40,
        size: 7 + Math.random() * 16,
        speed: 0.18 + Math.random() * 0.5,
        drift: (Math.random() - 0.5) * 0.35,
        phase: Math.random() * Math.PI * 2,
        wobble: 0.4 + Math.random() * 0.9,
        alpha: 0.05 + Math.random() * 0.12,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
      };
    }

    const HEART_COUNT = Math.min(34, Math.max(14, Math.round(hw / 45)));
    hearts = Array.from({ length: HEART_COUNT }, () => makeHeart(true));

    function drawHeart(x, y, s, color, alpha) {
      hctx.save();
      hctx.translate(x, y);
      hctx.beginPath();
      hctx.moveTo(0, s * 0.35);
      hctx.bezierCurveTo(0, 0, -s, -s * 0.15, -s, -s * 0.55);
      hctx.bezierCurveTo(-s, -s * 1.05, -s * 0.35, -s * 1.15, 0, -s * 0.7);
      hctx.bezierCurveTo(s * 0.35, -s * 1.15, s, -s * 1.05, s, -s * 0.55);
      hctx.bezierCurveTo(s, -s * 0.15, 0, 0, 0, s * 0.35);
      hctx.closePath();
      hctx.fillStyle = `rgba(${color}, ${alpha})`;
      hctx.fill();
      hctx.restore();
    }

    function drawHearts() {
      hctx.clearRect(0, 0, hw, hh);
      for (const p of hearts) {
        p.phase += 0.012;
        p.y -= p.speed;
        p.x += p.drift + Math.sin(p.phase) * p.wobble * 0.25;

        if (p.y < -50) {
          Object.assign(p, makeHeart(false));
          p.x = Math.random() * hw;
        }
        if (p.x < -40) p.x = hw + 30;
        if (p.x > hw + 40) p.x = -30;

        drawHeart(p.x, p.y, p.size, p.color, p.alpha);
      }
      if (!reduceMotion) requestAnimationFrame(drawHearts);
    }

    if (reduceMotion) drawHearts();
    else requestAnimationFrame(drawHearts);
  }

  /* ------------------------------------------------------------
     7. Сюрприз: письмо + сердечки-конфетти
     ------------------------------------------------------------ */
  const surpriseBtn = $("#surpriseBtn");
  const surpriseText = $("#surpriseText");

  const SURPRISES = [
    "Ты — лучшее, что случилось со мной за этот год. С нашими 2 месяцами, родная ♥",
    "61 день вместе — и я хочу, чтобы этих дней было ещё тысячи. Люблю тебя!",
    "Спасибо, что ты есть. Пусть впереди будет ещё много наших ночных прогулок и тёплых вечеров ♥",
  ];

  function heartBurst(originEl) {
    const rect = originEl.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const symbols = ["♥", "🤎", "✨", "🤍"];
    for (let i = 0; i < 26; i++) {
      const el = document.createElement("span");
      el.textContent = symbols[i % symbols.length];
      el.style.cssText = `
        position: fixed; left: ${cx}px; top: ${cy}px; z-index: 999;
        font-size: ${14 + Math.random() * 20}px; pointer-events: none;
        color: ${["#e8c08a", "#d9a066", "#e3a68f", "#f6ede2"][i % 4]};
        will-change: transform, opacity;`;
      document.body.appendChild(el);

      const angle = Math.random() * Math.PI * 2;
      const dist = 80 + Math.random() * 220;
      const dx = Math.cos(angle) * dist;
      const dy = Math.sin(angle) * dist - 120;

      const anim = el.animate(
        [
          { transform: "translate(-50%, -50%) scale(0.4) rotate(0deg)", opacity: 1 },
          { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(1.1) rotate(${(Math.random() - 0.5) * 300}deg)`, opacity: 0 },
        ],
        { duration: 1200 + Math.random() * 800, easing: "cubic-bezier(0.16, 1, 0.3, 1)" }
      );
      anim.onfinish = () => el.remove();
    }
  }

  if (surpriseBtn && surpriseText) {
    let count = 0;
    surpriseBtn.addEventListener("click", () => {
      const text = SURPRISES[count % SURPRISES.length];
      count += 1;
      surpriseText.classList.remove("is-shown");
      setTimeout(() => {
        surpriseText.textContent = text;
        surpriseText.classList.add("is-shown");
      }, 120);
      heartBurst(surpriseBtn);
    });
  }
})();
