/* ============================================================================
   MEOW LOVE — LOGIC TƯƠNG TÁC & RENDER DỮ LIỆU TỪ MEOW_CONFIG
   ============================================================================ */

(function () {
  "use strict";

  const cfg = window.MEOW_CONFIG;
  if (!cfg) return;

  // ==========================================================================
  // 1. WEB AUDIO SYNTH (MEOW & BONK - KHÔNG CẦN FILE MP3 NGOÀI)
  // ==========================================================================
  let soundEnabled = true;
  let audioCtx = null;

  function getAudioContext() {
    if (!audioCtx && (window.AudioContext || window.webkitAudioContext)) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume();
    }
    return audioCtx;
  }

  function playMeowSound() {
    if (!soundEnabled) return;
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(840, now + 0.1);
    osc.frequency.exponentialRampToValueAtTime(420, now + 0.32);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.18, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.34);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.35);
  }

  function playBonkSound() {
    if (!soundEnabled) return;
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(190, now);
    osc.frequency.exponentialRampToValueAtTime(75, now + 0.18);

    gain.gain.setValueAtTime(0.16, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.21);
  }

  function playCelebrateSound() {
    if (!soundEnabled) return;
    const ctx = getAudioContext();
    if (!ctx) return;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, idx) => {
      const now = ctx.currentTime + idx * 0.09;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.3);
    });
  }

  const soundToggleBtn = document.getElementById("soundToggleBtn");
  soundToggleBtn.addEventListener("click", () => {
    soundEnabled = !soundEnabled;
    soundToggleBtn.textContent = soundEnabled ? "🔊 Âm thanh: BẬT" : "🔇 Âm thanh: TẮT";
    if (!soundEnabled) {
      document.querySelectorAll(".chroma-hidden-video").forEach((v) => {
        v.muted = true;
      });
      document.querySelectorAll(".chroma-sound-btn").forEach((b) => {
        b.classList.remove("is-unmuted");
        if (b.dataset.mutedLabel) b.textContent = b.dataset.mutedLabel;
      });
    } else {
      playMeowSound();
    }
  });

  // ==========================================================================
  // 2. CONFETTI / MÈO BAY HIỆU ỨNG
  // ==========================================================================
  function spawnConfetti(count = 28, emojis = ["🐾", "💖", "✨", "😻", "🎉", "🐟"]) {
    const layer = document.getElementById("confettiLayer");
    for (let i = 0; i < count; i++) {
      const el = document.createElement("span");
      el.className = "confetti-piece";
      el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      el.style.left = `${Math.random() * 96 + 2}vw`;
      el.style.animationDuration = `${2 + Math.random() * 1.6}s`;
      el.style.animationDelay = `${Math.random() * 0.4}s`;
      layer.appendChild(el);
      setTimeout(() => el.remove(), 4000);
    }
  }

  // ==========================================================================
  // 2B. VIDEO PHÔNG XANH CHROMA-KEY ĐẦU & CUỐI TRANG (KÈM NHẠC)
  // ==========================================================================
  let unmuteBottomVideoFn = null;

  function setupChromaVideo(opts) {
    const video = document.getElementById(opts.videoId);
    const canvas = document.getElementById(opts.canvasId);
    const stage = document.getElementById(opts.stageId);
    const btn = document.getElementById(opts.btnId);
    if (!video || !canvas || !stage || !btn) return null;

    if (opts.src) video.src = opts.src;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    let taintedFallback = false;
    let isVisible = true;

    if ("IntersectionObserver" in window) {
      const visObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            isVisible = e.isIntersecting;
          });
        },
        { threshold: 0.05 }
      );
      visObs.observe(stage);
    }

    function drawCurrentFrame() {
      if (video.readyState < 2) return;
      const vw = video.videoWidth || 320;
      const vh = video.videoHeight || 568;
      const sx = Math.floor(vw * opts.crop.x);
      const sy = Math.floor(vh * opts.crop.y);
      const sw = Math.floor(vw * opts.crop.w);
      const sh = Math.floor(vh * opts.crop.h);

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(video, sx, sy, sw, sh, 0, 0, canvas.width, canvas.height);

      if (!taintedFallback) {
        try {
          const frame = ctx.getImageData(0, 0, canvas.width, canvas.height);
          const data = frame.data;
          for (let i = 0; i < data.length; i += 4) {
            const r = data[i];
            const g = data[i + 1];
            const b = data[i + 2];
            const maxRB = r > b ? r : b;
            if (g > 95 && g - maxRB > 36) {
              const diff = g - maxRB;
              if (diff > 74) {
                data[i + 3] = 0;
              } else {
                data[i + 3] = Math.round(255 * (1 - (diff - 36) / 38));
                data[i + 1] = maxRB;
              }
            }
          }
          ctx.putImageData(frame, 0, 0);
        } catch (err) {
          taintedFallback = true;
        }
      }
    }

    function renderLoop() {
      if (isVisible && !video.paused && !video.ended && video.readyState >= 2) {
        if (video.currentTime >= opts.loopEnd) {
          video.currentTime = 0;
        }
        drawCurrentFrame();
      }
      requestAnimationFrame(renderLoop);
    }

    video.addEventListener("loadeddata", () => {
      drawCurrentFrame();
      if (video.paused) video.play().catch(() => {});
    });

    video.addEventListener("canplay", () => {
      if (video.paused) video.play().catch(() => {});
    });

    video.addEventListener("timeupdate", () => {
      if (video.currentTime >= opts.loopEnd) {
        video.currentTime = 0;
        if (video.paused) video.play().catch(() => {});
      }
    });

    function setUnmuted(on) {
      if (on && !soundEnabled) {
        soundEnabled = true;
        soundToggleBtn.textContent = "🔊 Âm thanh: BẬT";
      }
      if (on) {
        document.querySelectorAll(".chroma-hidden-video").forEach((v) => {
          if (v !== video) v.muted = true;
        });
        document.querySelectorAll(".chroma-sound-btn").forEach((b) => {
          if (b !== btn) {
            b.classList.remove("is-unmuted");
            if (b.dataset.mutedLabel) b.textContent = b.dataset.mutedLabel;
          }
        });
        video.muted = false;
        video.volume = 0.85;
        video.play().catch(() => {});
        btn.classList.add("is-unmuted");
        btn.textContent = opts.unmutedLabel;
      } else {
        video.muted = true;
        btn.classList.remove("is-unmuted");
        btn.textContent = opts.mutedLabel;
      }
    }

    btn.dataset.mutedLabel = opts.mutedLabel;

    stage.addEventListener("click", (e) => {
      e.stopPropagation();
      setUnmuted(video.muted);
    });

    video.play().catch(() => {});
    requestAnimationFrame(renderLoop);

    return { setUnmuted, video };
  }

  function initChromaVideos() {
    const footerVid = setupChromaVideo({
      videoId: "footerChromaVideo",
      canvasId: "footerChromaCanvas",
      stageId: "footerVideoStage",
      btnId: "footerVideoSoundBtn",
      src: cfg.meta.bottomVideo || "assets/video/v2.mp4",
      loopEnd: 7.1,
      crop: { x: 0.02, y: 0.14, w: 0.96, h: 0.65 },
      mutedLabel: "🔊 Bật Nhạc Quẩy Mừng 2 Năm!",
      unmutedLabel: "🎵 Đang phát nhạc Cồ & Ting (Bấm tắt)"
    });

    if (footerVid) {
      unmuteBottomVideoFn = () => {
        if (soundEnabled) {
          footerVid.video.currentTime = 0;
          footerVid.setUnmuted(true);
        }
      };
    }
  }

  // ==========================================================================
  // 3. RENDER TẦNG 1: BÌA HỒ SƠ & KPI
  // ==========================================================================
  function calcDaysFrom(dateStr, fallback) {
    if (!dateStr) return fallback;
    const start = new Date(dateStr);
    const now = new Date();
    const diff = Math.floor((now - start) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : fallback;
  }

  function renderHero() {
    document.getElementById("reportCodeTab").textContent = cfg.meta.reportCode;
    document.getElementById("secretStamp").textContent = cfg.meta.stampText;
    document.getElementById("heroTitle").textContent = cfg.meta.title;
    document.getElementById("heroSubtitle").textContent = cfg.meta.subtitle;
    document.getElementById("heroQuote").textContent = cfg.meta.introQuote;

    const loveDays = cfg.meta.fixedLoveDays ?? calcDaysFrom(cfg.meta.loveStartDate, 730);
    const catDays = cfg.meta.fixedCatDays ?? calcDaysFrom(cfg.meta.catAdoptionDate, 180);
    document.getElementById("loveDaysCount").textContent = loveDays;
    document.getElementById("catDaysCount").textContent = catDays;

    const bosses = cfg.staffProfiles.filter((s) => s.isBoss).slice(0, 2);
    const bossStage = document.getElementById("bossDuoStage");
    bossStage.innerHTML = bosses
      .map(
        (b) => `
        <div class="sticker-portrait">
          <div class="sticker-frame">
            <img src="${b.heroPhoto || b.photo}" alt="${b.name}" />
          </div>
          <span class="sticker-caption">${b.roleBadge}</span>
        </div>`
      )
      .join("");

    const kpiList = document.getElementById("kpiList");
    kpiList.innerHTML = cfg.kpiSummary
      .map(
        (k) => `
        <div class="kpi-item">
          <div class="kpi-top">
            <span>${k.label}</span>
            <span class="kpi-score">${k.score}</span>
          </div>
          <div class="kpi-bar">
            <div class="kpi-fill" data-percent="${k.percent}"></div>
          </div>
          <div class="kpi-note">${k.note}</div>
        </div>`
      )
      .join("");

    // Animate KPI bars after paint
    requestAnimationFrame(() => {
      document.querySelectorAll(".kpi-fill").forEach((bar) => {
        bar.style.width = `${bar.dataset.percent}%`;
      });
    });
  }

  // ==========================================================================
  // 4. RENDER TẦNG 2: BENTO MUGSHOT NHÂN SỰ
  // ==========================================================================
  function renderStaff() {
    const grid = document.getElementById("staffGrid");
    grid.innerHTML = cfg.staffProfiles
      .map(
        (s) => `
        <article class="mugshot-card ${s.isBoss ? "mugshot-card--boss" : ""}">
          <div class="mugshot-top">
            <span class="role-pill ${s.isBoss ? "" : "role-pill--sen"}">${s.roleBadge}</span>
            <span class="height-tag">📏 ${s.heightCm}</span>
          </div>
          <div class="mugshot-photo-box">
            <img src="${s.photo}" alt="${s.name}" ${s.photoPosition ? `style="object-position: ${s.photoPosition};"` : ""} />
          </div>
          <div class="crime-banner">${s.crime}</div>
          <h3 class="staff-name">${s.name}</h3>
          <div class="staff-nick">${s.nickname}</div>
          ${s.stats
            .map(
              (st) => `
            <div class="stat-row">
              <div class="stat-row-head">
                <span>${st.label}</span>
                <span>${st.value}/100</span>
              </div>
              <div class="stat-mini-bar">
                <div class="stat-mini-fill" style="width:${st.value}%"></div>
              </div>
            </div>`
            )
            .join("")}
          <p class="staff-verdict">“${s.verdict}”</p>
        </article>`
      )
      .join("");
  }

  // ==========================================================================
  // 5. RENDER TẦNG 3: TIMELINE + PATCH NOTES + BEFORE/AFTER SLIDER
  // ==========================================================================
  function renderTimelineAndPatch() {
    const track = document.getElementById("timelineTrack");
    track.innerHTML = cfg.timeline
      .map(
        (item) => `
        <div class="timeline-item">
          <div class="timeline-polaroid-wrap">
            <div class="polaroid-frame ${item.portrait ? "polaroid-frame--portrait" : ""}" style="transform: rotate(${item.rotation});">
              <div class="masking-tape"></div>
              <img src="${item.photo}" alt="${item.polaroidCaption}" />
              <div class="polaroid-caption">${item.polaroidCaption}</div>
            </div>
          </div>
          <div class="timeline-node" title="${item.catMoodLabel}">
            ${
              item.catMoodImage
                ? `<img src="${item.catMoodImage}" alt="${item.catMoodLabel}" />`
                : item.catMoodEmoji
            }
          </div>
          <div class="timeline-comment-wrap">
            <div class="cat-bubble">
              <div class="cat-bubble-date">${item.date}</div>
              <span class="cat-bubble-mood">${item.catMoodEmoji} ${item.catMoodLabel}</span>
              <p>${item.catComment}</p>
            </div>
          </div>
        </div>`
      )
      .join("");
  }

  function initBeforeAfterSlider() {
    document.getElementById("baCaption").textContent = cfg.beforeAfter.caption;
    document.getElementById("baLabelBefore").textContent = cfg.beforeAfter.beforeLabel;
    document.getElementById("baLabelAfter").textContent = cfg.beforeAfter.afterLabel;
    const imgBefore = document.getElementById("baImgBefore");
    const imgAfter = document.getElementById("baImgAfter");
    imgBefore.src = cfg.beforeAfter.beforeImage;
    imgAfter.src = cfg.beforeAfter.afterImage;

    const container = document.getElementById("baContainer");
    const beforeWrap = document.getElementById("baBeforeWrap");
    const handle = document.getElementById("baHandle");

    // Keep before image matching full container width so it doesn't squish when clipped
    function syncBeforeWidth() {
      imgBefore.style.width = `${container.clientWidth}px`;
    }
    window.addEventListener("resize", syncBeforeWidth);
    syncBeforeWidth();

    let pct = 50;
    let dragging = false;

    function setSlider(nextPct) {
      pct = Math.max(4, Math.min(96, nextPct));
      beforeWrap.style.width = `${pct}%`;
      handle.style.left = `${pct}%`;
      handle.setAttribute("aria-valuenow", String(Math.round(pct)));
    }

    function updateFromClientX(clientX) {
      const rect = container.getBoundingClientRect();
      const raw = ((clientX - rect.left) / rect.width) * 100;
      setSlider(raw);
    }

    container.addEventListener("pointerdown", (e) => {
      dragging = true;
      container.setPointerCapture(e.pointerId);
      updateFromClientX(e.clientX);
    });

    container.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      updateFromClientX(e.clientX);
    });

    container.addEventListener("pointerup", () => {
      dragging = false;
    });

    handle.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") setSlider(pct - 5);
      if (e.key === "ArrowRight") setSlider(pct + 5);
    });
  }

  // ==========================================================================
  // 6. RENDER TẦNG 4: BẢNG SO SÁNH & MÁY ĐO ĐỘ YÊU
  // ==========================================================================
  function renderComparison() {
    const tbody = document.getElementById("compareTableBody");
    tbody.innerHTML = cfg.comparisonTable
      .map(
        (row) => `
        <tr>
          <td class="compare-criteria">${row.criteria}</td>
          <td>${row.before}</td>
          <td><strong>${row.after}</strong></td>
        </tr>`
      )
      .join("");
  }

  function initLoveMeter() {
    const slider = document.getElementById("loveSlider");
    const stage = document.getElementById("loveMeterStage");
    const emojiEl = document.getElementById("loveEmoji");
    const badgeEl = document.getElementById("loveBadge");
    const pctEl = document.getElementById("lovePercent");
    const quoteEl = document.getElementById("loveQuote");
    let celebrated100 = false;

    function updateMeter(val) {
      const v = Number(val);
      pctEl.textContent = v;
      const tier =
        cfg.loveMeterLevels.find((l) => v >= l.min && v <= l.max) ||
        cfg.loveMeterLevels[cfg.loveMeterLevels.length - 1];
      if (tier.image) {
        emojiEl.innerHTML = `<img class="love-meter-photo" src="${tier.image}" alt="${tier.badge}" />`;
      } else {
        emojiEl.textContent = tier.emoji;
      }
      badgeEl.textContent = tier.badge;
      quoteEl.textContent = tier.quote;
      stage.style.backgroundColor = tier.bg;
      emojiEl.style.transform = `scale(${0.95 + (v / 100) * 0.25})`;

      if (v === 100 && !celebrated100) {
        celebrated100 = true;
        playCelebrateSound();
        spawnConfetti(22, ["😎", "💖", "🐾", "🎉"]);
      } else if (v < 95) {
        celebrated100 = false;
      }
    }

    slider.addEventListener("input", (e) => updateMeter(e.target.value));
    updateMeter(slider.value);
  }

  // ==========================================================================
  // 6B. BẰNG CHỨNG VIDEO CALL & LIGHTBOX
  // ==========================================================================
  function renderVideoCallGallery() {
    const data = cfg.videoCallGallery;
    if (!data) return;

    document.getElementById("callGalleryTitle").textContent = data.title;
    document.getElementById("callGallerySubtitle").textContent = data.subtitle;

    const grid = document.getElementById("callGalleryGrid");
    const lightbox = document.getElementById("callLightbox");
    const lbImg = document.getElementById("lightboxImg");
    const lbMeta = document.getElementById("lightboxMeta");
    const lbCaption = document.getElementById("lightboxCaption");
    const lbRoast = document.getElementById("lightboxRoast");
    const lbClose = document.getElementById("lightboxClose");

    grid.innerHTML = data.items
      .map((item, idx) => {
        if (data.hideMeta) {
          return `
          <article class="call-card" data-call-idx="${idx}" tabindex="0" role="button" aria-label="Phóng to ảnh video call ${idx + 1}">
            <div class="call-photo-frame">
              <img src="${item.photo}" alt="Khoảnh khắc video call ${idx + 1}" />
            </div>
          </article>`;
        }
        return `
        <article class="call-card" data-call-idx="${idx}" tabindex="0" role="button" aria-label="Phóng to ảnh call: ${item.caption}">
          <div class="call-topbar">
            <span class="call-rec"><span class="call-rec-dot"></span>REC ${item.duration}</span>
            <span class="call-tag">${item.tag}</span>
          </div>
          <div class="call-photo-frame">
            <img src="${item.photo}" alt="${item.caption}" />
          </div>
          <div class="call-caption">${item.caption}</div>
          <div class="call-roast">${item.catRoast}</div>
        </article>`;
      })
      .join("");

    function openLightbox(idx) {
      const item = data.items[idx];
      if (!item) return;
      playMeowSound();
      lbImg.src = item.photo;
      lbImg.alt = item.caption || `Khoảnh khắc video call ${idx + 1}`;
      if (data.hideMeta) {
        lbMeta.classList.add("hidden");
        lbCaption.classList.add("hidden");
        lbRoast.classList.add("hidden");
      } else {
        lbMeta.classList.remove("hidden");
        lbCaption.classList.remove("hidden");
        lbRoast.classList.remove("hidden");
        lbMeta.textContent = `📹 ${item.tag} • THỜI LƯỢNG ${item.duration}`;
        lbCaption.textContent = item.caption;
        lbRoast.textContent = item.catRoast;
      }
      lightbox.classList.remove("hidden");
    }

    function closeLightbox() {
      lightbox.classList.add("hidden");
    }

    grid.querySelectorAll(".call-card").forEach((card) => {
      const idx = Number(card.dataset.callIdx);
      card.addEventListener("click", () => openLightbox(idx));
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openLightbox(idx);
        }
      });
    });

    lbClose.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !lightbox.classList.contains("hidden")) {
        closeLightbox();
      }
    });
  }

  // ==========================================================================
  // 6C. KỶ NIỆM PHOTOBOOTH ĐÔI (BẤM PHÓNG TO)
  // ==========================================================================
  function renderCouplePhoto() {
    const data = cfg.couplePhotoHighlight;
    if (!data) return;

    document.getElementById("couplePhotoTag").textContent = data.tag;
    document.getElementById("couplePhotoTitle").textContent = data.title;
    document.getElementById("couplePhotoSubtitle").textContent = data.subtitle;
    document.getElementById("couplePhotoStamp").textContent = data.stamp;
    const img = document.getElementById("couplePhotoImg");
    img.src = data.photo;
    document.getElementById("couplePhotoCaption").textContent = data.caption;
    document.getElementById("couplePhotoRoast").textContent = data.catRoast;

    const card = document.getElementById("couplePhotoCard");
    const lightbox = document.getElementById("callLightbox");
    const lbImg = document.getElementById("lightboxImg");
    const lbMeta = document.getElementById("lightboxMeta");
    const lbCaption = document.getElementById("lightboxCaption");
    const lbRoast = document.getElementById("lightboxRoast");

    function openCoupleLightbox() {
      playMeowSound();
      lbImg.src = data.photo;
      lbImg.alt = data.caption;
      lbMeta.classList.remove("hidden");
      lbCaption.classList.remove("hidden");
      lbRoast.classList.remove("hidden");
      lbMeta.textContent = `📸 ${data.stamp}`;
      lbCaption.textContent = data.caption;
      lbRoast.textContent = data.catRoast;
      lightbox.classList.remove("hidden");
    }

    card.addEventListener("click", openCoupleLightbox);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openCoupleLightbox();
      }
    });
  }

  // ==========================================================================
  // 7. TAROT ĐẶC QUYỀN & VÒNG QUAY "TỐI NAY ĂN GÌ?" (RIGGED)
  // ==========================================================================
  function renderTarotCards() {
    const grid = document.getElementById("tarotGrid");
    grid.innerHTML = cfg.tarotCards
      .map(
        (card, i) => `
        <div class="tarot-slot" data-index="${i}" tabindex="0" role="button" aria-label="Lật thẻ bài số ${i + 1}">
          <div class="tarot-inner">
            <div class="tarot-face tarot-back">
              <div class="tarot-back-inner">
                <div style="font-size:2.4rem;">🔮</div>
                <strong style="font-size:0.9rem;">CHỈ THỊ #0${i + 1}</strong>
                <div style="font-size:0.75rem; color:#52525B; margin-top:4px;">Bấm để lật thẻ</div>
              </div>
            </div>
            <div class="tarot-face tarot-front">
              ${
                card.catImage
                  ? `<div class="tarot-cat-head"><img class="tarot-cat-photo" src="${card.catImage}" alt="${card.title}" /><span>${card.icon}</span></div>`
                  : `<div style="font-size:2.2rem;">${card.catFace} ${card.icon}</div>`
              }
              <div>
                <h4>${card.title}</h4>
                <p>${card.desc}</p>
              </div>
              <span style="font-size:0.72rem; font-weight:800; background:#FFD166; padding:3px 8px; border-radius:6px; border:1.5px solid #1E1E24;">
                CÓ HIỆU LỰC NGAY
              </span>
            </div>
          </div>
        </div>`
      )
      .join("");

    grid.querySelectorAll(".tarot-slot").forEach((slot) => {
      const flip = () => {
        if (!slot.classList.contains("is-flipped")) {
          slot.classList.add("is-flipped");
          playMeowSound();
          spawnConfetti(10, ["✨", "🐾", "🎫"]);
        } else {
          slot.classList.remove("is-flipped");
        }
      };
      slot.addEventListener("click", flip);
      slot.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          flip();
        }
      });
    });
  }

  function initFoodWheel() {
    const canvas = document.getElementById("foodWheelCanvas");
    const ctx = canvas.getContext("2d");
    const spinBtn = document.getElementById("spinWheelBtn");
    const resultEl = document.getElementById("wheelResult");
    const slices = cfg.foodWheel.slices;
    const count = slices.length;
    const sliceAngle = (2 * Math.PI) / count;
    const sliceDeg = 360 / count;

    function drawWheel() {
      const cx = canvas.width / 2;
      const cy = canvas.height / 2;
      const r = cx - 4;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      slices.forEach((sl, i) => {
        const start = i * sliceAngle;
        const end = start + sliceAngle;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.arc(cx, cy, r, start, end);
        ctx.closePath();
        ctx.fillStyle = sl.color;
        ctx.fill();
        ctx.lineWidth = 3;
        ctx.strokeStyle = "#1E1E24";
        ctx.stroke();

        // Text inside slice
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(start + sliceAngle / 2);
        ctx.textAlign = "right";
        ctx.fillStyle = "#1E1E24";
        ctx.font = "800 11.5px 'Be Vietnam Pro', sans-serif";
        ctx.fillText(sl.label, r - 12, 4);
        ctx.restore();
      });

      // Center pin
      ctx.beginPath();
      ctx.arc(cx, cy, 22, 0, 2 * Math.PI);
      ctx.fillStyle = "#1E1E24";
      ctx.fill();
      ctx.font = "18px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("🐾", cx, cy + 1);
    }

    drawWheel();

    let currentRotation = 0;
    let spinning = false;

    spinBtn.addEventListener("click", () => {
      if (spinning) return;
      spinning = true;
      spinBtn.disabled = true;
      resultEl.textContent = "Hoàng Thượng đang tính toán nhân phẩm...";
      playMeowSound();

      // Rigged: Always pick one of the winner slices!
      const winnerIndices = slices
        .map((s, idx) => (s.isWinner ? idx : -1))
        .filter((idx) => idx !== -1);
      const chosenIdx = winnerIndices[Math.floor(Math.random() * winnerIndices.length)];

      // Center of chosen slice in canvas coordinates (0 deg = 3 o'clock, pointer = 270 deg)
      const centerDeg = (chosenIdx + 0.5) * sliceDeg;
      const jitter = (Math.random() - 0.5) * (sliceDeg * 0.45);
      const targetMod = (270 - centerDeg + jitter + 360) % 360;
      const currentMod = currentRotation % 360;
      const deltaMod = (targetMod - currentMod + 360) % 360;
      const extraSpins = 5 * 360;

      currentRotation += extraSpins + deltaMod;
      canvas.style.transform = `rotate(${currentRotation}deg)`;

      setTimeout(() => {
        spinning = false;
        spinBtn.disabled = false;
        playCelebrateSound();
        spawnConfetti(14, ["🍜", "🧋", "💖", "✨"]);
        resultEl.innerHTML = `🎉 Kết quả: <span style="color:#D90429">${slices[chosenIdx].label}</span> — Anh đặt ship tận cửa liền đây!`;
      }, 4300);
    });
  }

  // ==========================================================================
  // 7B. HAI MEME ĐỘNG TRONG STUDIO CÀ KHỊA (U-I-I-A-I & LỘN CÙ MÈO QUÀ TÁAAAA)
  // ==========================================================================
  function playUiiaMemeAudio(onLyricStep) {
    // Pattern: U - I - I - A - I  |  U - I - I - I - A (repeated twice)
    const sequence = [
      { v: "U", pitch: 260, dur: 0.14, gap: 0.15 },
      { v: "I", pitch: 330, dur: 0.12, gap: 0.14 },
      { v: "I", pitch: 350, dur: 0.12, gap: 0.14 },
      { v: "A", pitch: 390, dur: 0.15, gap: 0.18 },
      { v: "I", pitch: 340, dur: 0.14, gap: 0.24 },
      { v: "U", pitch: 260, dur: 0.14, gap: 0.15 },
      { v: "I", pitch: 330, dur: 0.11, gap: 0.13 },
      { v: "I", pitch: 355, dur: 0.11, gap: 0.13 },
      { v: "I", pitch: 380, dur: 0.11, gap: 0.13 },
      { v: "A!", pitch: 440, dur: 0.22, gap: 0.28 }
    ];

    const formants = {
      U: [320, 860],
      I: [290, 2250],
      A: [760, 1180],
      "A!": [780, 1220]
    };

    const fullSeq = [...sequence, ...sequence];
    let offset = 0;
    const timers = [];
    const ctx = soundEnabled ? getAudioContext() : null;

    fullSeq.forEach((step) => {
      const startOffset = offset;
      timers.push(
        setTimeout(() => {
          if (onLyricStep) onLyricStep(step.v);
        }, startOffset * 1000)
      );

      if (ctx) {
        const now = ctx.currentTime + startOffset;
        const osc = ctx.createOscillator();
        const f1 = ctx.createBiquadFilter();
        const f2 = ctx.createBiquadFilter();
        const gain = ctx.createGain();

        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(step.pitch, now);

        const [hz1, hz2] = formants[step.v] || [500, 1500];
        f1.type = "bandpass";
        f1.frequency.setValueAtTime(hz1, now);
        f1.Q.setValueAtTime(5.5, now);

        f2.type = "bandpass";
        f2.frequency.setValueAtTime(hz2, now);
        f2.Q.setValueAtTime(6.5, now);

        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.22, now + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + step.dur);

        // Kick thump on strong beats
        if (step.v === "U" || step.v === "A" || step.v === "A!") {
          const kick = ctx.createOscillator();
          const kGain = ctx.createGain();
          kick.type = "sine";
          kick.frequency.setValueAtTime(135, now);
          kick.frequency.exponentialRampToValueAtTime(42, now + 0.11);
          kGain.gain.setValueAtTime(0.26, now);
          kGain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
          kick.connect(kGain);
          kGain.connect(ctx.destination);
          kick.start(now);
          kick.stop(now + 0.13);
        }

        osc.connect(f1);
        osc.connect(f2);
        f1.connect(gain);
        f2.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + step.dur + 0.02);
      }

      offset += step.gap;
    });

    return { totalMs: offset * 1000, timers };
  }

  function playQuaTaaaSound() {
    if (!soundEnabled) return;
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    // 1. "QUÀ" (short dramatic rising scoop)
    const osc1 = ctx.createOscillator();
    const f1 = ctx.createBiquadFilter();
    const g1 = ctx.createGain();
    osc1.type = "sawtooth";
    osc1.frequency.setValueAtTime(240, now);
    osc1.frequency.exponentialRampToValueAtTime(360, now + 0.18);
    f1.type = "bandpass";
    f1.frequency.setValueAtTime(420, now);
    f1.frequency.linearRampToValueAtTime(780, now + 0.18);
    f1.Q.setValueAtTime(4, now);
    g1.gain.setValueAtTime(0.001, now);
    g1.gain.linearRampToValueAtTime(0.24, now + 0.03);
    g1.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
    osc1.connect(f1);
    f1.connect(g1);
    g1.connect(ctx.destination);
    osc1.start(now);
    osc1.stop(now + 0.23);

    // 2. "TÁAAAA!" (long comic high scream + vibrato + tumbling boing)
    const t2 = now + 0.2;
    const osc2 = ctx.createOscillator();
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    const f2 = ctx.createBiquadFilter();
    const g2 = ctx.createGain();

    osc2.type = "sawtooth";
    osc2.frequency.setValueAtTime(460, t2);
    osc2.frequency.exponentialRampToValueAtTime(780, t2 + 0.25);
    osc2.frequency.exponentialRampToValueAtTime(620, t2 + 1.25);

    lfo.frequency.setValueAtTime(14, t2);
    lfoGain.gain.setValueAtTime(28, t2);
    lfo.connect(lfoGain);
    lfoGain.connect(osc2.frequency);

    f2.type = "bandpass";
    f2.frequency.setValueAtTime(880, t2);
    f2.Q.setValueAtTime(3.2, t2);

    g2.gain.setValueAtTime(0.001, t2);
    g2.gain.linearRampToValueAtTime(0.28, t2 + 0.05);
    g2.gain.setValueAtTime(0.24, t2 + 0.8);
    g2.gain.exponentialRampToValueAtTime(0.001, t2 + 1.3);

    osc2.connect(f2);
    f2.connect(g2);
    g2.connect(ctx.destination);
    osc2.start(t2);
    lfo.start(t2);
    osc2.stop(t2 + 1.32);
    lfo.stop(t2 + 1.32);
  }

  function initAnimatedMemes() {
    const memes = cfg.animatedMemes;
    if (!memes) return;

    // 1. U I I A I (Boss Cồ)
    const uiiaCard = document.getElementById("memeUiiaCard");
    const uiiaStage = document.getElementById("uiiaStage");
    const uiiaLyric = document.getElementById("uiiaLyric");
    const uiiaImg = document.getElementById("uiiaImg");
    document.getElementById("uiiaTitle").textContent = memes.uiia.title;
    document.getElementById("uiiaHint").textContent = memes.uiia.hint;
    uiiaImg.src = memes.uiia.image;

    let uiiaEndTimer = null;
    let uiiaStepTimers = [];
    let uiiaAudioEl = memes.uiia.audioFile ? new Audio(memes.uiia.audioFile) : null;

    uiiaCard.addEventListener("click", () => {
      clearTimeout(uiiaEndTimer);
      uiiaStepTimers.forEach(clearTimeout);
      uiiaStepTimers = [];

      uiiaStage.classList.remove("is-uiia-playing");
      void uiiaStage.offsetWidth;
      uiiaStage.classList.add("is-uiia-playing");

      let durationMs = 3400;
      if (uiiaAudioEl && soundEnabled) {
        uiiaAudioEl.pause();
        uiiaAudioEl.currentTime = 0;
        const onEnded = () => {
          uiiaStage.classList.remove("is-uiia-playing");
          uiiaLyric.textContent = "U I I A I 🔊";
          clearTimeout(uiiaEndTimer);
        };
        uiiaAudioEl.onended = onEnded;
        uiiaAudioEl.play().catch(() => {});
        // Sync lyric pulse while real MP3 plays
        const loopWords = ["U", "U I", "U I I", "U I I A", "U I I A I!"];
        for (let k = 0; k < 28; k++) {
          uiiaStepTimers.push(
            setTimeout(() => {
              if (uiiaStage.classList.contains("is-uiia-playing")) {
                uiiaLyric.textContent = `${loopWords[k % loopWords.length]} 🔊`;
              }
            }, k * 240)
          );
        }
        durationMs = 15000;
      } else {
        let built = "";
        const res = playUiiaMemeAudio((ch) => {
          built = ch === "U" ? "U" : `${built} ${ch}`;
          uiiaLyric.textContent = `${built} 🔊`;
        });
        durationMs = res.totalMs + 200;
        uiiaStepTimers = res.timers;
      }

      uiiaEndTimer = setTimeout(() => {
        uiiaStage.classList.remove("is-uiia-playing");
        uiiaLyric.textContent = "U I I A I 🔊";
      }, durationMs);
    });

    // 2. Lộn Cù Mèo (Boss Ting - QUÀ TÁAAAA!)
    const tingCard = document.getElementById("memeLonCuMeoCard");
    const tingStage = document.getElementById("tingStage");
    const tingLyric = document.getElementById("tingLyric");
    const tingImg = document.getElementById("tingImg");
    document.getElementById("tingTitle").textContent = memes.lonCuMeo.title;
    document.getElementById("tingHint").textContent = memes.lonCuMeo.hint;
    tingImg.src = memes.lonCuMeo.image;

    let tingEndTimer = null;
    let tingAudioEl = memes.lonCuMeo.audioFile ? new Audio(memes.lonCuMeo.audioFile) : null;

    tingCard.addEventListener("click", () => {
      clearTimeout(tingEndTimer);
      tingStage.classList.remove("is-ting-playing");
      void tingStage.offsetWidth;
      tingStage.classList.add("is-ting-playing");
      tingLyric.textContent = "QUÀ TÁAAAA!! 💥";
      spawnConfetti(10, ["💥", "🌀", "🐾", "😹"]);

      if (tingAudioEl && soundEnabled) {
        tingAudioEl.currentTime = 0;
        tingAudioEl.play().catch(() => {});
      } else {
        playQuaTaaaSound();
      }

      tingEndTimer = setTimeout(() => {
        tingStage.classList.remove("is-ting-playing");
      }, 1550);
    });

    // 3. Boss Cồ Đi Nặng (Đánh Rắm)
    function playFartSound() {
      if (!soundEnabled) return;
      const ctx = getAudioContext();
      if (!ctx) return;

      const now = ctx.currentTime;
      const dur = 0.65 + Math.random() * 0.25;
      const baseFreq = 58 + Math.random() * 18;

      // Buzzy fluttering low sawtooth
      const osc = ctx.createOscillator();
      const flutter = ctx.createOscillator();
      const flutterGain = ctx.createGain();
      const lp = ctx.createBiquadFilter();
      const amp = ctx.createGain();

      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(baseFreq * 1.25, now);
      osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.65, now + dur);

      flutter.type = "triangle";
      flutter.frequency.setValueAtTime(24 + Math.random() * 8, now);
      flutter.frequency.linearRampToValueAtTime(12, now + dur);
      flutterGain.gain.setValueAtTime(22, now);
      flutter.connect(flutterGain);
      flutterGain.connect(osc.frequency);

      lp.type = "lowpass";
      lp.frequency.setValueAtTime(480, now);
      lp.frequency.exponentialRampToValueAtTime(160, now + dur);
      lp.Q.setValueAtTime(4.5, now);

      amp.gain.setValueAtTime(0.001, now);
      amp.gain.linearRampToValueAtTime(0.38, now + 0.04);
      amp.gain.setValueAtTime(0.32, now + dur * 0.65);
      amp.gain.exponentialRampToValueAtTime(0.001, now + dur);

      osc.connect(lp);
      lp.connect(amp);
      amp.connect(ctx.destination);
      osc.start(now);
      flutter.start(now);
      osc.stop(now + dur + 0.03);
      flutter.stop(now + dur + 0.03);

      // Bubbly air puff noise layer
      const bufSize = Math.floor(ctx.sampleRate * dur);
      const noiseBuf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
      const data = noiseBuf.getChannelData(0);
      for (let i = 0; i < bufSize; i++) {
        data[i] = (Math.random() * 2 - 1) * 0.6;
      }
      const noise = ctx.createBufferSource();
      noise.buffer = noiseBuf;
      const nFilter = ctx.createBiquadFilter();
      nFilter.type = "bandpass";
      nFilter.frequency.setValueAtTime(240, now);
      nFilter.Q.setValueAtTime(2.0, now);
      const nGain = ctx.createGain();
      nGain.gain.setValueAtTime(0.18, now);
      nGain.gain.exponentialRampToValueAtTime(0.001, now + dur);
      noise.connect(nFilter);
      nFilter.connect(nGain);
      nGain.connect(ctx.destination);
      noise.start(now);
      noise.stop(now + dur);
    }

    const fartCard = document.getElementById("memeFartCard");
    const fartStage = document.getElementById("fartStage");
    const fartLyric = document.getElementById("fartLyric");
    const fartImg = document.getElementById("fartImg");
    if (fartCard && memes.fart) {
      document.getElementById("fartTitle").textContent = memes.fart.title;
      document.getElementById("fartHint").textContent = memes.fart.hint;
      fartImg.src = memes.fart.image;

      let fartEndTimer = null;
      const fartTexts = ["PỤT PỤT PỤT!! 💨", "BỤP PÈÈÈT!! 🤢", "XÌ HƠI ĐỘC!! 💩", "THỐI QUÁ SEN ƠI!! 😷"];

      fartCard.addEventListener("click", () => {
        clearTimeout(fartEndTimer);
        fartStage.classList.remove("is-fart-playing");
        void fartStage.offsetWidth;
        fartStage.classList.add("is-fart-playing");
        fartLyric.textContent = fartTexts[Math.floor(Math.random() * fartTexts.length)];
        playFartSound();
        spawnConfetti(10, ["💨", "🤢", "💩", "😷"]);

        fartEndTimer = setTimeout(() => {
          fartStage.classList.remove("is-fart-playing");
          fartLyric.textContent = "CHUẨN BỊ RẶN... 💩";
        }, 900);
      });
    }
  }

  // ==========================================================================
  // 9. TẦNG 5: NÚT CHẠY TRỐN + WHACK-A-MEME + MẬT KHẨU + BỨC THƯ
  // ==========================================================================
  function initFinale() {
    document.getElementById("approvedStamp").textContent = cfg.finale.stampApproved;
    document.getElementById("contractQuestion").textContent = cfg.finale.contractQuestion;

    const arena = document.getElementById("dodgeArena");
    const btnAgree = document.getElementById("btnAgree");
    const btnRefuse = document.getElementById("btnRefuse");
    const tauntText = document.getElementById("refuseTauntText");
    const securityGate = document.getElementById("securityGate");
    const letterCard = document.getElementById("loveLetterCard");

    btnAgree.textContent = cfg.finale.agreeText;
    btnRefuse.textContent = cfg.finale.refuseText;

    let dodgeCount = 0;

    function dodgeButton() {
      dodgeCount++;
      playBonkSound();
      const arenaRect = arena.getBoundingClientRect();
      const btnRect = btnRefuse.getBoundingClientRect();

      btnRefuse.style.position = "absolute";
      const maxX = Math.max(10, arenaRect.width - btnRect.width - 14);
      const maxY = Math.max(10, arenaRect.height - btnRect.height - 14);
      const agreeRect = btnAgree.getBoundingClientRect();
      const agreeRel = {
        left: agreeRect.left - arenaRect.left - 8,
        right: agreeRect.right - arenaRect.left + 8,
        top: agreeRect.top - arenaRect.top - 8,
        bottom: agreeRect.bottom - arenaRect.top + 8
      };

      let nextX = 10;
      let nextY = 10;
      for (let attempt = 0; attempt < 12; attempt++) {
        const cx = Math.random() * maxX;
        const cy = Math.random() * maxY;
        const overlapsAgree =
          cx < agreeRel.right &&
          cx + btnRect.width > agreeRel.left &&
          cy < agreeRel.bottom &&
          cy + btnRect.height > agreeRel.top;
        nextX = cx;
        nextY = cy;
        if (!overlapsAgree) break;
      }

      btnRefuse.style.left = `${nextX}px`;
      btnRefuse.style.top = `${nextY}px`;

      const taunts = cfg.finale.refuseTaunts;
      const taunt = taunts[Math.min(dodgeCount - 1, taunts.length - 1)];
      tauntText.textContent = taunt;

      // Make sticky cat look angry when user tries to click refuse
      const stickyImg = document.getElementById("stickyCatImg");
      const stickyBubble = document.getElementById("stickyBubble");
      const stickyMood = document.getElementById("stickyMoodBadge");
      const stickyWrap = document.getElementById("stickyBubbleWrap");
      if (stickyImg && stickyBubble && stickyMood) {
        stickyImg.src = "assets/images/cat-tuc-gian.jpg";
        stickyMood.textContent = "😡";
        stickyBubble.textContent = "Ê! Định bấm từ chối thật hả con sen kia?!";
        if (stickyWrap) stickyWrap.classList.remove("hidden");
      }

      // Grow agree button slightly
      const scale = Math.min(1.45, 1 + dodgeCount * 0.08);
      btnAgree.style.transform = `scale(${scale})`;

      if (dodgeCount >= 5) {
        btnRefuse.textContent = "Có chứ sao không? 💖";
        btnRefuse.style.background = "#FFD166";
        btnRefuse.onclick = openSecurityGate;
      }
    }

    btnRefuse.addEventListener("mouseenter", dodgeButton);
    btnRefuse.addEventListener("touchstart", (e) => {
      if (dodgeCount < 5) {
        e.preventDefault();
        dodgeButton();
      }
    });
    btnRefuse.addEventListener("click", () => {
      if (dodgeCount < 5) dodgeButton();
    });

    function openSecurityGate() {
      playCelebrateSound();
      spawnConfetti(26, ["💖", "🐾", "🎉", "💍"]);
      securityGate.classList.remove("hidden");
      securityGate.scrollIntoView({ behavior: "smooth", block: "center" });
    }

    btnAgree.addEventListener("click", openSecurityGate);

    // Populate letter text
    document.getElementById("letterTitle").textContent = cfg.finale.letterTitle;
    document.getElementById("letterDate").textContent = cfg.finale.letterDate;
    document.getElementById("letterBody").innerHTML = cfg.finale.letterParagraphs
      .map((p) => `<p>${p}</p>`)
      .join("");
    document.getElementById("letterSignature").textContent = cfg.finale.letterSignature;

    let gameActive = false;
    let score = 0;
    let timeLeft = 10;
    let popInterval = null;
    let timerInterval = null;

    function unlockLoveLetter() {
      gameActive = false;
      clearInterval(popInterval);
      clearInterval(timerInterval);
      document.body.classList.add("romantic-mode");
      securityGate.classList.add("hidden");
      letterCard.classList.remove("hidden");
      playCelebrateSound();
      spawnConfetti(45, ["❤️", "💖", "🐾", "✨", "🥰", "🍜"]);
      if (unmuteBottomVideoFn) unmuteBottomVideoFn();
      letterCard.scrollIntoView({ behavior: "smooth", block: "center" });
    }

    function normalizeVietnamese(str) {
      return (str || "")
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/đ/g, "d")
        .replace(/\s+/g, " ")
        .trim();
    }

    // Memory Unlock Question ("Lần đầu đi ăn với nhau là món gì?" -> "hủ tiếu")
    const questionTitle = document.getElementById("unlockQuestionTitle");
    const answerInput = document.getElementById("unlockAnswerInput");
    const answerBtn = document.getElementById("unlockAnswerBtn");
    const warningBox = document.getElementById("unlockWarningBox");
    const warningTitle = document.getElementById("warningTitle");
    const warningCatImg = document.getElementById("warningCatImg");
    const warningText = document.getElementById("warningText");

    questionTitle.textContent = `Hoặc trả lời: ${cfg.finale.unlockQuestion}`;
    answerInput.placeholder = cfg.finale.unlockPlaceholder;
    warningTitle.textContent = cfg.finale.wrongWarningTitle;
    warningCatImg.src = cfg.finale.wrongWarningImage;
    warningText.textContent = cfg.finale.wrongWarningText;

    function checkUnlockAnswer() {
      const normalized = normalizeVietnamese(answerInput.value);
      const accepted = cfg.finale.acceptedAnswers || ["hu tieu", "hu tiu"];
      const isCorrect = accepted.some((ans) => normalized.includes(ans));

      if (isCorrect) {
        warningBox.classList.add("hidden");
        unlockLoveLetter();
      } else {
        playBonkSound();
        warningBox.classList.remove("hidden");
        securityGate.classList.remove("is-shaking");
        void securityGate.offsetWidth;
        securityGate.classList.add("is-shaking");

        const stickyImg = document.getElementById("stickyCatImg");
        const stickyBubble = document.getElementById("stickyBubble");
        const stickyMood = document.getElementById("stickyMoodBadge");
        const stickyWrap = document.getElementById("stickyBubbleWrap");
        if (stickyImg && stickyBubble && stickyMood) {
          stickyImg.src = cfg.finale.wrongWarningImage;
          stickyMood.textContent = "😠";
          stickyBubble.textContent = "Trí nhớ cá vàng thế này là bị trừ lương pate đó nha!";
          if (stickyWrap) stickyWrap.classList.remove("hidden");
        }
        answerInput.focus();
      }
    }

    answerBtn.addEventListener("click", checkUnlockAnswer);
    answerInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        checkUnlockAnswer();
      }
    });

    // Whack-a-Meme 10s Challenge
    const boxes = document.querySelectorAll(".whack-box");
    const scoreEl = document.getElementById("whackScore");
    const timerEl = document.getElementById("whackTimer");
    const startBtn = document.getElementById("startWhackBtn");
    const statusMsg = document.getElementById("whackStatusMsg");

    function clearBoxes() {
      boxes.forEach((b) => {
        b.classList.remove("up");
        b.dataset.type = "";
      });
    }

    function spawnMole() {
      if (!gameActive) return;
      clearBoxes();
      const idx = Math.floor(Math.random() * boxes.length);
      const box = boxes[idx];
      const isBad = Math.random() < 0.32;
      const catEl = box.querySelector(".whack-cat");

      if (isBad) {
        box.dataset.type = "bad";
        catEl.innerHTML = `<img class="whack-cat-img" src="assets/images/cat-tuc-gian.jpg" alt="Mèo tức giận" /><span class="whack-tag">HỦY KÈO</span>`;
      } else {
        box.dataset.type = "good";
        catEl.innerHTML = `<img class="whack-cat-img" src="assets/images/cat-vui.jpg" alt="Mèo vui" /><span class="whack-tag">+1 YÊU</span>`;
      }
      box.classList.add("up");
    }

    boxes.forEach((box) => {
      box.addEventListener("click", () => {
        if (!gameActive || !box.classList.contains("up")) return;
        const type = box.dataset.type;
        box.classList.remove("up");
        if (type === "good") {
          score++;
          playMeowSound();
          statusMsg.textContent = "Chuẩn sen ngoan! +1 điểm yêu thương 💖";
          if (score >= 5) {
            endGame(true);
          }
        } else {
          score = Math.max(0, score - 1);
          playBonkSound();
          statusMsg.textContent = "Tay nhanh hơn não rồi sen ơi! (-1 điểm) 😾";
          securityGate.classList.add("is-shaking");
          setTimeout(() => securityGate.classList.remove("is-shaking"), 380);
        }
        scoreEl.textContent = score;
      });
    });

    function endGame(won) {
      gameActive = false;
      clearInterval(popInterval);
      clearInterval(timerInterval);
      clearBoxes();
      startBtn.disabled = false;

      if (won) {
        unlockLoveLetter();
      } else {
        statusMsg.textContent = "Hết giờ rồi! Chơi lại lần nữa hoặc trả lời câu hỏi bên dưới nhé!";
      }
    }

    startBtn.addEventListener("click", () => {
      if (gameActive) return;
      gameActive = true;
      score = 0;
      timeLeft = 10;
      scoreEl.textContent = "0";
      timerEl.textContent = "10";
      statusMsg.textContent = "Nhanh tay bấm Mèo Vui (+1 YÊU)!";
      startBtn.disabled = true;

      spawnMole();
      popInterval = setInterval(spawnMole, 720);
      timerInterval = setInterval(() => {
        timeLeft--;
        timerEl.textContent = String(timeLeft);
        if (timeLeft <= 0) {
          endGame(score >= 5);
        }
      }, 1000);
    });
  }

  // ==========================================================================
  // 10. TRỢ LÝ ẢO MÈO NỔI (DYNAMIC SCROLL REACTION + EASTER EGG)
  // ==========================================================================
  function initStickyCat() {
    const btn = document.getElementById("stickyCatBtn");
    const img = document.getElementById("stickyCatImg");
    const bubbleWrap = document.getElementById("stickyBubbleWrap");
    const bubbleClose = document.getElementById("stickyBubbleClose");
    const bubble = document.getElementById("stickyBubble");
    const moodBadge = document.getElementById("stickyMoodBadge");

    img.src = cfg.stickyCat.defaultAvatar;
    let bubbleDismissed = false;

    bubbleClose.addEventListener("click", (e) => {
      e.stopPropagation();
      bubbleDismissed = true;
      bubbleWrap.classList.add("hidden");
    });

    let avatarIdx = 0;
    btn.addEventListener("click", () => {
      playMeowSound();
      bubbleDismissed = false;
      bubbleWrap.classList.remove("hidden");
      const quotes = cfg.stickyCat.randomQuotes;
      bubble.textContent = quotes[Math.floor(Math.random() * quotes.length)];
      moodBadge.textContent = ["😼", "😾", "😹", "👑"][Math.floor(Math.random() * 4)];
      if (cfg.stickyCat.avatars && cfg.stickyCat.avatars.length) {
        avatarIdx = (avatarIdx + 1) % cfg.stickyCat.avatars.length;
        img.src = cfg.stickyCat.avatars[avatarIdx];
      }
    });

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const reaction = cfg.stickyCat.sectionReactions[entry.target.id];
              if (reaction) {
                bubble.textContent = reaction.text;
                moodBadge.textContent = reaction.emoji;
                if (reaction.avatar) {
                  img.src = reaction.avatar;
                }
                if (!bubbleDismissed) {
                  bubbleWrap.classList.remove("hidden");
                }
              }
            }
          });
        },
        { rootMargin: "-40% 0px -40% 0px", threshold: 0 }
      );

      Object.keys(cfg.stickyCat.sectionReactions).forEach((secId) => {
        const el = document.getElementById(secId);
        if (el) observer.observe(el);
      });
    }
  }

  // ==========================================================================
  // KHỞI CHẠY TOÀN BỘ ỨNG DỤNG
  // ==========================================================================
  renderHero();
  initChromaVideos();
  renderStaff();
  renderTimelineAndPatch();
  initBeforeAfterSlider();
  renderComparison();
  initLoveMeter();
  renderVideoCallGallery();
  renderCouplePhoto();
  renderTarotCards();
  initFoodWheel();
  initAnimatedMemes();
  initFinale();
  initStickyCat();
})();
