/* ==========================================================================
   A LITTLE CHRISTMAS FOR YOU
   Interactive Postcard Logic: Walking Snoopy, Snow Hearts, Shooting Stars,
   House Window, Snow Flurry, Music-Box Chimes & Secret Fireworks Finale
   ========================================================================== */

(() => {
  'use strict';

  // -------------------- DOM REFERENCES --------------------
  const postcard = document.getElementById('postcard');
  const starfieldCanvas = document.getElementById('starfieldCanvas');
  const auroraCanvas = document.getElementById('auroraCanvas');
  const auroraLayer = document.getElementById('auroraLayer');
  const santaSleigh = document.getElementById('santaSleigh');
  const starsLayer = document.getElementById('starsLayer');
  const shootingStarsLayer = document.getElementById('shootingStarsLayer');
  const crescentMoon = document.getElementById('crescentMoon');
  const picketFence = document.getElementById('picketFence');
  const lightBulbsGroup = document.getElementById('lightBulbs');
  const fireworksCanvas = document.getElementById('fireworksCanvas');
  const snowCanvas = document.getElementById('snowCanvas');
  const fxLayer = document.getElementById('fxLayer');

  const houseWindow = document.getElementById('houseWindow');
  const snowGround = document.getElementById('snowGround');
  const snowHeartsLayer = document.getElementById('snowHeartsLayer');

  const openingScreen = document.getElementById('openingScreen');
  const mainGiftTrigger = document.getElementById('mainGiftTrigger');
  const openGiftBtn = document.getElementById('openGiftBtn');

  const greetingModal = document.getElementById('greetingModal');
  const reminderModal = document.getElementById('reminderModal');
  const finaleModal = document.getElementById('finaleModal');
  const openReminderBtn = document.getElementById('openReminderBtn');
  const backToGreetingBtn = document.getElementById('backToGreetingBtn');
  const closeGreetingBtn = document.getElementById('closeGreetingBtn');
  const closeReminderBtn = document.getElementById('closeReminderBtn');
  const closeFinaleBtn = document.getElementById('closeFinaleBtn');
  const exploreFromGreetingBtn = document.getElementById('exploreFromGreetingBtn');
  const exploreFromReminderBtn = document.getElementById('exploreFromReminderBtn');
  const moreFireworksBtn = document.getElementById('moreFireworksBtn');
  const exploreFromFinaleBtn = document.getElementById('exploreFromFinaleBtn');

  const hudLeft = document.getElementById('hudLeft');
  const discoveryPill = document.getElementById('discoveryPill');
  const openCardBtn = document.getElementById('openCardBtn');
  const snowFlurryBtn = document.getElementById('snowFlurryBtn');
  const fireworksBtn = document.getElementById('fireworksBtn');
  const replayBtn = document.getElementById('replayBtn');
  const cleanViewBtn = document.getElementById('cleanViewBtn');
  const restoreUiBtn = document.getElementById('restoreUiBtn');

  const sceneToast = document.getElementById('sceneToast');
  const toastIcon = document.getElementById('toastIcon');
  const toastText = document.getElementById('toastText');

  const bgMusic = document.getElementById('bgMusic');
  const musicPill = document.getElementById('musicPill');
  const musicToggleBtn = document.getElementById('musicToggleBtn');
  const muteBtn = document.getElementById('muteBtn');
  const volumeSlider = document.getElementById('volumeSlider');

  const doghouse = document.getElementById('doghouse');
  const snoopyWalker = document.getElementById('snoopyWalker');
  const snoopySprite = document.getElementById('snoopySprite');
  const snoopyScene = document.getElementById('snoopyScene');
  const snoopySpeech = document.getElementById('snoopySpeech');
  const speechIcon = document.getElementById('speechIcon');
  const speechText = document.getElementById('speechText');
  const snoopyEmote = document.getElementById('snoopyEmote');
  const footprintsLayer = document.getElementById('footprintsLayer');

  const interactiveProps = document.querySelectorAll('.interactive-prop');

  // -------------------- APP STATE --------------------
  const discoveredSet = new Set();
  const totalDiscoverables = interactiveProps.length;
  let isGiftOpening = false;
  let hasOpenedGift = false;
  let finaleUnlocked = false;
  let userPausedMusic = false;
  let fadeIntervalId = null;
  let snoopyHugIndex = 0;
  let starWishIndex = 0;
  let shootingStarIntervalId = null;
  let santaIntervalId = null;
  let santaFlyTimerId = null;
  let poseTimerId = null;

  const snowState = {
    flurryUntil: 0,
    flurryTimerId: null
  };

  const snoopyState = {
    x: 0,
    y: 0,
    walkTimerId: null,
    footprintTimerId: null,
    hasMoved: false
  };

  const DEFAULT_HINT = {
    icon: '✨',
    text: 'Tap anything in the yard—or tap the snow, moon, or shooting stars!'
  };

  const SNOOPY_HUGS = [
    {
      icon: '🐾',
      text: 'Snoopy & Woodstock send you the biggest, warmest Christmas hug! ❤️',
      burst: ['❤️', '🐾', '✨', '💛']
    },
    {
      icon: '💕',
      text: 'Snoopy’s tail is wagging nonstop just because you’re here! 🐶',
      burst: ['💕', '💖', '🐾', '✨']
    },
    {
      icon: '🐥',
      text: 'Woodstock chirps: "You’re doing amazing—keep shining!" ✨',
      burst: ['🐥', '⭐', '💛', '✨']
    },
    {
      icon: '☕',
      text: 'Warm hugs, cozy cocoa, and endless reasons to smile for you! ❤️',
      burst: ['☕', '❤️', '❄️', '✨']
    }
  ];

  const STAR_WISHES = [
    'Wish caught! May every little step you take bring you closer to peace. 🌠',
    'Wish caught! Wishing you gentle nights, warm mornings, and happy smiles. ✨',
    'Wish caught! You are appreciated and loved more than you realize. ❤️',
    'Wish caught! May good things find you—this Christmas and every day. 🌟'
  ];

  // Interactive prop responses
  const PROP_CONFIG = {
    tree: {
      icon: '🎄',
      text: 'You make everything brighter.',
      burst: ['✨', '⭐', '🎄', '💛'],
      chime: [523.25, 659.25, 783.99, 1046.5],
      onTrigger(el) {
        triggerTemporaryClass(el, 'is-sparkling', 1800);
      }
    },
    'gift-red': {
      icon: '🎁',
      text: 'Surprise #1: Sending you a warm virtual hug whenever your day feels heavy.',
      burst: ['❤️', '✨', '🎁', '💛'],
      chime: [587.33, 739.99, 880],
      onTrigger(el) {
        el.classList.add('is-opened');
        triggerTemporaryClass(el, 'is-bouncing', 700);
      }
    },
    'gift-pink': {
      icon: '🎀',
      text: 'Surprise #2: A gentle reminder that your smile lights up the whole room.',
      burst: ['🌸', '💖', '✨', '🎀'],
      chime: [659.25, 783.99, 987.77],
      onTrigger(el) {
        el.classList.add('is-opened');
        triggerTemporaryClass(el, 'is-bouncing', 700);
      }
    },
    'gift-green': {
      icon: '☕',
      text: 'Surprise #3: Wishing you endless cozy nights, warm cocoa, and peaceful moments.',
      burst: ['🎄', '✨', '☕', '💚'],
      chime: [523.25, 659.25, 783.99],
      onTrigger(el) {
        el.classList.add('is-opened');
        triggerTemporaryClass(el, 'is-bouncing', 700);
      }
    },
    snowman: {
      icon: '⛄',
      text: 'Frosty says: "Stay cozy, stay warm, and don’t forget to smile today!"',
      burst: ['❄️', '⛄', '✨', '💙'],
      chime: [659.25, 880, 1046.5],
      onTrigger(el) {
        triggerTemporaryClass(el, 'is-waving', 950);
      }
    },
    snoopy: {
      icon: '🐾',
      text: SNOOPY_HUGS[0].text,
      burst: SNOOPY_HUGS[0].burst,
      chime: [523.25, 659.25, 783.99, 987.77],
      onTrigger(el) {
        triggerTemporaryClass(el, 'is-happy', 850);
      }
    },
    doghouse: {
      icon: '🏠',
      text: 'Snoopy’s red doghouse is decked out and glowing cozy tonight!',
      burst: ['🏠', '🎄', '✨', '❤️'],
      chime: [523.25, 783.99, 659.25],
      onTrigger(el) {
        triggerTemporaryClass(el, 'is-sparkling', 1600);
      }
    },
    lights: {
      icon: '💡',
      text: 'Twinkling bright tonight—just a little magic for someone truly special.',
      burst: ['✨', '🌟', '💫'],
      chime: [783.99, 987.77, 1174.66],
      onTrigger(el) {
        triggerTemporaryClass(el, 'is-sparkling', 1700);
      }
    },
    firepit: {
      icon: '🔥',
      text: 'Warm fireplace glow and sweet hot cocoa waiting just for you.',
      burst: ['🔥', '☕', '✨', '🧡'],
      chime: [440, 554.37, 659.25],
      onTrigger(el) {
        triggerTemporaryClass(el, 'is-stoked', 1500);
        SoundFX.playCrackle();
      }
    },
    window: {
      icon: '🏡',
      text: 'Cozy warm wishes glowing from inside the house!',
      burst: ['🏡', '💛', '✨', '❤️'],
      chime: [587.33, 739.99, 880],
      onTrigger(el) {
        const lit = el.classList.toggle('is-lit');
        this.text = lit
          ? 'Cozy warm wishes glowing from inside the house! 💛'
          : 'Shhh... cozy sleepy lights inside. Tap again to light up! 🌙';
      }
    },
    moon: {
      icon: '🌙',
      text: 'Look up! A shooting star and aurora glow—tap the star for a wish! 🌠',
      burst: ['🌙', '⭐', '✨'],
      chime: [783.99, 1046.5, 1318.51],
      onTrigger(el) {
        triggerTemporaryClass(el, 'is-wishing', 1400);
        triggerTemporaryClass(auroraLayer, 'is-bright', 6000);
        boostAurora(6500);
        launchShootingStar();
        launchSantaFlyby();
      }
    }
  };

  // -------------------- SYNTHESIZED MUSIC-BOX CHIMES & CRACKLE (WEB AUDIO API) --------------------
  const SoundFX = (() => {
    let ctx = null;

    function getContext() {
      if (!ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) ctx = new AudioCtx();
      }
      if (ctx && ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }
      return ctx;
    }

    function playChime(notes, baseGain = 0.045, stepMs = 75) {
      if (bgMusic.muted) return;
      const audioCtx = getContext();
      if (!audioCtx) return;

      const now = audioCtx.currentTime;
      notes.forEach((freq, idx) => {
        const start = now + (idx * stepMs) / 1000;
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();

        osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(freq, start);

        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.exponentialRampToValueAtTime(baseGain, start + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.55);

        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(start);
        osc.stop(start + 0.58);
      });
    }

    function playCrackle() {
      if (bgMusic.muted) return;
      const audioCtx = getContext();
      if (!audioCtx) return;

      const duration = 0.9;
      const sampleRate = audioCtx.sampleRate;
      const buffer = audioCtx.createBuffer(1, Math.floor(sampleRate * duration), sampleRate);
      const data = buffer.getChannelData(0);

      for (let i = 0; i < data.length; i++) {
        // Sparse gentle fireplace crackle pops + soft warm hiss
        const pop = Math.random() < 0.0035 ? (Math.random() * 2 - 1) * 0.85 : 0;
        const emberHiss = (Math.random() * 2 - 1) * 0.04;
        data[i] = pop + emberHiss;
      }

      const source = audioCtx.createBufferSource();
      source.buffer = buffer;

      const filter = audioCtx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 1100;
      filter.Q.value = 0.9;

      const gain = audioCtx.createGain();
      const now = audioCtx.currentTime;
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.14, now + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

      source.connect(filter);
      filter.connect(gain);
      gain.connect(audioCtx.destination);
      source.start(now);
    }

    return { playChime, playCrackle };
  })();

  // -------------------- INITIALIZATION --------------------
  function init() {
    hudLeft.classList.add('is-hidden');
    updateDiscoveryUI();
    renderStars();
    initStarfield();
    initAuroraCurtains();
    renderFence();
    renderStringLights();
    placeSnoopyHome(true);
    initSnowfall();
    initFireworks();
    setupAudio();
    bindEvents();
  }

  // -------------------- REALISTIC NIGHT SKY: MILKY WAY, STARFIELD & AURORA --------------------
  let auroraBoostUntil = 0;

  function boostAurora(durationMs = 6500) {
    auroraBoostUntil = Math.max(auroraBoostUntil, performance.now() + durationMs);
  }

  function initStarfield() {
    if (!starfieldCanvas) return;
    const ctx = starfieldCanvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const colors = ['#ffffff', '#dbeafe', '#fff4d2', '#e0f2fe', '#ffe4d6'];
    const staticCanvas = document.createElement('canvas');
    const staticCtx = staticCanvas.getContext('2d');
    let width = 0;
    let height = 0;
    let isMobile = false;
    let twinkleStars = [];
    let lastDraw = 0;

    function buildStars() {
      width = window.innerWidth;
      height = window.innerHeight;
      isMobile = width < 640;
      const dpr = isMobile ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);

      starfieldCanvas.width = Math.floor(width * dpr);
      starfieldCanvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      staticCanvas.width = starfieldCanvas.width;
      staticCanvas.height = starfieldCanvas.height;
      staticCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      staticCtx.clearRect(0, 0, width, height);

      // Pre-render diagonal Milky Way glow onto cached sky once
      staticCtx.save();
      staticCtx.translate(width * 0.5, height * 0.26);
      staticCtx.rotate(-0.34);
      const grad = staticCtx.createRadialGradient(0, 0, width * 0.05, 0, 0, width * 0.72);
      grad.addColorStop(0, 'rgba(130, 175, 235, 0.14)');
      grad.addColorStop(0.45, 'rgba(95, 140, 205, 0.06)');
      grad.addColorStop(1, 'rgba(10, 22, 48, 0)');
      staticCtx.scale(1.6, 0.38);
      staticCtx.fillStyle = grad;
      staticCtx.beginPath();
      staticCtx.arc(0, 0, width * 0.72, 0, Math.PI * 2);
      staticCtx.fill();
      staticCtx.restore();

      const skyHeight = height * 0.72;
      const staticCount = isMobile ? 150 : 270;
      const bandCount = isMobile ? 65 : 130;
      twinkleStars = [];

      // Paint static field + Milky Way micro-stars once onto offscreen canvas
      for (let i = 0; i < staticCount + bandCount; i++) {
        const isBand = i >= staticCount;
        let sx;
        let sy;
        if (isBand) {
          const t = Math.random();
          sx = t * width;
          sy = Math.max(4, Math.min(skyHeight, height * (0.44 - t * 0.34) + (Math.random() - 0.5) * height * 0.16));
        } else {
          sx = Math.random() * width;
          sy = Math.pow(Math.random(), 0.85) * skyHeight;
        }
        const sr = isBand ? Math.random() * 0.75 + 0.25 : Math.random() * 1.1 + 0.35;
        staticCtx.globalAlpha = isBand ? Math.random() * 0.4 + 0.15 : Math.random() * 0.5 + 0.25;
        staticCtx.fillStyle = colors[i % colors.length];
        staticCtx.beginPath();
        staticCtx.arc(sx, sy, sr, 0, Math.PI * 2);
        staticCtx.fill();
      }
      staticCtx.globalAlpha = 1;

      // Only animate a curated set of bright hero + twinkling accent stars
      const animCount = isMobile ? 34 : 52;
      for (let i = 0; i < animCount; i++) {
        const isHero = i < (isMobile ? 10 : 16);
        twinkleStars.push({
          x: Math.random() * width,
          y: Math.pow(Math.random(), 0.85) * skyHeight,
          r: isHero ? Math.random() * 1.0 + 1.4 : Math.random() * 1.1 + 0.65,
          alphaBase: isHero ? 0.84 : 0.6,
          twinkleAmp: isHero ? 0.24 : 0.34,
          speed: Math.random() * 0.0022 + 0.0008,
          phase: Math.random() * Math.PI * 2,
          color: colors[i % colors.length],
          hero: isHero
        });
      }
    }

    function drawFrame(now) {
      if (!document.hidden && (prefersReduced || now - lastDraw >= (isMobile ? 48 : 28))) {
        lastDraw = now;
        ctx.clearRect(0, 0, width, height);
        ctx.drawImage(staticCanvas, 0, 0, width, height);

        for (let i = 0; i < twinkleStars.length; i++) {
          const s = twinkleStars[i];
          const twinkle = prefersReduced ? 0 : Math.sin(now * s.speed + s.phase) * s.twinkleAmp;
          const alpha = Math.max(0.1, Math.min(1, s.alphaBase + twinkle));

          ctx.globalAlpha = alpha;
          ctx.fillStyle = s.color;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
          ctx.fill();

          if (s.hero) {
            const spikeLen = s.r * (3.6 + twinkle * 2.0);
            ctx.strokeStyle = s.color;
            ctx.lineWidth = 0.7;
            ctx.globalAlpha = alpha * 0.55;
            ctx.beginPath();
            ctx.moveTo(s.x - spikeLen, s.y);
            ctx.lineTo(s.x + spikeLen, s.y);
            ctx.moveTo(s.x, s.y - spikeLen);
            ctx.lineTo(s.x, s.y + spikeLen);
            ctx.stroke();
          }
        }
        ctx.globalAlpha = 1;
      }

      if (!prefersReduced) {
        requestAnimationFrame(drawFrame);
      }
    }

    buildStars();
    window.addEventListener('resize', buildStars);
    requestAnimationFrame(drawFrame);
  }

  function initAuroraCurtains() {
    if (!auroraCanvas) return;
    const ctx = auroraCanvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let bufW = 0;
    let bufH = 0;
    let isMobile = false;
    let boostFactor = 0;
    let lastDraw = 0;

    function resize() {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      isMobile = vw < 640;
      // Low-res canvas buffer upscaled smoothly by GPU eliminates blur & gradient cost
      const scale = isMobile ? 0.22 : 0.36;
      bufW = Math.max(64, Math.floor(vw * scale));
      bufH = Math.max(120, Math.floor(vh * scale));
      auroraCanvas.width = bufW;
      auroraCanvas.height = bufH;
    }

    function drawCurtain(timeSec, cfg) {
      const step = isMobile ? 3 : 4;
      const colW = step * 2.2;
      const baseY = bufH * cfg.baseYRatio;
      const curtainHeight = bufH * cfg.heightRatio;

      for (let x = -colW; x <= bufW + colW; x += step) {
        const nx = x / Math.max(1, bufW);
        const wave =
          Math.sin(nx * cfg.freq1 + timeSec * cfg.speed1 + cfg.phase) * (bufH * cfg.ampRatio1) +
          Math.cos(nx * cfg.freq2 - timeSec * cfg.speed2) * (bufH * cfg.ampRatio2);

        const rayShimmer =
          0.5 +
          0.5 *
            Math.sin(nx * 24 + timeSec * 1.4 + cfg.phase) *
            Math.cos(nx * 11 - timeSec * 0.85);

        const edgeFade = Math.max(0, Math.sin(Math.max(0, Math.min(1, nx)) * Math.PI));
        const colAlpha = Math.max(
          0,
          (cfg.alpha * 0.56 + boostFactor * 0.11) * (0.35 + rayShimmer * 0.65) * edgeFade
        );
        if (colAlpha < 0.01) continue;

        const bottomY = baseY + wave;
        const rayH = curtainHeight * (0.72 + rayShimmer * 0.45);
        const topY = bottomY - rayH;

        const grad = ctx.createLinearGradient(x, bottomY, x, topY);
        grad.addColorStop(0, 'rgba(64, 244, 168, 0)');
        grad.addColorStop(0.14, `rgba(74, 247, 176, ${(colAlpha * 0.95).toFixed(3)})`);
        grad.addColorStop(0.45, `rgba(56, 208, 224, ${(colAlpha * 0.62).toFixed(3)})`);
        grad.addColorStop(0.78, `rgba(196, 128, 232, ${(colAlpha * 0.34).toFixed(3)})`);
        grad.addColorStop(1, 'rgba(244, 164, 204, 0)');

        ctx.fillStyle = grad;
        ctx.fillRect(x, topY, colW, rayH);
      }
    }

    function tick(now) {
      if (!document.hidden && (prefersReduced || now - lastDraw >= (isMobile ? 42 : 28))) {
        lastDraw = now;
        const targetBoost = now < auroraBoostUntil ? 1 : 0;
        boostFactor += (targetBoost - boostFactor) * 0.06;

        const timeSec = prefersReduced ? 1.5 : now * 0.00055 * (1 + boostFactor * 0.55);
        ctx.clearRect(0, 0, bufW, bufH);

        drawCurtain(timeSec, {
          baseYRatio: 0.31,
          heightRatio: 0.25,
          freq1: 4.5,
          freq2: 8.2,
          speed1: 0.85,
          speed2: 0.55,
          ampRatio1: 0.025,
          ampRatio2: 0.013,
          phase: 0.4,
          alpha: 0.24
        });

        drawCurtain(timeSec, {
          baseYRatio: 0.24,
          heightRatio: 0.2,
          freq1: 5.6,
          freq2: 9.8,
          speed1: -0.65,
          speed2: 0.72,
          ampRatio1: 0.019,
          ampRatio2: 0.011,
          phase: 2.3,
          alpha: 0.17
        });
      }

      if (!prefersReduced) {
        requestAnimationFrame(tick);
      }
    }

    resize();
    window.addEventListener('resize', resize);
    requestAnimationFrame(tick);
  }

  // -------------------- SCENERY BUILDERS --------------------
  function renderStars() {
    const fragment = document.createDocumentFragment();
    const starCount = window.innerWidth < 640 ? 14 : 22;

    for (let i = 0; i < starCount; i++) {
      const star = document.createElement('span');
      star.className = 'floating-star';
      const size = (Math.random() * 2.8 + 1.8).toFixed(1);
      star.style.width = `${size}px`;
      star.style.height = `${size}px`;
      star.style.left = `${(Math.random() * 96 + 2).toFixed(2)}%`;
      star.style.top = `${(Math.random() * 88 + 4).toFixed(2)}%`;
      star.style.setProperty('--dur', `${(Math.random() * 2.6 + 2.2).toFixed(2)}s`);
      star.style.setProperty('--float-dur', `${(Math.random() * 4 + 5).toFixed(2)}s`);
      star.style.setProperty('--delay', `${(Math.random() * 3).toFixed(2)}s`);
      fragment.appendChild(star);
    }
    starsLayer.appendChild(fragment);
  }

  function renderFence() {
    const postCount = Math.max(16, Math.ceil(window.innerWidth / 34));
    const fragment = document.createDocumentFragment();
    picketFence.innerHTML = '';

    for (let i = 0; i < postCount; i++) {
      const post = document.createElement('span');
      post.className = 'fence-post';
      fragment.appendChild(post);
    }
    picketFence.appendChild(fragment);
  }

  function renderStringLights() {
    const svgNS = 'http://www.w3.org/2000/svg';
    const wires = document.querySelectorAll('#stringLights .wire');
    const bulbPalette = ['#ff5964', '#ffd166', '#4ade80', '#60a5fa', '#f4b8c1'];
    lightBulbsGroup.innerHTML = '';

    wires.forEach((wire, wireIdx) => {
      const length = wire.getTotalLength();
      const count = wireIdx === 0 ? 22 : 14;

      for (let i = 1; i < count; i++) {
        const pt = wire.getPointAtLength((length * i) / count);
        const color = bulbPalette[(i + wireIdx) % bulbPalette.length];

        const socket = document.createElementNS(svgNS, 'rect');
        socket.setAttribute('x', (pt.x - 2.5).toFixed(1));
        socket.setAttribute('y', (pt.y - 1).toFixed(1));
        socket.setAttribute('width', '5');
        socket.setAttribute('height', '4.5');
        socket.setAttribute('rx', '1');
        socket.setAttribute('fill', '#283142');

        const bulb = document.createElementNS(svgNS, 'circle');
        bulb.setAttribute('cx', pt.x.toFixed(1));
        bulb.setAttribute('cy', (pt.y + 6.5).toFixed(1));
        bulb.setAttribute('r', wireIdx === 0 ? '5.4' : '4.3');
        bulb.setAttribute('fill', color);
        bulb.style.color = color;
        bulb.classList.add('string-bulb');
        bulb.style.setProperty('--twinkle-dur', `${(1.5 + (i % 4) * 0.4).toFixed(2)}s`);
        bulb.style.setProperty('--twinkle-delay', `${((i * 0.18) % 2).toFixed(2)}s`);

        lightBulbsGroup.appendChild(socket);
        lightBulbsGroup.appendChild(bulb);
      }
    });
  }

  // -------------------- SHOOTING STARS, SANTA FLYBY & WISHES --------------------
  function startShootingStarLoop() {
    if (shootingStarIntervalId) clearInterval(shootingStarIntervalId);
    shootingStarIntervalId = setInterval(() => {
      const modalOpen = !openingScreen.hidden || !greetingModal.hidden || !reminderModal.hidden || !finaleModal.hidden;
      if (!modalOpen && shootingStarsLayer.childElementCount < 2) {
        launchShootingStar();
      }
    }, 10500);

    if (santaIntervalId) clearInterval(santaIntervalId);
    setTimeout(() => {
      if (hasOpenedGift) launchSantaFlyby();
    }, 3500);
    santaIntervalId = setInterval(() => {
      const modalOpen = !openingScreen.hidden || !greetingModal.hidden || !reminderModal.hidden || !finaleModal.hidden;
      if (!modalOpen) launchSantaFlyby();
    }, 19000);
  }

  function launchSantaFlyby() {
    if (!santaSleigh || !santaSleigh.hidden) return;
    const durationMs = window.innerWidth < 640 ? 9500 : 12000;
    santaSleigh.style.setProperty('--santa-dur', `${durationMs}ms`);
    santaSleigh.hidden = false;
    santaSleigh.classList.remove('is-flying');
    void santaSleigh.offsetWidth;
    santaSleigh.classList.add('is-flying');

    if (santaFlyTimerId) clearTimeout(santaFlyTimerId);
    santaFlyTimerId = setTimeout(() => {
      santaSleigh.classList.remove('is-flying');
      santaSleigh.hidden = true;
    }, durationMs + 80);
  }

  function launchShootingStar() {
    const starBtn = document.createElement('button');
    starBtn.type = 'button';
    starBtn.className = 'shooting-star';
    starBtn.setAttribute('aria-label', 'Catch the shooting star for a Christmas wish');

    const startX = Math.random() * (window.innerWidth * 0.55) + window.innerWidth * 0.08;
    const startY = Math.random() * (window.innerHeight * 0.18) + 28;
    const travelX = Math.min(360, window.innerWidth * 0.42);
    const travelY = Math.min(145, window.innerHeight * 0.18);

    starBtn.style.left = `${startX.toFixed(1)}px`;
    starBtn.style.top = `${startY.toFixed(1)}px`;
    starBtn.style.setProperty('--shoot-x', `${travelX.toFixed(0)}px`);
    starBtn.style.setProperty('--shoot-y', `${travelY.toFixed(0)}px`);
    starBtn.style.setProperty('--shoot-dur', '3.3s');

    const core = document.createElement('span');
    core.className = 'shooting-star-core';
    starBtn.appendChild(core);

    starBtn.addEventListener('click', (event) => {
      event.stopPropagation();
      const wish = STAR_WISHES[starWishIndex % STAR_WISHES.length];
      starWishIndex += 1;

      SoundFX.playChime([783.99, 987.77, 1174.66, 1567.98], 0.055, 65);
      spawnBurstAtPoint(event.clientX, event.clientY, ['🌠', '✨', '⭐', '💛'], 12);
      showSnoopySpeech('🌠', wish);
      showToast('🌠', wish);
      starBtn.remove();
    }, { once: true });

    starBtn.addEventListener('animationend', () => starBtn.remove(), { once: true });
    shootingStarsLayer.appendChild(starBtn);
  }

  // -------------------- LIGHTWEIGHT CANVAS SNOWFALL + FLURRY --------------------
  function initSnowfall() {
    const ctx = snowCanvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let flakes = [];

    function resizeCanvas() {
      width = window.innerWidth;
      height = window.innerHeight;
      const isMobile = width < 640;
      const dpr = isMobile ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);
      snowCanvas.width = Math.floor(width * dpr);
      snowCanvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = isMobile ? 52 : 98;
      flakes = Array.from({ length: targetCount }, (_, i) => createFlake(true, i >= targetCount * 0.72));
    }

    function createFlake(randomY, isBonusFlurry) {
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -12,
        r: (Math.random() * 2.5 + 1.3) * (isBonusFlurry ? 1.45 : 1),
        speedY: Math.random() * 0.85 + 0.45,
        swayOffset: Math.random() * Math.PI * 2,
        swaySpeed: Math.random() * 0.018 + 0.008,
        alpha: Math.random() * 0.55 + 0.35,
        bonus: isBonusFlurry
      };
    }

    function draw() {
      if (!document.hidden) {
        ctx.clearRect(0, 0, width, height);
        const inFlurry = performance.now() < snowState.flurryUntil;
        const speedMult = inFlurry ? 2.4 : 1;

        for (let i = 0; i < flakes.length; i++) {
          const f = flakes[i];
          if (f.bonus && !inFlurry) continue;

          if (!prefersReduced) {
            f.y += f.speedY * speedMult;
            f.swayOffset += f.swaySpeed * speedMult;
            f.x += Math.sin(f.swayOffset) * (inFlurry ? 1.05 : 0.42);

            if (f.y > height + 10) {
              flakes[i] = createFlake(false, f.bonus);
            } else if (f.x > width + 10) {
              f.x = -10;
            } else if (f.x < -10) {
              f.x = width + 10;
            }
          }

          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 250, 243, ${f.alpha})`;
          ctx.fill();
        }
      }

      if (!prefersReduced) {
        requestAnimationFrame(draw);
      }
    }

    resizeCanvas();
    window.addEventListener('resize', () => {
      resizeCanvas();
      renderFence();
      if (!snoopyState.hasMoved) {
        placeSnoopyHome(true);
      } else {
        clampSnoopyInViewport();
      }
    });
    requestAnimationFrame(draw);
  }

  function triggerSnowFlurry() {
    snowState.flurryUntil = performance.now() + 5000;
    snowFlurryBtn.classList.add('is-flurry');
    SoundFX.playChime([880, 1046.5, 1318.51, 1567.98], 0.04, 65);
    showToast('❄️', 'Magical snow flurry! Enjoy the winter wonderland!');
    spawnBurstAtElement(snowFlurryBtn, ['❄️', '✨', '🤍'], 8);

    if (snowState.flurryTimerId) clearTimeout(snowState.flurryTimerId);
    snowState.flurryTimerId = setTimeout(() => {
      snowFlurryBtn.classList.remove('is-flurry');
    }, 5000);
  }

  // -------------------- GRAND FINALE FIREWORKS CANVAS --------------------
  let fireworksController = null;

  function initFireworks() {
    const ctx = fireworksCanvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let sparks = [];
    let isRunning = false;
    let launchInterval = null;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      fireworksCanvas.width = width * dpr;
      fireworksCanvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function burst(cx, cy) {
      const colors = ['#ffd166', '#f4b8c1', '#ff6b81', '#70d6ff', '#a8e6cf', '#fffaf3'];
      const color = colors[Math.floor(Math.random() * colors.length)];
      const count = 28;

      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() * 0.2 - 0.1);
        const speed = 1.4 + Math.random() * 2.8;
        sparks.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: 0.014 + Math.random() * 0.01,
          radius: 1.8 + Math.random() * 1.8,
          color
        });
      }
    }

    function tick() {
      ctx.clearRect(0, 0, width, height);
      sparks = sparks.filter((s) => s.alpha > 0.02);

      for (let i = 0; i < sparks.length; i++) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.035; // gentle gravity
        s.alpha -= s.decay;

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        ctx.fillStyle = s.color;
        ctx.globalAlpha = Math.max(0, s.alpha);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (sparks.length > 0 || isRunning) {
        requestAnimationFrame(tick);
      }
    }

    function startShow(durationMs = 5500) {
      if (launchInterval) clearInterval(launchInterval);
      const wasActive = isRunning || sparks.length > 0;
      isRunning = true;

      const launchOne = () => {
        const bx = width * (0.18 + Math.random() * 0.64);
        const by = height * (0.14 + Math.random() * 0.26);
        burst(bx, by);
      };

      launchOne();
      setTimeout(launchOne, 320);
      launchInterval = setInterval(launchOne, 720);

      if (!wasActive) requestAnimationFrame(tick);

      setTimeout(() => {
        isRunning = false;
        if (launchInterval) {
          clearInterval(launchInterval);
          launchInterval = null;
        }
      }, durationMs);
    }

    resize();
    window.addEventListener('resize', resize);
    fireworksController = { startShow };
  }

  // -------------------- AUDIO SYSTEM --------------------
  function setupAudio() {
    bgMusic.volume = parseFloat(volumeSlider.value) || 0.45;
    bgMusic.loop = true;
    syncAudioUI();
  }

  function startMusicGently() {
    if (userPausedMusic || bgMusic.muted) return;

    const targetVol = parseFloat(volumeSlider.value) || 0.45;
    bgMusic.volume = 0.02;

    const playPromise = bgMusic.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          fadeVolumeTo(targetVol);
          syncAudioUI();
        })
        .catch(() => {
          syncAudioUI();
        });
    } else {
      fadeVolumeTo(targetVol);
      syncAudioUI();
    }
  }

  function fadeVolumeTo(target) {
    if (fadeIntervalId) clearInterval(fadeIntervalId);
    fadeIntervalId = setInterval(() => {
      if (bgMusic.paused || bgMusic.muted) {
        clearInterval(fadeIntervalId);
        return;
      }
      const next = Math.min(target, bgMusic.volume + 0.04);
      bgMusic.volume = next;
      if (next >= target - 0.01) {
        bgMusic.volume = target;
        clearInterval(fadeIntervalId);
      }
    }, 80);
  }

  function togglePlayPause() {
    if (bgMusic.paused) {
      userPausedMusic = false;
      const playPromise = bgMusic.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise.then(syncAudioUI).catch(syncAudioUI);
      } else {
        syncAudioUI();
      }
    } else {
      userPausedMusic = true;
      bgMusic.pause();
      syncAudioUI();
    }
  }

  function toggleMute() {
    bgMusic.muted = !bgMusic.muted;
    syncAudioUI();
  }

  function handleVolumeChange() {
    const val = parseFloat(volumeSlider.value);
    bgMusic.volume = val;
    if (val > 0 && bgMusic.muted) {
      bgMusic.muted = false;
    } else if (val === 0) {
      bgMusic.muted = true;
    }
    syncAudioUI();
  }

  function syncAudioUI() {
    const isPlaying = !bgMusic.paused && !bgMusic.muted;
    musicToggleBtn.textContent = bgMusic.paused ? '▶' : '⏸';
    muteBtn.textContent = bgMusic.muted || bgMusic.volume === 0 ? '🔇' : '🔊';
    musicPill.classList.toggle('is-playing', isPlaying);
  }

  // -------------------- OPENING, MODALS & REPLAY --------------------
  function openMainGift() {
    if (isGiftOpening || hasOpenedGift) return;
    isGiftOpening = true;

    mainGiftTrigger.classList.add('is-opening');
    SoundFX.playChime([523.25, 659.25, 783.99, 1046.5], 0.055, 85);
    spawnBurstAtElement(mainGiftTrigger, ['🎁', '✨', '❤️', '🎄', '⭐'], 14);
    startMusicGently();

    setTimeout(() => {
      openingScreen.classList.add('is-leaving');
      setTimeout(() => {
        openingScreen.hidden = true;
        openingScreen.classList.remove('is-leaving');
        hasOpenedGift = true;
        isGiftOpening = false;
        hudLeft.classList.remove('is-hidden');
        showModal(greetingModal);
        startShootingStarLoop();
      }, 420);
    }, 620);
  }

  function showModal(modalEl) {
    greetingModal.hidden = modalEl !== greetingModal;
    reminderModal.hidden = modalEl !== reminderModal;
    finaleModal.hidden = modalEl !== finaleModal;
  }

  function closeAllModals() {
    greetingModal.hidden = true;
    reminderModal.hidden = true;
    finaleModal.hidden = true;
  }

  function replayExperience() {
    closeAllModals();
    hasOpenedGift = false;
    isGiftOpening = false;
    finaleUnlocked = false;
    snoopyHugIndex = 0;

    discoveredSet.clear();
    updateDiscoveryUI();
    fireworksBtn.hidden = true;

    document.querySelectorAll('.gift-box').forEach((gift) => {
      gift.classList.remove('is-opened', 'is-bouncing');
    });
    houseWindow.classList.add('is-lit');
    auroraLayer.classList.remove('is-bright');
    auroraBoostUntil = 0;
    snowHeartsLayer.innerHTML = '';
    shootingStarsLayer.innerHTML = '';
    santaSleigh.classList.remove('is-flying');
    santaSleigh.hidden = true;
    setCleanView(false);
    clearSnoopyPose();

    mainGiftTrigger.classList.remove('is-opening');
    hudLeft.classList.add('is-hidden');
    hideSnoopySpeech();
    placeSnoopyHome(true);
    showToast(DEFAULT_HINT.icon, DEFAULT_HINT.text);

    openingScreen.hidden = false;
    openingScreen.classList.remove('is-leaving');
  }

  // -------------------- SNOOPY WALKING, SNOW HEARTS & SPEECH BUBBLE --------------------
  function placeSnoopyHome(immediate) {
    if (!doghouse || !snoopyWalker) return;
    cancelSnoopyWalk();

    const dhRect = doghouse.getBoundingClientRect();
    const walkerRect = snoopyWalker.getBoundingClientRect();
    const homeX = Math.max(10, dhRect.left - walkerRect.width * 0.72);
    const homeY = Math.min(window.innerHeight - walkerRect.height - 52, dhRect.bottom - walkerRect.height + 4);

    snoopyState.hasMoved = false;
    snoopySprite.classList.remove('is-facing-left');
    moveSnoopyToCoords(homeX, homeY, immediate ? 0 : 650);
  }

  function clampSnoopyInViewport() {
    const walkerRect = snoopyWalker.getBoundingClientRect();
    const maxX = Math.max(10, window.innerWidth - walkerRect.width - 10);
    const maxY = Math.max(80, window.innerHeight - walkerRect.height - 48);
    moveSnoopyToCoords(
      Math.min(Math.max(10, snoopyState.x), maxX),
      Math.min(Math.max(window.innerHeight * 0.54, snoopyState.y), maxY),
      0
    );
    updateSpeechBubbleBounds();
  }

  function moveSnoopyToCoords(x, y, durationMs) {
    snoopyState.x = x;
    snoopyState.y = y;
    snoopyWalker.style.transitionDuration = `${durationMs}ms`;
    snoopyWalker.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
  }

  function cancelSnoopyWalk() {
    if (snoopyState.walkTimerId) {
      clearTimeout(snoopyState.walkTimerId);
      snoopyState.walkTimerId = null;
    }
    if (snoopyState.footprintTimerId) {
      clearInterval(snoopyState.footprintTimerId);
      snoopyState.footprintTimerId = null;
    }
    snoopyWalker.classList.remove('is-walking');
    clearSnoopyPose();
  }

  function startSnoopyWalkTo(targetX, targetY, faceCheckEl, onArrive) {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const walkerRect = snoopyWalker.getBoundingClientRect();
    const startX = snoopyState.x;
    const startY = snoopyState.y;

    const clampedX = Math.min(Math.max(10, targetX), vw - walkerRect.width - 10);
    const clampedY = Math.min(Math.max(vh * 0.56, targetY), vh - walkerRect.height - 50);

    const dx = clampedX - startX;
    const dy = clampedY - startY;
    const dist = Math.hypot(dx, dy);

    if (dist < 22) {
      cancelSnoopyWalk();
      if (faceCheckEl) faceTarget(faceCheckEl, clampedX, walkerRect.width);
      triggerTemporaryClass(snoopyScene, 'is-happy', 750);
      onArrive();
      return;
    }

    cancelSnoopyWalk();
    hideSnoopySpeech();
    snoopyState.hasMoved = true;
    snoopySprite.classList.toggle('is-facing-left', dx < -4);

    const durationMs = Math.round(Math.min(1050, Math.max(420, dist * 2.1)));
    snoopyWalker.classList.add('is-walking');
    moveSnoopyToCoords(clampedX, clampedY, durationMs);

    const walkStart = performance.now();
    snoopyState.footprintTimerId = setInterval(() => {
      const progress = Math.min(1, (performance.now() - walkStart) / durationMs);
      const footX = startX + dx * progress + walkerRect.width * 0.45;
      const footY = startY + dy * progress + walkerRect.height * 0.88;
      spawnFootprint(footX, footY, dx < 0);
      if (progress >= 1) {
        clearInterval(snoopyState.footprintTimerId);
        snoopyState.footprintTimerId = null;
      }
    }, 115);

    snoopyState.walkTimerId = setTimeout(() => {
      snoopyState.walkTimerId = null;
      cancelSnoopyWalk();
      if (faceCheckEl) faceTarget(faceCheckEl, clampedX, walkerRect.width);
      triggerTemporaryClass(snoopyScene, 'is-happy', 750);
      onArrive();
    }, durationMs);
  }

  function walkSnoopyToProp(targetEl, onArrive) {
    if (targetEl === snoopyScene) {
      cancelSnoopyWalk();
      triggerTemporaryClass(snoopyScene, 'is-happy', 850);
      onArrive();
      return;
    }

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const walkerRect = snoopyWalker.getBoundingClientRect();
    const rect = targetEl.getBoundingClientRect();
    const propKey = targetEl.dataset.prop;

    let targetX;
    let targetY;

    if (propKey === 'lights' || propKey === 'moon') {
      targetX = propKey === 'moon'
        ? rect.left - walkerRect.width * 0.5
        : vw * 0.5 - walkerRect.width * 0.5;
      targetY = vh * 0.86 - walkerRect.height;
    } else if (propKey === 'window') {
      targetX = rect.right + 14;
      targetY = vh * 0.78 - walkerRect.height;
    } else if (propKey.startsWith('gift-')) {
      // Stand beside the entire gifts cluster so sibling gift boxes remain easy to tap
      const clusterRect = targetEl.parentElement.getBoundingClientRect();
      targetX = clusterRect.right + 8;
      targetY = clusterRect.bottom - walkerRect.height + 2;
    } else {
      const targetCenter = rect.left + rect.width / 2;
      const walkerCenter = snoopyState.x + walkerRect.width / 2;
      const gap = Math.min(10, vw * 0.015);
      const placeLeft =
        rect.right > vw * 0.72 ||
        (rect.left > vw * 0.28 && walkerCenter < targetCenter);

      targetX = placeLeft ? rect.left - walkerRect.width - gap : rect.right + gap;
      targetY = rect.bottom - walkerRect.height + 2;
    }

    const faceEl = propKey === 'lights' || propKey === 'moon' ? null : targetEl;
    startSnoopyWalkTo(targetX, targetY, faceEl, onArrive);
  }

  function handleSnowTap(event) {
    if (!hasOpenedGift) return;
    const snowRect = snowGround.getBoundingClientRect();
    const tapX = event.clientX;
    const tapY = Math.max(snowRect.top + 26, Math.min(event.clientY, window.innerHeight - 54));
    const walkerRect = snoopyWalker.getBoundingClientRect();

    const targetX = tapX - walkerRect.width * 0.5;
    const targetY = tapY - walkerRect.height * 0.86;

    startSnoopyWalkTo(targetX, targetY, null, () => {
      stampSnowHeart(tapX, tapY);
      SoundFX.playChime([659.25, 880], 0.04, 70);
      spawnBurstAtPoint(tapX, tapY, ['🤍', '💖', '❄️', '✨'], 6);
      showSnoopySpeech('🤍', 'Left a glowing little snow heart right here for you!');
      showToast('🤍', 'Tap anywhere on the snow to leave more glowing hearts!');
    });
  }

  function stampSnowHeart(x, y) {
    const heart = document.createElement('span');
    heart.className = 'snow-heart';
    heart.textContent = Math.random() > 0.45 ? '🤍' : '🩷';
    heart.style.left = `${x.toFixed(1)}px`;
    heart.style.top = `${y.toFixed(1)}px`;
    snowHeartsLayer.appendChild(heart);

    // Keep DOM lightweight if the user stamps lots of hearts
    if (snowHeartsLayer.childElementCount > 14) {
      snowHeartsLayer.firstElementChild.remove();
    }
    heart.addEventListener('animationend', () => heart.remove(), { once: true });
  }

  function faceTarget(targetEl, snoopyX, walkerWidth) {
    const rect = targetEl.getBoundingClientRect();
    const targetCenter = rect.left + rect.width / 2;
    const snoopyCenter = snoopyX + walkerWidth / 2;
    snoopySprite.classList.toggle('is-facing-left', targetCenter < snoopyCenter);
  }

  function spawnFootprint(x, y, facingLeft) {
    const paw = document.createElement('span');
    paw.className = 'snow-footprint';
    paw.textContent = '🐾';
    paw.style.left = `${x.toFixed(1)}px`;
    paw.style.top = `${y.toFixed(1)}px`;
    paw.style.transform = `rotate(${facingLeft ? -75 : 75}deg)`;
    footprintsLayer.appendChild(paw);
    paw.addEventListener('animationend', () => paw.remove(), { once: true });
  }

  function showSnoopySpeech(icon, text) {
    speechIcon.textContent = icon;
    speechText.textContent = text;
    snoopySpeech.hidden = false;
    snoopySpeech.style.setProperty('--bubble-shift', '0px');
    updateSpeechBubbleBounds();

    snoopySpeech.classList.remove('is-popping');
    void snoopySpeech.offsetWidth;
    snoopySpeech.classList.add('is-popping');
  }

  function hideSnoopySpeech() {
    snoopySpeech.hidden = true;
  }

  function updateSpeechBubbleBounds() {
    if (snoopySpeech.hidden) return;
    const rect = snoopySpeech.getBoundingClientRect();
    const margin = 10;
    let shift = 0;

    if (rect.left < margin) {
      shift = margin - rect.left;
    } else if (rect.right > window.innerWidth - margin) {
      shift = window.innerWidth - margin - rect.right;
    }
    snoopySpeech.style.setProperty('--bubble-shift', `${shift.toFixed(1)}px`);
  }

  // -------------------- SCENE INTERACTIONS & FINALE --------------------
  function handlePropActivation(el) {
    const propKey = el.dataset.prop;
    const config = PROP_CONFIG[propKey];
    if (!config) return;

    walkSnoopyToProp(el, () => {
      let displayIcon = config.icon;
      let displayText = config.text;
      let displayBurst = config.burst;

      if (propKey === 'snoopy') {
        const hug = SNOOPY_HUGS[snoopyHugIndex % SNOOPY_HUGS.length];
        snoopyHugIndex += 1;
        displayIcon = hug.icon;
        displayText = hug.text;
        displayBurst = hug.burst;
      }

      if (typeof config.onTrigger === 'function') {
        config.onTrigger(el);
        if (propKey === 'window') {
          displayText = config.text;
        }
      }

      if (config.chime) {
        SoundFX.playChime(config.chime, 0.045, 70);
      }

      spawnBurstAtElement(el, displayBurst, 8);
      applySnoopyPose(propKey);
      showSnoopySpeech(displayIcon, displayText);
      showToast(displayIcon, displayText);

      const newlyFound = !discoveredSet.has(propKey);
      if (newlyFound) {
        discoveredSet.add(propKey);
        updateDiscoveryUI();

        if (discoveredSet.size === totalDiscoverables && !finaleUnlocked) {
          triggerGrandFinale();
        }
      }
    });
  }

  function clearSnoopyPose() {
    if (poseTimerId) {
      clearTimeout(poseTimerId);
      poseTimerId = null;
    }
    snoopyWalker.classList.remove('pose-dance', 'pose-cozy');
  }

  function applySnoopyPose(propKey) {
    clearSnoopyPose();
    if (propKey === 'tree' || propKey === 'lights') {
      snoopyEmote.textContent = '♪';
      snoopyWalker.classList.add('pose-dance');
    } else if (propKey === 'firepit' || propKey === 'window') {
      snoopyEmote.textContent = propKey === 'firepit' ? '☕' : '❤️';
      snoopyWalker.classList.add('pose-cozy');
    } else {
      return;
    }
    poseTimerId = setTimeout(clearSnoopyPose, 3200);
  }

  function setCleanView(enabled) {
    postcard.classList.toggle('is-clean-view', enabled);
    restoreUiBtn.hidden = !enabled;
  }

  function triggerGrandFinale() {
    finaleUnlocked = true;
    fireworksBtn.hidden = false;

    setTimeout(() => {
      SoundFX.playChime([523.25, 659.25, 783.99, 1046.5, 1318.51], 0.06, 80);
      if (fireworksController) fireworksController.startShow(6500);
      triggerTemporaryClass(auroraLayer, 'is-bright', 7000);
      boostAurora(7500);
      triggerTemporaryClass(document.getElementById('stringLights'), 'is-sparkling', 4000);
      launchSantaFlyby();
      spawnBurstAtElement(discoveryPill, ['🎆', '🎄', '❤️', '✨', '⭐'], 14);
      showToast('🎆', '100% Discovered! Look at the Christmas fireworks!');

      setTimeout(() => {
        showModal(finaleModal);
      }, 1700);
    }, 900);
  }

  function updateDiscoveryUI() {
    discoveryPill.innerHTML = `✨ <span id="discoveryCount">${discoveredSet.size}</span>/${totalDiscoverables}`;
  }

  function showToast(icon, text) {
    toastIcon.textContent = icon;
    toastText.textContent = text;
    sceneToast.classList.remove('is-popping');
    void sceneToast.offsetWidth;
    sceneToast.classList.add('is-popping');
  }

  function triggerTemporaryClass(el, className, durationMs) {
    el.classList.remove(className);
    void el.offsetWidth;
    el.classList.add(className);
    setTimeout(() => el.classList.remove(className), durationMs);
  }

  function spawnBurstAtElement(el, symbols, count) {
    const rect = el.getBoundingClientRect();
    spawnBurstAtPoint(rect.left + rect.width / 2, rect.top + rect.height / 2, symbols, count);
  }

  function spawnBurstAtPoint(originX, originY, symbols, count) {
    for (let i = 0; i < count; i++) {
      const particle = document.createElement('span');
      particle.className = 'burst-particle';
      particle.textContent = symbols[i % symbols.length];

      const angle = (Math.PI * 2 * i) / count + (Math.random() * 0.5 - 0.25);
      const distance = 34 + Math.random() * 54;
      const tx = Math.cos(angle) * distance;
      const ty = Math.sin(angle) * distance - 18;

      particle.style.left = `${originX}px`;
      particle.style.top = `${originY}px`;
      particle.style.setProperty('--tx', `${tx.toFixed(1)}px`);
      particle.style.setProperty('--ty', `${ty.toFixed(1)}px`);

      fxLayer.appendChild(particle);
      particle.addEventListener('animationend', () => particle.remove(), { once: true });
    }
  }

  // -------------------- EVENT BINDING --------------------
  function bindEvents() {
    openGiftBtn.addEventListener('click', openMainGift);
    mainGiftTrigger.addEventListener('click', openMainGift);

    openReminderBtn.addEventListener('click', () => {
      SoundFX.playChime([587.33, 739.99, 880], 0.04, 70);
      spawnBurstAtElement(openReminderBtn, ['💌', '❤️', '✨'], 8);
      showModal(reminderModal);
    });

    backToGreetingBtn.addEventListener('click', () => showModal(greetingModal));
    closeGreetingBtn.addEventListener('click', closeAllModals);
    closeReminderBtn.addEventListener('click', closeAllModals);
    closeFinaleBtn.addEventListener('click', closeAllModals);
    exploreFromGreetingBtn.addEventListener('click', closeAllModals);
    exploreFromReminderBtn.addEventListener('click', closeAllModals);
    exploreFromFinaleBtn.addEventListener('click', closeAllModals);

    moreFireworksBtn.addEventListener('click', () => {
      closeAllModals();
      SoundFX.playChime([523.25, 659.25, 783.99, 1046.5], 0.055, 75);
      if (fireworksController) fireworksController.startShow(5500);
    });

    [greetingModal, reminderModal, finaleModal].forEach((modal) => {
      modal.addEventListener('click', (event) => {
        if (event.target === modal) closeAllModals();
      });
    });

    openCardBtn.addEventListener('click', () => showModal(greetingModal));
    snowFlurryBtn.addEventListener('click', triggerSnowFlurry);
    fireworksBtn.addEventListener('click', () => {
      SoundFX.playChime([523.25, 659.25, 783.99, 1046.5], 0.055, 75);
      if (fireworksController) fireworksController.startShow(5500);
      showToast('🎆', 'Merry Christmas! Look at the fireworks in the night sky!');
    });
    replayBtn.addEventListener('click', replayExperience);
    cleanViewBtn.addEventListener('click', () => setCleanView(true));
    restoreUiBtn.addEventListener('click', () => setCleanView(false));

    santaSleigh.addEventListener('click', (event) => {
      event.stopPropagation();
      SoundFX.playChime([783.99, 987.77, 1174.66, 1567.98], 0.055, 60);
      spawnBurstAtPoint(event.clientX, event.clientY, ['🎅', '🦌', '✨', '⭐', '🎁'], 12);
      showSnoopySpeech('🎅', 'Ho ho ho! Santa’s sleigh just flew across the moon!');
      showToast('🎅', 'Ho ho ho! Santa’s sleigh just flew across the moon! 🦌✨');
    });

    snowGround.addEventListener('click', handleSnowTap);

    interactiveProps.forEach((propEl) => {
      propEl.addEventListener('click', (event) => {
        event.stopPropagation();
        handlePropActivation(propEl);
      });
      propEl.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          handlePropActivation(propEl);
        }
      });
    });

    musicToggleBtn.addEventListener('click', togglePlayPause);
    muteBtn.addEventListener('click', toggleMute);
    volumeSlider.addEventListener('input', handleVolumeChange);
    bgMusic.addEventListener('play', syncAudioUI);
    bgMusic.addEventListener('pause', syncAudioUI);

    document.addEventListener('keydown', (event) => {
      if (
        event.key === 'Escape' &&
        (!greetingModal.hidden || !reminderModal.hidden || !finaleModal.hidden)
      ) {
        closeAllModals();
      }
    });
  }

  init();
})();
