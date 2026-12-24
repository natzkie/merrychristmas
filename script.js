/* ==========================================================================
   A LITTLE CHRISTMAS FOR YOU
   Interactive Postcard Logic, Snowfall, Audio & Scene Discoveries
   ========================================================================== */

(() => {
  'use strict';

  // -------------------- DOM REFERENCES --------------------
  const starsLayer = document.getElementById('starsLayer');
  const picketFence = document.getElementById('picketFence');
  const lightBulbsGroup = document.getElementById('lightBulbs');
  const snowCanvas = document.getElementById('snowCanvas');
  const fxLayer = document.getElementById('fxLayer');

  const openingScreen = document.getElementById('openingScreen');
  const mainGiftTrigger = document.getElementById('mainGiftTrigger');
  const openGiftBtn = document.getElementById('openGiftBtn');

  const greetingModal = document.getElementById('greetingModal');
  const reminderModal = document.getElementById('reminderModal');
  const openReminderBtn = document.getElementById('openReminderBtn');
  const backToGreetingBtn = document.getElementById('backToGreetingBtn');
  const closeGreetingBtn = document.getElementById('closeGreetingBtn');
  const closeReminderBtn = document.getElementById('closeReminderBtn');
  const exploreFromGreetingBtn = document.getElementById('exploreFromGreetingBtn');
  const exploreFromReminderBtn = document.getElementById('exploreFromReminderBtn');

  const hudLeft = document.getElementById('hudLeft');
  const discoveryPill = document.getElementById('discoveryPill');
  const openCardBtn = document.getElementById('openCardBtn');
  const replayBtn = document.getElementById('replayBtn');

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
  const footprintsLayer = document.getElementById('footprintsLayer');

  const interactiveProps = document.querySelectorAll('.interactive-prop');

  // -------------------- APP STATE --------------------
  const discoveredSet = new Set();
  const totalDiscoverables = interactiveProps.length;
  let isGiftOpening = false;
  let hasOpenedGift = false;
  let userPausedMusic = false;
  let fadeIntervalId = null;

  const snoopyState = {
    x: 0,
    y: 0,
    walkTimerId: null,
    footprintTimerId: null,
    hasMoved: false
  };

  const DEFAULT_HINT = {
    icon: '✨',
    text: 'Tap the tree, gifts, snowman, lights, fireplace, or Snoopy & Woodstock!'
  };

  // Interactive prop responses
  const PROP_CONFIG = {
    tree: {
      icon: '🎄',
      text: 'You make everything brighter.',
      burst: ['✨', '⭐', '🎄', '💛'],
      onTrigger(el) {
        triggerTemporaryClass(el, 'is-sparkling', 1800);
      }
    },
    'gift-red': {
      icon: '🎁',
      text: 'Surprise #1: Sending you a warm virtual hug whenever your day feels heavy.',
      burst: ['❤️', '✨', '🎁', '💛'],
      onTrigger(el) {
        el.classList.add('is-opened');
        triggerTemporaryClass(el, 'is-bouncing', 700);
      }
    },
    'gift-pink': {
      icon: '🎀',
      text: 'Surprise #2: A gentle reminder that your smile lights up the whole room.',
      burst: ['🌸', '💖', '✨', '🎀'],
      onTrigger(el) {
        el.classList.add('is-opened');
        triggerTemporaryClass(el, 'is-bouncing', 700);
      }
    },
    'gift-green': {
      icon: '☕',
      text: 'Surprise #3: Wishing you endless cozy nights, warm cocoa, and peaceful moments.',
      burst: ['🎄', '✨', '☕', '💚'],
      onTrigger(el) {
        el.classList.add('is-opened');
        triggerTemporaryClass(el, 'is-bouncing', 700);
      }
    },
    snowman: {
      icon: '⛄',
      text: 'Frosty says: "Stay cozy, stay warm, and don’t forget to smile today!"',
      burst: ['❄️', '⛄', '✨', '💙'],
      onTrigger(el) {
        triggerTemporaryClass(el, 'is-waving', 950);
      }
    },
    snoopy: {
      icon: '🐾',
      text: 'Snoopy & Woodstock send you the biggest, warmest Christmas hug! ❤️',
      burst: ['❤️', '🐾', '✨', '💛'],
      onTrigger(el) {
        triggerTemporaryClass(el, 'is-happy', 850);
      }
    },
    doghouse: {
      icon: '🏠',
      text: 'Snoopy’s red doghouse is decked out and glowing cozy tonight!',
      burst: ['🏠', '🎄', '✨', '❤️'],
      onTrigger(el) {
        triggerTemporaryClass(el, 'is-sparkling', 1600);
      }
    },
    lights: {
      icon: '💡',
      text: 'Twinkling bright tonight—just a little magic for someone truly special.',
      burst: ['✨', '🌟', '💫'],
      onTrigger(el) {
        triggerTemporaryClass(el, 'is-sparkling', 1700);
      }
    },
    firepit: {
      icon: '🔥',
      text: 'Warm fireplace glow and sweet hot cocoa waiting just for you.',
      burst: ['🔥', '☕', '✨', '🧡'],
      onTrigger(el) {
        triggerTemporaryClass(el, 'is-stoked', 1500);
      }
    }
  };

  // -------------------- INITIALIZATION --------------------
  function init() {
    hudLeft.classList.add('is-hidden');
    updateDiscoveryUI();
    renderStars();
    renderFence();
    renderStringLights();
    placeSnoopyHome(true);
    initSnowfall();
    setupAudio();
    bindEvents();
  }

  // -------------------- SCENERY BUILDERS --------------------
  function renderStars() {
    const fragment = document.createDocumentFragment();
    const starCount = window.innerWidth < 640 ? 28 : 44;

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

  // -------------------- LIGHTWEIGHT CANVAS SNOWFALL --------------------
  function initSnowfall() {
    const ctx = snowCanvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let flakes = [];

    function resizeCanvas() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      snowCanvas.width = width * dpr;
      snowCanvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = width < 640 ? 55 : 95;
      flakes = Array.from({ length: targetCount }, () => createFlake(true));
    }

    function createFlake(randomY) {
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -10,
        r: Math.random() * 2.6 + 1.2,
        speedY: Math.random() * 0.85 + 0.45,
        swayOffset: Math.random() * Math.PI * 2,
        swaySpeed: Math.random() * 0.018 + 0.008,
        alpha: Math.random() * 0.55 + 0.35
      };
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        if (!prefersReduced) {
          f.y += f.speedY;
          f.swayOffset += f.swaySpeed;
          f.x += Math.sin(f.swayOffset) * 0.42;

          if (f.y > height + 8) {
            flakes[i] = createFlake(false);
          } else if (f.x > width + 8) {
            f.x = -8;
          } else if (f.x < -8) {
            f.x = width + 8;
          }
        }

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 250, 243, ${f.alpha})`;
        ctx.fill();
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
      }, 420);
    }, 620);
  }

  function showModal(modalEl) {
    greetingModal.hidden = modalEl !== greetingModal;
    reminderModal.hidden = modalEl !== reminderModal;
  }

  function closeAllModals() {
    greetingModal.hidden = true;
    reminderModal.hidden = true;
  }

  function replayExperience() {
    closeAllModals();
    hasOpenedGift = false;
    isGiftOpening = false;

    discoveredSet.clear();
    updateDiscoveryUI();

    document.querySelectorAll('.gift-box').forEach((gift) => {
      gift.classList.remove('is-opened', 'is-bouncing');
    });

    mainGiftTrigger.classList.remove('is-opening');
    hudLeft.classList.add('is-hidden');
    hideSnoopySpeech();
    placeSnoopyHome(true);
    showToast(DEFAULT_HINT.icon, DEFAULT_HINT.text);

    openingScreen.hidden = false;
    openingScreen.classList.remove('is-leaving');
  }

  // -------------------- SNOOPY WALKING & SPEECH BUBBLE --------------------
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
  }

  function walkSnoopyTo(targetEl, onArrive) {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const walkerRect = snoopyWalker.getBoundingClientRect();
    const startX = snoopyState.x;
    const startY = snoopyState.y;

    // Clicking Snoopy directly triggers an in-place happy hug & speech
    if (targetEl === snoopyScene) {
      cancelSnoopyWalk();
      triggerTemporaryClass(snoopyScene, 'is-happy', 850);
      onArrive();
      return;
    }

    const rect = targetEl.getBoundingClientRect();
    let targetX;
    let targetY;

    if (targetEl.dataset.prop === 'lights') {
      // Walk to the middle of the snowy backyard to admire the string lights above
      targetX = vw * 0.5 - walkerRect.width * 0.5;
      targetY = vh * 0.86 - walkerRect.height;
    } else {
      const targetCenter = rect.left + rect.width / 2;
      const walkerCenter = startX + walkerRect.width / 2;
      const gap = Math.min(10, vw * 0.015);

      // Stand on the side with more room, or the side Snoopy approaches from
      const placeLeft =
        rect.right > vw * 0.72 ||
        (rect.left > vw * 0.28 && walkerCenter < targetCenter);

      targetX = placeLeft
        ? rect.left - walkerRect.width - gap
        : rect.right + gap;

      // Align Snoopy's feet with the object's snowy baseline
      targetY = rect.bottom - walkerRect.height + 2;
    }

    targetX = Math.min(Math.max(10, targetX), vw - walkerRect.width - 10);
    targetY = Math.min(Math.max(vh * 0.56, targetY), vh - walkerRect.height - 50);

    const dx = targetX - startX;
    const dy = targetY - startY;
    const dist = Math.hypot(dx, dy);

    // If Snoopy is already right next to the object, arrive immediately
    if (dist < 24) {
      cancelSnoopyWalk();
      faceTarget(targetEl, targetX, walkerRect.width);
      triggerTemporaryClass(snoopyScene, 'is-happy', 750);
      onArrive();
      return;
    }

    cancelSnoopyWalk();
    hideSnoopySpeech();
    snoopyState.hasMoved = true;

    // Face walking direction
    snoopySprite.classList.toggle('is-facing-left', dx < -4);

    const durationMs = Math.round(Math.min(1050, Math.max(420, dist * 2.1)));
    snoopyWalker.classList.add('is-walking');
    moveSnoopyToCoords(targetX, targetY, durationMs);

    // Drop tiny fading pawprints on the snow along the walk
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
      faceTarget(targetEl, targetX, walkerRect.width);
      triggerTemporaryClass(snoopyScene, 'is-happy', 750);
      onArrive();
    }, durationMs);
  }

  function faceTarget(targetEl, snoopyX, walkerWidth) {
    if (targetEl.dataset.prop === 'lights') return;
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

  // -------------------- SCENE INTERACTIONS & FX --------------------
  function handlePropActivation(el) {
    const propKey = el.dataset.prop;
    const config = PROP_CONFIG[propKey];
    if (!config) return;

    walkSnoopyTo(el, () => {
      if (typeof config.onTrigger === 'function') {
        config.onTrigger(el);
      }

      spawnBurstAtElement(el, config.burst, 8);
      showSnoopySpeech(config.icon, config.text);
      showToast(config.icon, config.text);

      const newlyFound = !discoveredSet.has(propKey);
      if (newlyFound) {
        discoveredSet.add(propKey);
        updateDiscoveryUI();

        if (discoveredSet.size === totalDiscoverables) {
          setTimeout(() => {
            showToast('🎉', 'You found every Christmas surprise! Wishing you the warmest holiday! ❤️');
            spawnBurstAtElement(discoveryPill, ['🎄', '❤️', '✨', '⭐', '🎁'], 12);
          }, 1600);
        }
      }
    });
  }

  function updateDiscoveryUI() {
    discoveryPill.innerHTML = `✨ <span id="discoveryCount">${discoveredSet.size}</span>/${totalDiscoverables}`;
  }

  function showToast(icon, text) {
    toastIcon.textContent = icon;
    toastText.textContent = text;
    sceneToast.classList.remove('is-popping');
    void sceneToast.offsetWidth; // Restart pop animation cleanly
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
    const originX = rect.left + rect.width / 2;
    const originY = rect.top + rect.height / 2;

    for (let i = 0; i < count; i++) {
      const particle = document.createElement('span');
      particle.className = 'burst-particle';
      particle.textContent = symbols[i % symbols.length];

      const angle = (Math.PI * 2 * i) / count + (Math.random() * 0.5 - 0.25);
      const distance = 36 + Math.random() * 58;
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
      spawnBurstAtElement(openReminderBtn, ['💌', '❤️', '✨'], 8);
      showModal(reminderModal);
    });

    backToGreetingBtn.addEventListener('click', () => showModal(greetingModal));
    closeGreetingBtn.addEventListener('click', closeAllModals);
    closeReminderBtn.addEventListener('click', closeAllModals);
    exploreFromGreetingBtn.addEventListener('click', closeAllModals);
    exploreFromReminderBtn.addEventListener('click', closeAllModals);

    // Click backdrop to return to the scene
    [greetingModal, reminderModal].forEach((modal) => {
      modal.addEventListener('click', (event) => {
        if (event.target === modal) closeAllModals();
      });
    });

    openCardBtn.addEventListener('click', () => showModal(greetingModal));
    replayBtn.addEventListener('click', replayExperience);

    interactiveProps.forEach((propEl) => {
      propEl.addEventListener('click', () => handlePropActivation(propEl));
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
      if (event.key === 'Escape' && (!greetingModal.hidden || !reminderModal.hidden)) {
        closeAllModals();
      }
    });
  }

  // Start experience
  init();
})();
