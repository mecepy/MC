/* ==========================================================================
   MECEPY — Studio Komend Minecraft (UI Dodatkowych Narzędzi + Symulator Canvas)
   Narzędzia: Fajerwerki, Hologramy, Moby/Bossowie, Kalkulator Portali i Chunków
   Plik: mc-extras-ui.js
   Wymaga: mc-data.js, mc-engine.js, mc-extras-engine.js
   Eksport globalny: window.MecepyMCExtrasUI
   ========================================================================== */
(function (global) {
  'use strict';

  const Data = global.MecepyMCData;
  const CoreEngine = global.MecepyMCEngine;
  const ExtrasEngine = global.MecepyMCExtrasEngine;

  if (!Data || !CoreEngine || !ExtrasEngine) {
    console.error('[MecepyMCExtrasUI] Brakuje mc-data.js, mc-engine.js lub mc-extras-engine.js.');
    return;
  }

  let ctx = null;
  const $ = (id) => document.getElementById(id);

  /* ------------------------------------------------------------------------
     1. DEFINICJE ETAPÓW KREATORA DLA 4 DODATKOWYCH NARZĘDZI
     ------------------------------------------------------------------------ */
  const WIZARD_STEPS = {
    firework: [
      { pl: 'Rakieta i presety', en: 'Rocket & Presets', es: 'Cohete y presets' },
      { pl: 'Ładunki i kształty', en: 'Stars & Shapes', es: 'Cargas y formas' },
      { pl: 'Kolory i zanikanie', en: 'Colors & Fade', es: 'Colores y fundido' },
      { pl: 'Gotowa komenda', en: 'Final command', es: 'Comando final', isFinish: true }
    ],
    hologram: [
      { pl: 'Wygląd i typ', en: 'Style & Engine', es: 'Estilo y tipo' },
      { pl: 'Linie tekstu', en: 'Text lines', es: 'Líneas de texto' },
      { pl: 'Gotowa komenda', en: 'Final command', es: 'Comando final', isFinish: true }
    ],
    mob: [
      { pl: 'Wybór moba', en: 'Pick Mob', es: 'Elegir Mob' },
      { pl: 'Statystyki i AI', en: 'Stats & AI', es: 'Estadísticas e IA' },
      { pl: 'Ekwipunek', en: 'Equipment', es: 'Equipamiento' },
      { pl: 'Efekty mikstur', en: 'Potion Effects', es: 'Efectos' },
      { pl: 'Gotowa komenda', en: 'Final command', es: 'Comando final', isFinish: true }
    ],
    calc: [
      { pl: 'Portale i chunki', en: 'Portals & Chunks', es: 'Portales y chunks' },
      { pl: 'Dystans i podróż', en: 'Distance & Travel', es: 'Distancia y viaje' },
      { pl: 'Komendy TP', en: 'TP Commands', es: 'Comandos TP', isFinish: true }
    ]
  };

  const MODULE_HEADERS = {
    pl: {
      firework: ['Generator Fajerwerków (Symulator)', 'Mieszaj dowolną liczbę warstw, kształtów, kolorów i oglądaj wybuch na żywo.'],
      hologram: ['Hologramy i napisy w powietrzu', 'Twórz wieloliniowe lewitujące napisy (text_display 1.19.4+ lub Armor Stand).'],
      mob: ['Generator Mobów i Bossów (/summon)', 'Skonfiguruj własnego bossa z HP, skalą, ekwipunkiem, flagami AI i efektami.'],
      calc: ['Kalkulator Portali, Chunków i Podróży', 'Przelicz dokładne portale Overworld ↔ Nether, chunki, pliki regionów i czasy podróży.']
    },
    en: {
      firework: ['Firework Designer & Simulator', 'Mix multiple explosion stars, shapes, colors, and watch the live sky preview.'],
      hologram: ['Holograms & Floating Text', 'Build multi-line floating text using text_display (1.19.4+) or Armor Stands.'],
      mob: ['Mob & Boss Generator (/summon)', 'Customize HP, damage, scale, armor, AI flags, and permanent potion effects.'],
      calc: ['Portal, Chunk & Travel Calculator', 'Link Overworld ↔ Nether portals, inspect chunks, region files, and travel times.']
    },
    es: {
      firework: ['Generador y Simulador de Fuegos Artificiales', 'Mezcla múltiples cargas, formas, colores y mira la simulación en vivo.'],
      hologram: ['Hologramas y texto flotante', 'Crea textos flotantes multilínea con text_display o Armor Stands.'],
      mob: ['Generador de Mobs y Jefes (/summon)', 'Personaliza vida, escala, equipamiento, banderas de IA y pociones.'],
      calc: ['Calculadora de Portales, Chunks y Viaje', 'Vincula portales Overworld ↔ Nether, revisa chunks y tiempos de viaje.']
    }
  };

  /* ------------------------------------------------------------------------
     2. STANY DOMYŚLNE I STANY WYCZYSZCZONE DO ZERA
     ------------------------------------------------------------------------ */
  function createDefaultFireworkState() {
    return {
      target: '@p',
      count: 16,
      flight: 2,
      nameSegments: [
        CoreEngine.createDefaultSegment({
          text: 'Rakieta Sylwestrowa',
          colorMode: 'gradient',
          gradientFrom: '#fbbf24',
          gradientTo: '#f472b6',
          bold: true
        })
      ],
      explosions: [
        { shape: 'large_ball', colors: ['#fbbf24', '#f8fafc'], fadeColors: ['#f97316'], flicker: true, trail: true },
        { shape: 'star', colors: ['#38bdf8', '#c084fc'], fadeColors: ['#f472b6'], flicker: true, trail: false }
      ]
    };
  }

  function createEmptyFireworkState() {
    return {
      target: '@p',
      count: 1,
      flight: 1,
      nameSegments: [CoreEngine.createDefaultSegment({ text: '', colorMode: 'none' })],
      explosions: [
        { shape: 'small_ball', colors: ['#f0f0f0'], fadeColors: [], flicker: false, trail: false }
      ]
    };
  }

  function createDefaultHologramState() {
    return {
      engine: 'text_display',
      coords: '~ ~2 ~',
      billboard: 'center',
      alignment: 'center',
      scale: 1.2,
      lineWidth: 240,
      bgColor: '#000000',
      bgAlpha: 45,
      shadow: true,
      seeThrough: false,
      yaw: 0,
      pitch: 0,
      lines: [
        [
          CoreEngine.createDefaultSegment({
            text: '★ WITAJ NA SPAWNIE ★',
            colorMode: 'gradient',
            gradientFrom: '#38bdf8',
            gradientTo: '#10b981',
            bold: true
          })
        ],
        [
          CoreEngine.createDefaultSegment({ text: 'Gracz: ', colorMode: 'mc', color: 'gray' }),
          CoreEngine.createDefaultSegment({ type: 'selector', selector: '@p', colorMode: 'mc', color: 'yellow', bold: true })
        ],
        [
          CoreEngine.createDefaultSegment({ text: 'Powodzenia w grze!', colorMode: 'mc', color: 'white' })
        ]
      ]
    };
  }

  function createEmptyHologramState() {
    return {
      engine: 'text_display',
      coords: '~ ~2 ~',
      billboard: 'center',
      alignment: 'center',
      scale: 1,
      lineWidth: 200,
      bgColor: '#000000',
      bgAlpha: 25,
      shadow: false,
      seeThrough: false,
      yaw: 0,
      pitch: 0,
      lines: [[CoreEngine.createDefaultSegment({ text: '', colorMode: 'none' })]]
    };
  }

  function createDefaultMobState() {
    return {
      coords: '~ ~1 ~',
      mobId: 'wither_skeleton',
      nameVisible: true,
      nameSegments: [
        CoreEngine.createDefaultSegment({
          text: 'Władca Otchłani',
          colorMode: 'gradient',
          gradientFrom: '#ef4444',
          gradientTo: '#f59e0b',
          bold: true
        })
      ],
      hp: 250,
      dmg: 14,
      armor: 12,
      speed: 0.28,
      kbRes: 0.6,
      scale: 1.35,
      poweredCreeper: false,
      slimeSize: 4,
      flags: ['PersistenceRequired', 'Glowing'],
      dropChance: 15,
      equipment: {
        mainhand: { id: 'netherite_sword', enchantId: 'fire_aspect', enchantLvl: 2 },
        offhand:  { id: 'shield', enchantId: '', enchantLvl: 0 },
        head:     { id: 'netherite_helmet', enchantId: 'protection', enchantLvl: 4 },
        chest:    { id: 'netherite_chestplate', enchantId: 'protection', enchantLvl: 4 },
        legs:     { id: 'netherite_leggings', enchantId: '', enchantLvl: 0 },
        feet:     { id: 'netherite_boots', enchantId: '', enchantLvl: 0 }
      },
      effects: [
        { id: 'fire_resistance', level: 1, seconds: 600, infinite: true, hideParticles: true }
      ]
    };
  }

  function createEmptyMobState() {
    return {
      coords: '~ ~1 ~',
      mobId: 'zombie',
      nameVisible: false,
      nameSegments: [CoreEngine.createDefaultSegment({ text: '', colorMode: 'none' })],
      hp: 20,
      dmg: 3,
      armor: 0,
      speed: 0.23,
      kbRes: 0,
      scale: 1,
      poweredCreeper: false,
      slimeSize: 2,
      flags: [],
      dropChance: 8.5,
      equipment: {
        mainhand: { id: '', enchantId: '', enchantLvl: 0 },
        offhand:  { id: '', enchantId: '', enchantLvl: 0 },
        head:     { id: '', enchantId: '', enchantLvl: 0 },
        chest:    { id: '', enchantId: '', enchantLvl: 0 },
        legs:     { id: '', enchantId: '', enchantLvl: 0 },
        feet:     { id: '', enchantId: '', enchantLvl: 0 }
      },
      effects: []
    };
  }

  function createDefaultCalcState() {
    return {
      source: 'overworld',
      x: 1248,
      y: 64,
      z: -832,
      ax: 1248,
      ay: 64,
      az: -832,
      bx: -420,
      by: 72,
      bz: 910
    };
  }

  function createEmptyCalcState() {
    return {
      source: 'overworld',
      x: 0,
      y: 64,
      z: 0,
      ax: 0,
      ay: 64,
      az: 0,
      bx: 0,
      by: 64,
      bz: 0
    };
  }

  /* ------------------------------------------------------------------------
     3. LOKALNY STAN UI DODATKOWYCH NARZĘDZI
     ------------------------------------------------------------------------ */
  const xui = {
    activeFwLayer: 0,
    activeHoloLine: 0,
    mobCat: 'all',
    mobSearch: '',
    fwAutoPlay: true,
    fwSalvoMode: false
  };

  /* ------------------------------------------------------------------------
     4. SYMULATOR FAJERWERKÓW NA CANVAS (FIZYKA + 5 KSZTAŁTÓW + SMUGI + FADE)
     ------------------------------------------------------------------------ */
  const fwSim = {
    rafId: null,
    active: false,
    rockets: [],
    particles: [],
    stars: [],
    lastAutoTime: 0,
    width: 340,
    height: 290
  };

  // Maska twarzy Creepera 8x8 (x, y w zakresie -1..1)
  const CREEPER_POINTS = (() => {
    const grid = [
      '11111111',
      '10011001',
      '10011001',
      '11100111',
      '11000011',
      '11000011',
      '11011011',
      '11111111'
    ];
    const pts = [];
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        if (grid[r][c] === '1') {
          pts.push({
            x: (c - 3.5) / 3.5,
            y: (r - 3.5) / 3.5
          });
        }
      }
    }
    return pts;
  })();

  function lerpRgb(c1, c2, t) {
    const k = Math.max(0, Math.min(1, t));
    const r = Math.round(c1.r + (c2.r - c1.r) * k);
    const g = Math.round(c1.g + (c2.g - c1.g) * k);
    const b = Math.round(c1.b + (c2.b - c1.b) * k);
    return `rgb(${r},${g},${b})`;
  }

  function resizeFwCanvas() {
    const canvas = $('fwPreviewCanvas');
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(240, Math.round(rect.width || 330));
    const h = Math.max(240, Math.round(rect.height || 290));
    const dpr = Math.min(global.devicePixelRatio || 1, 2);
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      fwSim.width = w;
      fwSim.height = h;
      fwSim.stars = Array.from({ length: 42 }, () => ({
        x: Math.random() * w,
        y: Math.random() * (h * 0.78),
        r: Math.random() * 1.2 + 0.35,
        a: Math.random() * 0.55 + 0.25,
        p: Math.random() * Math.PI * 2
      }));
    }
  }

  function spawnExplosionParticles(cx, cy, exp) {
    const mainHexes = exp.colors && exp.colors.length ? exp.colors : ['#ffffff'];
    const fadeHexes = exp.fadeColors && exp.fadeColors.length ? exp.fadeColors : null;
    const shape = exp.shape || 'small_ball';
    const hasTrail = Boolean(exp.trail);
    const hasFlicker = Boolean(exp.flicker);

    function addParticle(vx, vy, lifeBase, size) {
      const c1 = ExtrasEngine.hexToRgb(mainHexes[Math.floor(Math.random() * mainHexes.length)]);
      const c2 = fadeHexes ? ExtrasEngine.hexToRgb(fadeHexes[Math.floor(Math.random() * fadeHexes.length)]) : c1;
      fwSim.particles.push({
        x: cx,
        y: cy,
        vx,
        vy,
        c1,
        c2,
        age: 0,
        maxAge: lifeBase * (0.85 + Math.random() * 0.3),
        size: size || 2.3,
        trail: hasTrail,
        flicker: hasFlicker,
        history: []
      });
    }

    if (shape === 'small_ball' || shape === 'large_ball') {
      const isLarge = shape === 'large_ball';
      const count = isLarge ? 92 : 52;
      const baseSpeed = isLarge ? 3.9 : 2.55;
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        // Efekt trójwymiarowej kuli (gęstsze na obrzeżach i w środku)
        const radiusFactor = Math.cbrt(Math.random());
        const spd = baseSpeed * (0.35 + radiusFactor * 0.72);
        addParticle(Math.cos(angle) * spd, Math.sin(angle) * spd, isLarge ? 62 : 48, isLarge ? 2.5 : 2.1);
      }
    } else if (shape === 'star') {
      const spikes = 5;
      const vertices = [];
      for (let i = 0; i < spikes * 2; i++) {
        const ang = (i * Math.PI) / spikes - Math.PI / 2;
        const rad = i % 2 === 0 ? 3.8 : 1.65;
        vertices.push({ x: Math.cos(ang) * rad, y: Math.sin(ang) * rad });
      }
      for (let i = 0; i < vertices.length; i++) {
        const a = vertices[i];
        const b = vertices[(i + 1) % vertices.length];
        const steps = 8;
        for (let s = 0; s < steps; s++) {
          const t = s / steps;
          const vx = a.x + (b.x - a.x) * t + (Math.random() - 0.5) * 0.16;
          const vy = a.y + (b.y - a.y) * t + (Math.random() - 0.5) * 0.16;
          addParticle(vx, vy, 58, 2.35);
        }
      }
    } else if (shape === 'creeper') {
      const scale = 3.1;
      CREEPER_POINTS.forEach((pt) => {
        for (let j = 0; j < 2; j++) {
          const vx = pt.x * scale + (Math.random() - 0.5) * 0.22;
          const vy = pt.y * scale + (Math.random() - 0.5) * 0.22;
          addParticle(vx, vy, 64, 2.5);
        }
      });
    } else {
      // burst (rozprysk w górę / wachlarz)
      for (let i = 0; i < 65; i++) {
        const angle = -Math.PI + Math.random() * Math.PI * 1.15 - 0.08;
        const spd = 1.6 + Math.random() * 3.6;
        addParticle(Math.cos(angle) * spd * 1.1, Math.sin(angle) * spd - 0.5, 56, 2.2);
      }
    }
  }

  function launchFireworkInSim(customXRatio) {
    if (!ctx) return;
    const fw = ctx.getState().firework;
    if (!fw) return;
    resizeFwCanvas();

    const w = fwSim.width;
    const h = fwSim.height;
    const flight = Math.max(1, Math.min(5, parseInt(fw.flight, 10) || 1));
    const startX = w * (customXRatio !== undefined ? customXRatio : (0.32 + Math.random() * 0.36));
    const targetY = h * Math.max(0.18, 0.56 - (flight - 1) * 0.11 + (Math.random() - 0.5) * 0.06);

    fwSim.rockets.push({
      x: startX,
      y: h - 18,
      vx: (Math.random() - 0.5) * 0.45,
      vy: -(4.6 + flight * 0.55),
      targetY,
      explosions: JSON.parse(JSON.stringify(fw.explosions || [])),
      sparks: []
    });
  }

  function launchCurrentShow() {
    if (xui.fwSalvoMode) {
      launchFireworkInSim(0.28);
      setTimeout(() => { if (fwSim.active) launchFireworkInSim(0.5); }, 240);
      setTimeout(() => { if (fwSim.active) launchFireworkInSim(0.72); }, 480);
    } else {
      launchFireworkInSim(0.5);
    }
    fwSim.lastAutoTime = performance.now();
  }

  function stepFireworkCanvas(now) {
    if (!fwSim.active) {
      fwSim.rafId = null;
      return;
    }

    const canvas = $('fwPreviewCanvas');
    if (!canvas) {
      fwSim.rafId = null;
      return;
    }

    resizeFwCanvas();
    const c = canvas.getContext('2d');
    const dpr = Math.min(global.devicePixelRatio || 1, 2);
    const w = fwSim.width;
    const h = fwSim.height;

    c.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Nocne niebo Minecrafta
    const sky = c.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, '#050814');
    sky.addColorStop(0.75, '#0b1224');
    sky.addColorStop(1, '#101d1c');
    c.fillStyle = sky;
    c.fillRect(0, 0, w, h);

    // Gwiazdy
    for (let i = 0; i < fwSim.stars.length; i++) {
      const s = fwSim.stars[i];
      const alpha = s.a * (0.65 + 0.35 * Math.sin(now * 0.002 + s.p));
      c.fillStyle = `rgba(226, 232, 240, ${alpha.toFixed(2)})`;
      c.fillRect(s.x, s.y, s.r, s.r);
    }

    // Sylwetka terenu na dole
    c.fillStyle = '#070e0c';
    c.fillRect(0, h - 18, w, 18);
    c.fillStyle = '#143326';
    c.fillRect(0, h - 18, w, 3);

    // Auto-odpalanie co 2.7s
    if (xui.fwAutoPlay && fwSim.rockets.length === 0 && fwSim.particles.length < 18 && now - fwSim.lastAutoTime > 1750) {
      launchCurrentShow();
    }

    // Rakiety w locie
    for (let i = fwSim.rockets.length - 1; i >= 0; i--) {
      const rk = fwSim.rockets[i];
      rk.x += rk.vx;
      rk.y += rk.vy;
      rk.sparks.push({ x: rk.x, y: rk.y, a: 0.9 });
      if (rk.sparks.length > 10) rk.sparks.shift();

      // Rysowanie smugi rakiety
      for (let j = 0; j < rk.sparks.length; j++) {
        const sp = rk.sparks[j];
        const ratio = (j + 1) / rk.sparks.length;
        c.fillStyle = `rgba(253, 224, 71, ${(ratio * 0.7).toFixed(2)})`;
        c.fillRect(sp.x - 1, sp.y - 1, 2.2, 2.2);
      }
      c.fillStyle = '#ffffff';
      c.fillRect(rk.x - 1.5, rk.y - 2, 3, 4);

      if (rk.y <= rk.targetY) {
        if (rk.explosions.length > 0) {
          rk.explosions.forEach((ex) => spawnExplosionParticles(rk.x, rk.y, ex));
        }
        fwSim.rockets.splice(i, 1);
      }
    }

    // Cząsteczki wybuchu
    for (let i = fwSim.particles.length - 1; i >= 0; i--) {
      const p = fwSim.particles[i];
      p.age++;
      if (p.age >= p.maxAge) {
        fwSim.particles.splice(i, 1);
        continue;
      }

      if (p.trail) {
        p.history.push({ x: p.x, y: p.y });
        if (p.history.length > 6) p.history.shift();
      }

      p.x += p.vx;
      p.y += p.vy;
      p.vx *= 0.952;
      p.vy = p.vy * 0.952 + 0.042; // lekka grawitacja

      const progress = p.age / p.maxAge;
      let alpha = 1 - Math.pow(progress, 1.55);
      if (p.flicker && progress > 0.35 && Math.floor(p.age / 2) % 2 === 0) {
        alpha *= 0.15;
      }

      const col = lerpRgb(p.c1, p.c2, Math.min(1, progress * 1.45));

      if (p.trail && p.history.length > 1) {
        c.save();
        c.strokeStyle = col;
        c.lineWidth = Math.max(1, p.size * 0.65);
        for (let j = 1; j < p.history.length; j++) {
          const hr = j / p.history.length;
          c.globalAlpha = Math.max(0, alpha * hr * 0.55);
          c.beginPath();
          c.moveTo(p.history[j - 1].x, p.history[j - 1].y);
          c.lineTo(p.history[j].x, p.history[j].y);
          c.stroke();
        }
        c.restore();
      }

      c.save();
      c.globalAlpha = Math.max(0, Math.min(1, alpha));
      c.fillStyle = col;
      // Kanciasty piksel Minecraftowy z lekką poświatą
      const sz = p.size * (1 - progress * 0.35);
      c.fillRect(p.x - sz / 2, p.y - sz / 2, sz, sz);
      if (p.flicker && progress > 0.45 && p.age % 3 === 0) {
        c.fillStyle = '#ffffff';
        c.fillRect(p.x - 1, p.y - 1, 2, 2);
      }
      c.restore();
    }

    fwSim.rafId = global.requestAnimationFrame(stepFireworkCanvas);
  }

  function startFwLoop() {
    if (fwSim.active) return;
    fwSim.active = true;
    fwSim.lastAutoTime = performance.now() - 1200;
    if (!fwSim.rafId) {
      fwSim.rafId = global.requestAnimationFrame(stepFireworkCanvas);
    }
  }

  function stopFwLoop() {
    fwSim.active = false;
    if (fwSim.rafId) {
      global.cancelAnimationFrame(fwSim.rafId);
      fwSim.rafId = null;
    }
  }

  /* ------------------------------------------------------------------------
     5. EDYTOR 1: FAJERWERKI
     ------------------------------------------------------------------------ */
  function renderFireworkModule() {
    const fw = ctx.getState().firework;
    if (!fw.explosions) fw.explosions = [];
    if (xui.activeFwLayer >= fw.explosions.length) xui.activeFwLayer = Math.max(0, fw.explosions.length - 1);

    $('fwTarget').value = fw.target || '@p';
    $('fwCount').value = fw.count || 1;
    $('fwFlight').value = fw.flight || 1;
    $('fwFlightLabel').textContent = `${fw.flight || 1} (${((fw.flight || 1) * 0.5).toFixed(1)} s lotu)`;

    // Presety szybkich miksów
    const presetBar = $('fwPresetsBar');
    presetBar.innerHTML = ExtrasEngine.FIREWORK_PRESETS.map((pr) => {
      const lbl = ctx.getLang() === 'en' ? pr.en : pr.pl;
      return `<button type="button" class="cat-pill" data-fw-preset="${pr.id}" data-tip="Wczytuje gotowy, wielowarstwowy zestaw wybuchów i od razu odpala podgląd.">${ctx.escapeHtml(lbl)}</button>`;
    }).join('');
    presetBar.querySelectorAll('[data-fw-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const pr = ExtrasEngine.FIREWORK_PRESETS.find((x) => x.id === btn.dataset.fwPreset);
        if (!pr) return;
        fw.flight = pr.flight;
        fw.explosions = JSON.parse(JSON.stringify(pr.explosions));
        xui.activeFwLayer = 0;
        renderFireworkModule();
        ctx.updateAll();
        launchCurrentShow();
        ctx.showToast(`Załadowano miks: ${pr.pl}`);
      });
    });

    // Nazwa rakiety (RTE)
    ctx.renderRichTextEditor({
      key: 'fwName',
      containerId: 'rteFwName',
      getSegments: () => ctx.getState().firework.nameSegments,
      allowClick: false,
      allowHover: false,
      multiline: false
    });

    // Pasek warstw (ładunków) w jednej rakiecie
    $('fwLayerCountBadge').textContent = `${fw.explosions.length} / 7`;
    const layersBar = $('fwLayersBar');
    if (fw.explosions.length === 0) {
      layersBar.innerHTML = `<span style="font-size:0.76rem;color:var(--text-muted);">Brak ładunków — rakieta do samego lotu Elytrą. Kliknij „+ Dodaj ładunek”, aby dodać wybuch.</span>`;
    } else {
      layersBar.innerHTML = fw.explosions
        .map((ex, idx) => {
          const shapeMeta = ExtrasEngine.FIREWORK_SHAPES.find((s) => s.id === ex.shape) || ExtrasEngine.FIREWORK_SHAPES[0];
          const dotColor = (ex.colors && ex.colors[0]) || '#ffffff';
          const shapeName = ctx.getLang() === 'en' ? shapeMeta.en : shapeMeta.pl;
          return `
            <button type="button" class="fw-layer-tab ${idx === xui.activeFwLayer ? 'active' : ''}" data-fw-layer="${idx}">
              <span class="fw-layer-dot" style="background:${dotColor};"></span>
              <span>#${idx + 1} ${ctx.escapeHtml(shapeName)}</span>
            </button>
          `;
        })
        .join('');

      layersBar.querySelectorAll('[data-fw-layer]').forEach((btn) => {
        btn.addEventListener('click', () => {
          xui.activeFwLayer = parseInt(btn.dataset.fwLayer, 10) || 0;
          renderFireworkLayerDetails();
          renderFireworkModuleLayersHighlight();
        });
      });
    }

    $('btnFwAddLayer').disabled = fw.explosions.length >= 7;
    $('btnFwDupLayer').disabled = fw.explosions.length === 0 || fw.explosions.length >= 7;
    $('btnFwDelLayer').disabled = fw.explosions.length === 0;

    renderFireworkLayerDetails();
  }

  function renderFireworkModuleLayersHighlight() {
    $('fwLayersBar').querySelectorAll('[data-fw-layer]').forEach((btn) => {
      btn.classList.toggle('active', parseInt(btn.dataset.fwLayer, 10) === xui.activeFwLayer);
    });
  }

  function renderFireworkLayerDetails() {
    const fw = ctx.getState().firework;
    const ex = fw.explosions[xui.activeFwLayer];
    const hasLayer = Boolean(ex);

    $('fwLayerEditorBody').style.display = hasLayer ? 'flex' : 'none';
    $('fwColorStepBody').style.display = hasLayer ? 'flex' : 'none';
    $('fwColorStepEmpty').style.display = hasLayer ? 'none' : 'block';

    if (!hasLayer) return;

    // Kształty
    const shapeGrid = $('fwShapeGrid');
    shapeGrid.innerHTML = ExtrasEngine.FIREWORK_SHAPES.map((sh) => {
      const lbl = ctx.getLang() === 'en' ? sh.en : (ctx.getLang() === 'es' ? sh.es : sh.pl);
      return `
        <button type="button" class="fw-shape-btn ${ex.shape === sh.id ? 'active' : ''}" data-fw-shape="${sh.id}" data-tip="${ctx.escapeHtml(sh.desc)}">
          <span class="fw-shape-name">${ctx.escapeHtml(lbl)}</span>
        </button>
      `;
    }).join('');

    shapeGrid.querySelectorAll('[data-fw-shape]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ex.shape = btn.dataset.fwShape;
        renderFireworkModule();
        ctx.updateAll();
        launchCurrentShow();
      });
    });

    $('fwFlicker').checked = Boolean(ex.flicker);
    $('fwTrail').checked = Boolean(ex.trail);

    // Palety kolorów głównych i zanikania
    renderFwColorPicker('main', ex.colors, 'fwColorsList', 'fwDyesMain');
    renderFwColorPicker('fade', ex.fadeColors, 'fwFadeList', 'fwDyesFade');
  }

  function renderFwColorPicker(kind, colorArr, listId, dyesId) {
    const listEl = $(listId);
    const dyesEl = $(dyesId);
    const fw = ctx.getState().firework;
    const ex = fw.explosions[xui.activeFwLayer];
    if (!ex) return;

    if (!colorArr.length) {
      listEl.innerHTML = `<span style="font-size:0.74rem;color:var(--text-muted);">${kind === 'main' ? 'Wybierz przynajmniej 1 kolor poniżej.' : 'Brak kolorów zanikania (opcjonalne).'}</span>`;
    } else {
      listEl.innerHTML = colorArr
        .map((hex, i) => `
          <span class="fw-color-chip" style="border-color:${hex};">
            <span class="fw-color-swatch" style="background:${hex};"></span>
            <span>${ctx.escapeHtml(hex.toUpperCase())}</span>
            <button type="button" data-fw-rm-col="${kind}" data-col-idx="${i}" aria-label="Usuń kolor">✕</button>
          </span>
        `)
        .join('');

      listEl.querySelectorAll('[data-fw-rm-col]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = parseInt(btn.dataset.colIdx, 10);
          if (kind === 'main' && ex.colors.length <= 1) {
            ctx.showToast('Ładunek musi mieć przynajmniej 1 kolor główny.');
            return;
          }
          colorArr.splice(idx, 1);
          renderFireworkModule();
          ctx.updateAll();
          launchCurrentShow();
        });
      });
    }

    dyesEl.innerHTML = ExtrasEngine.FIREWORK_DYES.map((d) => {
      const isSelected = colorArr.includes(d.hex);
      return `<button type="button" class="mc-swatch ${isSelected ? 'active' : ''}" data-fw-dye="${d.hex}" style="background:${d.hex};" data-tip="${ctx.escapeHtml(d.name)} (${d.hex})"></button>`;
    }).join('');

    dyesEl.querySelectorAll('[data-fw-dye]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const hex = btn.dataset.fwDye;
        const pos = colorArr.indexOf(hex);
        if (pos !== -1) {
          if (kind === 'main' && colorArr.length <= 1) return;
          colorArr.splice(pos, 1);
        } else if (colorArr.length < 8) {
          colorArr.push(hex);
        } else {
          ctx.showToast('Maksymalnie 8 kolorów na jedną warstwę.');
          return;
        }
        renderFireworkModule();
        ctx.updateAll();
        launchCurrentShow();
      });
    });
  }

  function renderFireworkPreview() {
    const fw = ctx.getState().firework;
    const metaEl = $('fwPreviewMeta');
    const layers = fw.explosions || [];
    const pills = [
      `<span class="header-stat-pill">Moc lotu: ${fw.flight || 1}</span>`,
      `<span class="header-stat-pill">Ładunki: ${layers.length}</span>`
    ];
    if (layers.some((l) => l.trail)) pills.push(`<span class="header-stat-pill">Smuga</span>`);
    if (layers.some((l) => l.flicker)) pills.push(`<span class="header-stat-pill">Migotanie</span>`);
    metaEl.innerHTML = pills.join('');

    $('btnFwAutoToggle').textContent = xui.fwAutoPlay ? 'Auto: WŁ' : 'Auto: WYŁ';
    $('btnFwSalvoToggle').textContent = xui.fwSalvoMode ? 'Tryb: Salwa 3x' : 'Tryb: 1 rakieta';
  }

  /* ------------------------------------------------------------------------
     6. EDYTOR 2: HOLOGRAMY (text_display / armor_stand)
     ------------------------------------------------------------------------ */
  function renderHologramModule() {
    const h = ctx.getState().hologram;
    if (!h.lines || !h.lines.length) h.lines = [[CoreEngine.createDefaultSegment({ text: '' })]];
    if (xui.activeHoloLine >= h.lines.length) xui.activeHoloLine = h.lines.length - 1;
    if (xui.activeHoloLine < 0) xui.activeHoloLine = 0;

    $('holoEngineSeg').querySelectorAll('[data-holo-engine]').forEach((b) => {
      b.classList.toggle('active', b.dataset.holoEngine === h.engine);
    });

    const isDisplay = h.engine !== 'armor_stand';
    $('holoDisplayOptions').style.display = isDisplay ? 'flex' : 'none';
    $('holoCoords').value = h.coords || '~ ~2 ~';

    $('holoBillboard').innerHTML = ExtrasEngine.HOLOGRAM_BILLBOARDS.map(
      (b) => `<option value="${b.id}" ${h.billboard === b.id ? 'selected' : ''}>${ctx.escapeHtml(ctx.getLang() === 'en' ? b.en : b.pl)}</option>`
    ).join('');
    $('holoAlignment').innerHTML = ExtrasEngine.HOLOGRAM_ALIGNMENTS.map(
      (a) => `<option value="${a.id}" ${h.alignment === a.id ? 'selected' : ''}>${ctx.escapeHtml(ctx.getLang() === 'en' ? a.en : a.pl)}</option>`
    ).join('');

    $('holoScale').value = String(h.scale ?? 1);
    $('holoScaleVal').textContent = `${Number(h.scale ?? 1).toFixed(1)}×`;
    $('holoLineWidth').value = String(h.lineWidth ?? 220);
    $('holoBgColor').value = CoreEngine.normalizeHex(h.bgColor || '#000000');
    $('holoBgAlpha').value = String(h.bgAlpha ?? 40);
    $('holoBgAlphaVal').textContent = `${h.bgAlpha ?? 40}%`;
    $('holoShadow').checked = Boolean(h.shadow);
    $('holoSeeThrough').checked = Boolean(h.seeThrough);
    $('holoFixedRotWrap').style.display = isDisplay && h.billboard === 'fixed' ? 'grid' : 'none';
    $('holoYaw').value = String(h.yaw ?? 0);
    $('holoPitch').value = String(h.pitch ?? 0);

    // Lista linii hologramu
    $('holoLineCountBadge').textContent = `${h.lines.length} linii`;
    const listEl = $('holoLinesList');
    listEl.innerHTML = h.lines
      .map((line, i) => {
        const htmlPrev = ctx.renderSegmentsHtml(line, {
          fallbackColor: '#ffffff',
          emptyHtml: '<span style="color:var(--text-muted);">(pusta linia)</span>'
        });
        return `
          <div class="lore-row ${i === xui.activeHoloLine ? 'active' : ''}" data-holo-pick="${i}">
            <span class="lore-line-num">#${i + 1}</span>
            <span class="lore-line-preview mc-font">${htmlPrev}</span>
            <div style="display:flex;gap:4px;">
              <button type="button" class="btn-link-subtle" data-holo-move="${i}" data-dir="-1" ${i === 0 ? 'disabled style="opacity:0.35;"' : ''}>▲</button>
              <button type="button" class="btn-link-subtle" data-holo-move="${i}" data-dir="1" ${i >= h.lines.length - 1 ? 'disabled style="opacity:0.35;"' : ''}>▼</button>
              <button type="button" class="btn-link-subtle" style="color:#fca5a5;" data-holo-del="${i}" ${h.lines.length <= 1 ? 'disabled style="opacity:0.35;"' : ''}>✕</button>
            </div>
          </div>
        `;
      })
      .join('');

    listEl.querySelectorAll('[data-holo-pick]').forEach((row) => {
      row.addEventListener('click', (e) => {
        if (e.target.closest('button')) return;
        xui.activeHoloLine = parseInt(row.dataset.holoPick, 10) || 0;
        ctx.getUi().rteSegIdx.holoLine = 0;
        renderHologramModule();
      });
    });

    listEl.querySelectorAll('[data-holo-move]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const idx = parseInt(btn.dataset.holoMove, 10);
        const dir = parseInt(btn.dataset.dir, 10);
        const target = idx + dir;
        if (target < 0 || target >= h.lines.length) return;
        [h.lines[idx], h.lines[target]] = [h.lines[target], h.lines[idx]];
        xui.activeHoloLine = target;
        renderHologramModule();
        ctx.updateAll();
      });
    });

    listEl.querySelectorAll('[data-holo-del]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (h.lines.length <= 1) return;
        h.lines.splice(parseInt(btn.dataset.holoDel, 10), 1);
        xui.activeHoloLine = Math.max(0, xui.activeHoloLine - 1);
        ctx.getUi().rteSegIdx.holoLine = 0;
        renderHologramModule();
        ctx.updateAll();
      });
    });

    ctx.renderRichTextEditor({
      key: 'holoLine',
      containerId: 'rteHoloLine',
      getSegments: () => ctx.getState().hologram.lines[xui.activeHoloLine],
      allowClick: false,
      allowHover: false,
      multiline: false,
      onListChange: () => {
        const prev = listEl.querySelector(`[data-holo-pick="${xui.activeHoloLine}"] .lore-line-preview`);
        if (prev && h.lines[xui.activeHoloLine]) {
          prev.innerHTML = ctx.renderSegmentsHtml(h.lines[xui.activeHoloLine], {
            fallbackColor: '#ffffff',
            emptyHtml: '<span style="color:var(--text-muted);">(pusta linia)</span>'
          });
        }
      }
    });
  }

  function renderHologramPreview() {
    const h = ctx.getState().hologram;
    const box = $('prevHoloBox');
    const isDisplay = h.engine !== 'armor_stand';
    const rgb = ExtrasEngine.hexToRgb(h.bgColor || '#000000');
    const alpha = isDisplay ? (Number(h.bgAlpha ?? 40) / 100) : 0.35;

    box.style.background = `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${alpha.toFixed(2)})`;
    box.style.textAlign = isDisplay ? (h.alignment || 'center') : 'center';
    box.style.fontSize = `${Math.max(0.75, Math.min(1.45, 0.92 * Math.sqrt(Number(h.scale) || 1))).toFixed(2)}rem`;
    box.style.textShadow = h.shadow || !isDisplay ? '2px 2px 0 rgba(0,0,0,0.85)' : 'none';
    box.style.opacity = h.seeThrough ? '0.92' : '1';

    const renderedLines = (h.lines || []).map((line) =>
      `<div class="mc-holo-line">${ctx.renderSegmentsHtml(line, { fallbackColor: '#ffffff', emptyHtml: '&nbsp;' })}</div>`
    );
    box.innerHTML = renderedLines.join('');

    const pills = [
      `<span class="header-stat-pill">${isDisplay ? 'text_display' : 'armor_stand'}</span>`,
      `<span class="header-stat-pill">${isDisplay ? `Skala ${Number(h.scale || 1).toFixed(1)}×` : `${(h.lines || []).length} bytów`}</span>`
    ];
    if (isDisplay) pills.push(`<span class="header-stat-pill">${ctx.escapeHtml(h.billboard || 'center')}</span>`);
    if (isDisplay && h.seeThrough) pills.push(`<span class="header-stat-pill">Przez ściany</span>`);
    $('prevHoloMeta').innerHTML = pills.join('');
  }

  /* ------------------------------------------------------------------------
     7. EDYTOR 3: MOBY I BOSSOWIE (/summon)
     ------------------------------------------------------------------------ */
  function renderMobModule() {
    const m = ctx.getState().mob;
    const mobMeta = ExtrasEngine.MOBS.find((x) => x.id === m.mobId) || ExtrasEngine.MOBS[0];

    $('mobCoords').value = m.coords || '~ ~1 ~';
    $('mobSelectedBadge').textContent = m.mobId;
    $('mobNameVisible').checked = Boolean(m.nameVisible);

    // Opcje specjalne moba (Creeper / Slime)
    const isCreeper = m.mobId === 'creeper';
    const isSlime = m.mobId === 'slime' || m.mobId === 'magma_cube';
    $('mobSpecialWrap').style.display = (isCreeper || isSlime) ? 'flex' : 'none';
    $('mobPoweredCreeperWrap').style.display = isCreeper ? 'inline-flex' : 'none';
    $('mobSlimeSizeWrap').style.display = isSlime ? 'flex' : 'none';
    $('mobPoweredCreeper').checked = Boolean(m.poweredCreeper);
    $('mobSlimeSize').value = String(m.slimeSize ?? 4);

    // Kategorie mobów
    const catWrap = $('mobCatPills');
    catWrap.innerHTML = ExtrasEngine.MOB_CATEGORIES.map((c) => {
      const lbl = ctx.getLang() === 'en' ? c.en : c.pl;
      return `<button type="button" class="cat-pill ${xui.mobCat === c.id ? 'active' : ''}" data-mob-cat="${c.id}">${ctx.escapeHtml(lbl)}</button>`;
    }).join('');
    catWrap.querySelectorAll('[data-mob-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        xui.mobCat = btn.dataset.mobCat;
        renderMobModule();
      });
    });

    // Lista mobów
    renderMobGrid();

    // Nazwa moba (RTE)
    ctx.renderRichTextEditor({
      key: 'mobName',
      containerId: 'rteMobName',
      getSegments: () => ctx.getState().mob.nameSegments,
      allowClick: false,
      allowHover: false,
      multiline: false
    });

    // Statystyki (Etap 2)
    $('mobHp').value = m.hp ?? mobMeta.hp;
    $('mobDmg').value = m.dmg ?? mobMeta.dmg;
    $('mobArmor').value = m.armor ?? 0;
    $('mobSpeed').value = m.speed ?? mobMeta.speed;
    $('mobKbRes').value = m.kbRes ?? 0;
    $('mobScale').value = String(m.scale ?? 1);
    $('mobScaleVal').textContent = `${Number(m.scale ?? 1).toFixed(2)}×`;

    // Flagi zachowania
    const flagsGrid = $('mobFlagsGrid');
    flagsGrid.innerHTML = ExtrasEngine.MOB_FLAGS.map((fl) => `
      <label class="check-pill" data-tip="${ctx.escapeHtml(fl.tip)}">
        <input type="checkbox" data-mob-flag="${fl.id}" ${(m.flags || []).includes(fl.id) ? 'checked' : ''} />
        <span>${ctx.escapeHtml(fl.pl)}</span>
      </label>
    `).join('');
    flagsGrid.querySelectorAll('[data-mob-flag]').forEach((cb) => {
      cb.addEventListener('change', () => {
        const fid = cb.dataset.mobFlag;
        if (!m.flags) m.flags = [];
        if (cb.checked) {
          if (!m.flags.includes(fid)) m.flags.push(fid);
        } else {
          m.flags = m.flags.filter((x) => x !== fid);
        }
        ctx.updateAll();
      });
    });

    // Ekwipunek (Etap 3)
    $('mobDropChance').value = String(m.dropChance ?? 8.5);
    $('mobDropChanceVal').textContent = `${m.dropChance ?? 8.5}%`;
    renderMobEquipGrid();

    // Efekty mikstur (Etap 4)
    renderMobEffectsList();
  }

  function renderMobGrid() {
    const m = ctx.getState().mob;
    const grid = $('mobGrid');
    const q = xui.mobSearch.trim().toLowerCase();

    const filtered = ExtrasEngine.MOBS.filter((mb) => {
      if (xui.mobCat !== 'all' && mb.cat !== xui.mobCat) return false;
      if (!q) return true;
      return mb.pl.toLowerCase().includes(q) || mb.id.toLowerCase().includes(q);
    });

    grid.innerHTML = filtered
      .map((mb) => `
        <button type="button" class="mc-item-row ${m.mobId === mb.id ? 'active' : ''}" data-pick-mob="${mb.id}" data-tip="${ctx.escapeHtml(mb.pl)} • Bazowo ${mb.hp} HP, ${mb.dmg} obrażeń">
          <span class="mc-item-icon-box"><span class="mob-color-badge" style="background:${mb.tint};"></span></span>
          <span class="mc-item-row-main">
            <span class="mc-item-row-name">${ctx.escapeHtml(mb.pl)}</span>
            <span class="mc-item-row-id">${mb.id} • ${mb.hp} HP</span>
          </span>
        </button>
      `)
      .join('');

    grid.querySelectorAll('[data-pick-mob]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const meta = ExtrasEngine.MOBS.find((x) => x.id === btn.dataset.pickMob);
        if (!meta) return;
        m.mobId = meta.id;
        m.hp = meta.hp;
        m.dmg = meta.dmg;
        m.speed = meta.speed;
        renderMobModule();
        ctx.updateAll();
      });
    });
  }

  function renderMobEquipGrid() {
    const m = ctx.getState().mob;
    if (!m.equipment) m.equipment = {};
    const grid = $('mobEquipGrid');

    const enchOptsBase = `<option value="">Brak zaklęcia</option>` +
      Data.ENCHANTS.map((e) => `<option value="${e.id}">${ctx.escapeHtml(e.name)}</option>`).join('');

    const itemSuggestions = {
      mainhand: ['netherite_sword', 'diamond_sword', 'iron_sword', 'netherite_axe', 'bow', 'crossbow', 'trident', 'mace'],
      offhand:  ['shield', 'totem_of_undying', 'netherite_sword', 'golden_apple', 'torch'],
      head:     ['netherite_helmet', 'diamond_helmet', 'iron_helmet', 'golden_helmet', 'carved_pumpkin', 'player_head'],
      chest:    ['netherite_chestplate', 'diamond_chestplate', 'iron_chestplate', 'golden_chestplate', 'elytra'],
      legs:     ['netherite_leggings', 'diamond_leggings', 'iron_leggings', 'golden_leggings'],
      feet:     ['netherite_boots', 'diamond_boots', 'iron_boots', 'golden_boots']
    };

    grid.innerHTML = ExtrasEngine.MOB_EQUIP_SLOTS.map((sl) => {
      const cur = m.equipment[sl.id] || { id: '', enchantId: '', enchantLvl: 0 };
      m.equipment[sl.id] = cur;
      const listId = `mobEqList_${sl.id}`;
      const datalist = `<datalist id="${listId}">${(itemSuggestions[sl.id] || []).map((id) => `<option value="${id}"></option>`).join('')}</datalist>`;
      const iconHtml = cur.id ? Data.getItemIconSvg(cur.id, 18) : '<span style="font-size:0.7rem;color:var(--text-muted);">—</span>';

      return `
        <div class="mob-equip-card" data-mob-slot="${sl.id}">
          <div class="mob-equip-head">
            <span class="mc-item-icon-box" style="width:28px;height:28px;">${iconHtml}</span>
            <span class="mob-equip-title">${ctx.escapeHtml(sl.pl)}</span>
          </div>
          <input class="text-input" type="text" list="${listId}" data-eq-field="id" value="${ctx.escapeHtml(cur.id || '')}" placeholder="np. ${(itemSuggestions[sl.id] || [''])[0]}" autocomplete="off" />
          ${datalist}
          <div class="mob-equip-ench-row">
            <select class="select-input" data-eq-field="enchantId">${enchOptsBase.replace(`value="${cur.enchantId}"`, `value="${cur.enchantId}" selected`)}</select>
            <input class="num-input" style="max-width:64px;" type="number" min="0" max="255" data-eq-field="enchantLvl" value="${cur.enchantLvl || 0}" placeholder="Poz." />
          </div>
        </div>
      `;
    }).join('');

    grid.querySelectorAll('.mob-equip-card').forEach((card) => {
      const slot = card.dataset.mobSlot;
      card.querySelectorAll('[data-eq-field]').forEach((el) => {
        const ev = el.tagName === 'SELECT' ? 'change' : 'input';
        el.addEventListener(ev, () => {
          const f = el.dataset.eqField;
          if (f === 'enchantLvl') {
            m.equipment[slot][f] = Math.max(0, Math.min(255, parseInt(el.value, 10) || 0));
          } else {
            m.equipment[slot][f] = el.value.trim();
            if (f === 'enchantId' && el.value && !m.equipment[slot].enchantLvl) {
              m.equipment[slot].enchantLvl = 1;
              const lvlEl = card.querySelector('[data-eq-field="enchantLvl"]');
              if (lvlEl) lvlEl.value = '1';
            }
          }
          if (f === 'id') {
            const box = card.querySelector('.mc-item-icon-box');
            if (box) box.innerHTML = m.equipment[slot].id ? Data.getItemIconSvg(m.equipment[slot].id, 18) : '<span style="font-size:0.7rem;color:var(--text-muted);">—</span>';
          }
          ctx.updateAll();
        });
      });
    });
  }

  function renderMobEffectsList() {
    const m = ctx.getState().mob;
    const list = $('mobEffectsList');
    const effects = m.effects || [];

    if (!effects.length) {
      list.innerHTML = `<div style="font-size:0.76rem;color:var(--text-muted);padding:4px 2px;">Brak efektów mikstur na mobie. Kliknij „+ Dodaj efekt”.</div>`;
      return;
    }

    list.innerHTML = effects
      .map((ef, idx) => {
        const opts = ExtrasEngine.MOB_EFFECTS.map(
          (me) => `<option value="${me.id}" ${ef.id === me.id ? 'selected' : ''}>${ctx.escapeHtml(me.pl)}</option>`
        ).join('');
        return `
          <div class="mob-effect-row" data-ef-idx="${idx}">
            <select class="select-input" data-ef-field="id">${opts}</select>
            <input class="num-input" type="number" min="1" max="255" data-ef-field="level" value="${ef.level || 1}" title="Poziom efektu" />
            <label class="check-pill" style="padding:5px 8px;">
              <input type="checkbox" data-ef-field="infinite" ${ef.infinite ? 'checked' : ''} />
              <span>∞</span>
            </label>
            <input class="num-input" type="number" min="1" max="99999" data-ef-field="seconds" value="${ef.seconds || 600}" ${ef.infinite ? 'disabled style="opacity:0.4;"' : ''} placeholder="sek." />
            <label class="check-pill" style="padding:5px 8px;" data-tip="Ukrywa bąbelki cząsteczek wokół moba.">
              <input type="checkbox" data-ef-field="hideParticles" ${ef.hideParticles ? 'checked' : ''} />
              <span>Ukryj</span>
            </label>
            <button type="button" class="btn-danger" style="padding:6px 9px;" data-ef-del="${idx}">✕</button>
          </div>
        `;
      })
      .join('');

    list.querySelectorAll('.mob-effect-row').forEach((row) => {
      const idx = parseInt(row.dataset.efIdx, 10);
      row.querySelectorAll('[data-ef-field]').forEach((el) => {
        const ev = (el.tagName === 'SELECT' || el.type === 'checkbox') ? 'change' : 'input';
        el.addEventListener(ev, () => {
          const f = el.dataset.efField;
          if (el.type === 'checkbox') {
            effects[idx][f] = el.checked;
            if (f === 'infinite') renderMobEffectsList();
          } else if (f === 'level' || f === 'seconds') {
            effects[idx][f] = Math.max(1, parseInt(el.value, 10) || 1);
          } else {
            effects[idx][f] = el.value;
          }
          ctx.updateAll();
        });
      });
    });

    list.querySelectorAll('[data-ef-del]').forEach((btn) => {
      btn.addEventListener('click', () => {
        effects.splice(parseInt(btn.dataset.efDel, 10), 1);
        renderMobEffectsList();
        ctx.updateAll();
      });
    });
  }

  function renderMobPreview() {
    const m = ctx.getState().mob;
    const meta = ExtrasEngine.MOBS.find((x) => x.id === m.mobId) || ExtrasEngine.MOBS[0];

    const hasName = CoreEngine.hasAnyContent(m.nameSegments);
    $('prevMobName').innerHTML = hasName
      ? ctx.renderSegmentsHtml(m.nameSegments, { fallbackColor: '#ffffff' })
      : `<span style="color:#f3f4f6;">${ctx.escapeHtml(meta.pl)}</span>`;

    $('prevMobAvatar').style.background = `radial-gradient(circle at 35% 30%, ${meta.tint}, #0f121a 85%)`;
    $('prevMobAvatar').style.borderColor = meta.tint;
    $('prevMobTypeId').textContent = `minecraft:${m.mobId}`;

    const hp = Math.max(1, Number(m.hp) || meta.hp);
    $('prevMobHpText').textContent = `${hp} HP (${Math.round(hp / 2)} ❤)`;
    const hpPct = Math.min(100, Math.max(12, Math.round((Math.log10(hp + 1) / 3) * 100)));
    $('prevMobHpFill').style.width = `${hpPct}%`;

    $('prevMobStats').innerHTML = `
      <div class="mob-stat-box"><span>ATK</span><strong>${m.dmg ?? meta.dmg}</strong></div>
      <div class="mob-stat-box"><span>ARM</span><strong>${m.armor ?? 0}</strong></div>
      <div class="mob-stat-box"><span>SPD</span><strong>${m.speed ?? meta.speed}</strong></div>
      <div class="mob-stat-box"><span>SKALA</span><strong>${Number(m.scale || 1).toFixed(2)}×</strong></div>
    `;

    // Podgląd 6 slotów ekwipunku
    const eq = m.equipment || {};
    $('prevMobEquip').innerHTML = ExtrasEngine.MOB_EQUIP_SLOTS.map((sl) => {
      const it = eq[sl.id];
      const hasIt = it && it.id;
      const hasEnch = hasIt && it.enchantId && Number(it.enchantLvl) > 0;
      const iconHtml = hasIt ? Data.getItemIconSvg(it.id, 20) : `<span style="font-size:0.62rem;color:var(--text-muted);">${sl.pl.slice(0, 3)}</span>`;
      return `
        <div class="mob-prev-slot ${hasIt ? 'filled' : ''} ${hasEnch ? 'enchanted' : ''}" data-tip="${ctx.escapeHtml(sl.pl)}: ${hasIt ? ctx.escapeHtml(it.id) : 'pusty'}">
          ${iconHtml}
        </div>
      `;
    }).join('');

    // Flagi i efekty
    const badges = [];
    (m.flags || []).forEach((f) => badges.push(`<span class="header-stat-pill">${ctx.escapeHtml(f)}</span>`));
    if (m.mobId === 'creeper' && m.poweredCreeper) badges.push(`<span class="header-stat-pill" style="color:#38bdf8;">Powered</span>`);
    (m.effects || []).forEach((ef) => {
      const em = ExtrasEngine.MOB_EFFECTS.find((x) => x.id === ef.id);
      badges.push(`<span class="header-stat-pill" style="border-color:${em ? em.color : 'var(--border)'};">${ctx.escapeHtml(em ? em.pl.split(' ')[0] : ef.id)} ${Data.toRoman(ef.level || 1)}</span>`);
    });
    $('prevMobBadges').innerHTML = badges.join('');
  }

  /* ------------------------------------------------------------------------
     8. EDYTOR 4: KALKULATOR PORTALI NETHERU, CHUNKÓW I PODRÓŻY
     ------------------------------------------------------------------------ */
  function renderCalcModule() {
    const c = ctx.getState().calc;

    $('calcSourceSeg').querySelectorAll('[data-calc-src]').forEach((b) => {
      b.classList.toggle('active', b.dataset.calcSrc === c.source);
    });

    $('calcX').value = c.x;
    $('calcY').value = c.y;
    $('calcZ').value = c.z;
    $('calcAX').value = c.ax;
    $('calcAY').value = c.ay;
    $('calcAZ').value = c.az;
    $('calcBX').value = c.bx;
    $('calcBY').value = c.by;
    $('calcBZ').value = c.bz;

    updateCalcResults();
  }

  function updateCalcResults() {
    const c = ctx.getState().calc;
    const res = ExtrasEngine.calculatePortalAndChunk(c);
    const dist = ExtrasEngine.calculateDistance(
      { x: c.ax, y: c.ay, z: c.az },
      { x: c.bx, y: c.by, z: c.bz }
    );

    const owStr = `${res.overworld.x} ${res.overworld.y} ${res.overworld.z}`;
    const neStr = `${res.nether.x} ${res.nether.y} ${res.nether.z}`;

    $('calcPortalResult').innerHTML = `
      <div class="calc-dim-card is-ow">
        <div class="calc-dim-head">
          <span>OVERWORLD (Świat główny)</span>
          <button type="button" class="btn-link-subtle" data-calc-copy="${ctx.escapeHtml(owStr)}">Kopiuj XYZ</button>
        </div>
        <div class="calc-dim-coords">X: <strong>${res.overworld.x}</strong> • Y: <strong>${res.overworld.y}</strong> • Z: <strong>${res.overworld.z}</strong></div>
      </div>
      <div class="calc-dim-card is-ne">
        <div class="calc-dim-head">
          <span>THE NETHER (×1/8)</span>
          <button type="button" class="btn-link-subtle" data-calc-copy="${ctx.escapeHtml(neStr)}">Kopiuj XYZ</button>
        </div>
        <div class="calc-dim-coords">X: <strong>${res.nether.x}</strong> • Y: <strong>${res.nether.y}</strong> • Z: <strong>${res.nether.z}</strong></div>
      </div>
    `;

    $('calcChunkResult').innerHTML = `
      <div class="calc-stat-grid">
        <div class="calc-stat-tile"><span>Chunk (X, Z)</span><strong>${res.chunk.x}, ${res.chunk.z}</strong></div>
        <div class="calc-stat-tile"><span>Pozycja w chunku</span><strong>${res.chunk.inX}, ${res.chunk.inZ} (0–15)</strong></div>
        <div class="calc-stat-tile"><span>Granice chunka X</span><strong>${res.chunk.minX} … ${res.chunk.maxX}</strong></div>
        <div class="calc-stat-tile"><span>Granice chunka Z</span><strong>${res.chunk.minZ} … ${res.chunk.maxZ}</strong></div>
        <div class="calc-stat-tile"><span>Region (X, Z)</span><strong>${res.region.x}, ${res.region.z}</strong></div>
        <div class="calc-stat-tile"><span>Plik regionu</span><strong>${res.region.file}</strong></div>
      </div>
    `;

    $('calcPortalResult').querySelectorAll('[data-calc-copy]').forEach((btn) => {
      btn.addEventListener('click', () => ctx.copyText(btn.dataset.calcCopy, 'Skopiowano współrzędne!'));
    });

    // Dystans i tabela czasów podróży
    const rowsHtml = dist.times
      .map((t) => `
        <tr>
          <td>${ctx.escapeHtml(t.pl)}</td>
          <td><strong>${ctx.escapeHtml(t.overworldText)}</strong></td>
          <td style="color:#fca5a5;">${ctx.escapeHtml(t.netherText)}</td>
        </tr>
      `)
      .join('');

    $('calcDistResult').innerHTML = `
      <div class="calc-stat-grid" style="margin-bottom:10px;">
        <div class="calc-stat-tile"><span>Dystans 2D (poziomy)</span><strong>${dist.dist2D} bl.</strong></div>
        <div class="calc-stat-tile"><span>Dystans 3D (z Y)</span><strong>${dist.dist3D} bl.</strong></div>
        <div class="calc-stat-tile"><span>Skrót w Netherze (/8)</span><strong style="color:#fca5a5;">${dist.netherDist2D} bl.</strong></div>
      </div>
      <div class="calc-table-wrap">
        <table class="calc-table">
          <thead>
            <tr><th>Środek transportu</th><th>Overworld</th><th>Przez Nether</th></tr>
          </thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      </div>
    `;
  }

  function renderCalcPreview() {
    const c = ctx.getState().calc;
    const res = ExtrasEngine.calculatePortalAndChunk(c);

    // Rysowanie siatki chunka 16x16 na Canvas
    const canvas = $('calcChunkCanvas');
    if (canvas) {
      const size = 224;
      const dpr = Math.min(global.devicePixelRatio || 1, 2);
      canvas.width = size * dpr;
      canvas.height = size * dpr;
      const g = canvas.getContext('2d');
      g.setTransform(dpr, 0, 0, dpr, 0, 0);

      const pad = 20;
      const gridPx = size - pad * 2;
      const cell = gridPx / 16;

      g.fillStyle = '#0b0e17';
      g.fillRect(0, 0, size, size);

      // Siatka 16x16
      for (let ix = 0; ix < 16; ix++) {
        for (let iz = 0; iz < 16; iz++) {
          const isBlock = ix === res.chunk.inX && iz === res.chunk.inZ;
          const isAxis = ix === res.chunk.inX || iz === res.chunk.inZ;
          g.fillStyle = isBlock
            ? (c.source === 'nether' ? '#ef4444' : '#10b981')
            : isAxis
            ? 'rgba(56, 189, 248, 0.14)'
            : ((ix + iz) % 2 === 0 ? '#141926' : '#111622');
          g.fillRect(pad + ix * cell, pad + iz * cell, cell - 0.8, cell - 0.8);
        }
      }

      // Ramka chunka
      g.strokeStyle = 'rgba(56, 189, 248, 0.65)';
      g.lineWidth = 1.5;
      g.strokeRect(pad, pad, gridPx, gridPx);

      // Kierunki świata
      g.fillStyle = '#94a3b8';
      g.font = '700 10px JetBrains Mono, monospace';
      g.textAlign = 'center';
      g.fillText('N (-Z)', size / 2, 13);
      g.fillText('S (+Z)', size / 2, size - 5);
      g.textAlign = 'left';
      g.fillText('W', 4, size / 2 + 3);
      g.textAlign = 'right';
      g.fillText('E', size - 4, size / 2 + 3);
    }

    $('prevCalcPortalSummary').innerHTML = `
      <div class="calc-prev-row"><span>Overworld</span><strong>${res.overworld.x}, ${res.overworld.y}, ${res.overworld.z}</strong></div>
      <div class="calc-prev-row is-ne"><span>Nether</span><strong>${res.nether.x}, ${res.nether.y}, ${res.nether.z}</strong></div>
    `;
    $('prevCalcMeta').innerHTML = `
      <span class="header-stat-pill">Chunk ${res.chunk.x}, ${res.chunk.z}</span>
      <span class="header-stat-pill">${res.region.file}</span>
    `;
  }

  /* ------------------------------------------------------------------------
     9. PODPIĘCIE ZDARZEŃ I PUBLICZNE API DLA APP.JS
     ------------------------------------------------------------------------ */
  function bindEvents() {
    // --- FAJERWERKI ---
    $('fwTarget').addEventListener('input', (e) => { ctx.getState().firework.target = e.target.value; ctx.updateAll(); });
    $('fwCount').addEventListener('input', (e) => { ctx.getState().firework.count = Math.max(1, parseInt(e.target.value, 10) || 1); ctx.updateAll(); });
    $('fwFlight').addEventListener('input', (e) => {
      const val = Math.max(1, Math.min(3, parseInt(e.target.value, 10) || 1));
      ctx.getState().firework.flight = val;
      $('fwFlightLabel').textContent = `${val} (${(val * 0.5).toFixed(1)} s lotu)`;
      ctx.updateAll();
      launchCurrentShow();
    });

    $('btnFwAddLayer').addEventListener('click', () => {
      const fw = ctx.getState().firework;
      if (fw.explosions.length >= 7) return;
      const palette = ['#38bdf8', '#f472b6', '#4ade80', '#fbbf24', '#c084fc', '#ef4444'];
      fw.explosions.push({
        shape: 'small_ball',
        colors: [palette[fw.explosions.length % palette.length]],
        fadeColors: [],
        flicker: false,
        trail: false
      });
      xui.activeFwLayer = fw.explosions.length - 1;
      renderFireworkModule();
      ctx.updateAll();
      launchCurrentShow();
    });

    $('btnFwDupLayer').addEventListener('click', () => {
      const fw = ctx.getState().firework;
      if (!fw.explosions.length || fw.explosions.length >= 7) return;
      fw.explosions.splice(xui.activeFwLayer + 1, 0, JSON.parse(JSON.stringify(fw.explosions[xui.activeFwLayer])));
      xui.activeFwLayer++;
      renderFireworkModule();
      ctx.updateAll();
      launchCurrentShow();
    });

    $('btnFwDelLayer').addEventListener('click', () => {
      const fw = ctx.getState().firework;
      if (!fw.explosions.length) return;
      fw.explosions.splice(xui.activeFwLayer, 1);
      xui.activeFwLayer = Math.max(0, xui.activeFwLayer - 1);
      renderFireworkModule();
      ctx.updateAll();
    });

    $('fwFlicker').addEventListener('change', (e) => {
      const ex = ctx.getState().firework.explosions[xui.activeFwLayer];
      if (!ex) return;
      ex.flicker = e.target.checked;
      ctx.updateAll();
      launchCurrentShow();
    });

    $('fwTrail').addEventListener('change', (e) => {
      const ex = ctx.getState().firework.explosions[xui.activeFwLayer];
      if (!ex) return;
      ex.trail = e.target.checked;
      ctx.updateAll();
      launchCurrentShow();
    });

    $('btnFwAddHexMain').addEventListener('click', () => {
      const ex = ctx.getState().firework.explosions[xui.activeFwLayer];
      if (!ex || ex.colors.length >= 8) return;
      const hex = CoreEngine.normalizeHex($('fwHexMain').value);
      if (!ex.colors.includes(hex)) ex.colors.push(hex);
      renderFireworkModule();
      ctx.updateAll();
      launchCurrentShow();
    });

    $('btnFwAddHexFade').addEventListener('click', () => {
      const ex = ctx.getState().firework.explosions[xui.activeFwLayer];
      if (!ex || ex.fadeColors.length >= 8) return;
      const hex = CoreEngine.normalizeHex($('fwHexFade').value);
      if (!ex.fadeColors.includes(hex)) ex.fadeColors.push(hex);
      renderFireworkModule();
      ctx.updateAll();
      launchCurrentShow();
    });

    $('btnFwLaunchNow').addEventListener('click', launchCurrentShow);
    $('btnFwAutoToggle').addEventListener('click', () => {
      xui.fwAutoPlay = !xui.fwAutoPlay;
      renderFireworkPreview();
    });
    $('btnFwSalvoToggle').addEventListener('click', () => {
      xui.fwSalvoMode = !xui.fwSalvoMode;
      renderFireworkPreview();
      launchCurrentShow();
    });

    // --- HOLOGRAMY ---
    $('holoEngineSeg').querySelectorAll('[data-holo-engine]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ctx.getState().hologram.engine = btn.dataset.holoEngine;
        renderHologramModule();
        ctx.updateAll();
      });
    });
    $('holoCoords').addEventListener('input', (e) => { ctx.getState().hologram.coords = e.target.value; ctx.updateAll(); });
    $('holoBillboard').addEventListener('change', (e) => {
      ctx.getState().hologram.billboard = e.target.value;
      $('holoFixedRotWrap').style.display = e.target.value === 'fixed' ? 'grid' : 'none';
      ctx.updateAll();
    });
    $('holoAlignment').addEventListener('change', (e) => { ctx.getState().hologram.alignment = e.target.value; ctx.updateAll(); });
    $('holoScale').addEventListener('input', (e) => {
      const v = Number(e.target.value) || 1;
      ctx.getState().hologram.scale = v;
      $('holoScaleVal').textContent = `${v.toFixed(1)}×`;
      ctx.updateAll();
    });
    $('holoLineWidth').addEventListener('input', (e) => { ctx.getState().hologram.lineWidth = parseInt(e.target.value, 10) || 220; ctx.updateAll(); });
    $('holoBgColor').addEventListener('input', (e) => { ctx.getState().hologram.bgColor = e.target.value; ctx.updateAll(); });
    $('holoBgAlpha').addEventListener('input', (e) => {
      const v = parseInt(e.target.value, 10) || 0;
      ctx.getState().hologram.bgAlpha = v;
      $('holoBgAlphaVal').textContent = `${v}%`;
      ctx.updateAll();
    });
    $('holoShadow').addEventListener('change', (e) => { ctx.getState().hologram.shadow = e.target.checked; ctx.updateAll(); });
    $('holoSeeThrough').addEventListener('change', (e) => { ctx.getState().hologram.seeThrough = e.target.checked; ctx.updateAll(); });
    $('holoYaw').addEventListener('input', (e) => { ctx.getState().hologram.yaw = Number(e.target.value) || 0; ctx.updateAll(); });
    $('holoPitch').addEventListener('input', (e) => { ctx.getState().hologram.pitch = Number(e.target.value) || 0; ctx.updateAll(); });

    $('btnHoloAddLine').addEventListener('click', () => {
      const h = ctx.getState().hologram;
      h.lines.push([CoreEngine.createDefaultSegment({ text: '', colorMode: 'mc', color: 'white' })]);
      xui.activeHoloLine = h.lines.length - 1;
      ctx.getUi().rteSegIdx.holoLine = 0;
      renderHologramModule();
      ctx.updateAll();
    });

    $('btnHoloCopyKill').addEventListener('click', () => {
      const isDisplay = ctx.getState().hologram.engine !== 'armor_stand';
      const cmd = isDisplay
        ? '/kill @e[type=minecraft:text_display,sort=nearest,limit=1]'
        : '/kill @e[type=minecraft:armor_stand,distance=..3]';
      ctx.copyText(cmd, 'Skopiowano komendę usuwania hologramu!');
    });

    // --- MOBY I BOSSOWIE ---
    $('mobCoords').addEventListener('input', (e) => { ctx.getState().mob.coords = e.target.value; ctx.updateAll(); });
    $('mobSearch').addEventListener('input', (e) => { xui.mobSearch = e.target.value; renderMobGrid(); });
    $('mobNameVisible').addEventListener('change', (e) => { ctx.getState().mob.nameVisible = e.target.checked; ctx.updateAll(); });
    $('mobPoweredCreeper').addEventListener('change', (e) => { ctx.getState().mob.poweredCreeper = e.target.checked; ctx.updateAll(); });
    $('mobSlimeSize').addEventListener('input', (e) => { ctx.getState().mob.slimeSize = parseInt(e.target.value, 10) || 2; ctx.updateAll(); });

    $('mobHp').addEventListener('input', (e) => { ctx.getState().mob.hp = Number(e.target.value) || 20; ctx.updateAll(); });
    $('mobDmg').addEventListener('input', (e) => { ctx.getState().mob.dmg = Number(e.target.value) || 0; ctx.updateAll(); });
    $('mobArmor').addEventListener('input', (e) => { ctx.getState().mob.armor = Number(e.target.value) || 0; ctx.updateAll(); });
    $('mobSpeed').addEventListener('input', (e) => { ctx.getState().mob.speed = Number(e.target.value) || 0.23; ctx.updateAll(); });
    $('mobKbRes').addEventListener('input', (e) => { ctx.getState().mob.kbRes = Number(e.target.value) || 0; ctx.updateAll(); });
    $('mobScale').addEventListener('input', (e) => {
      const v = Number(e.target.value) || 1;
      ctx.getState().mob.scale = v;
      $('mobScaleVal').textContent = `${v.toFixed(2)}×`;
      ctx.updateAll();
    });

    $('mobPresetMiniBoss').addEventListener('click', () => {
      const m = ctx.getState().mob;
      m.hp = 150; m.dmg = 12; m.armor = 10; m.kbRes = 0.5; m.scale = 1.25;
      m.flags = ['PersistenceRequired', 'Glowing'];
      renderMobModule(); ctx.updateAll();
      ctx.showToast('Zastosowano profil: Mini-Boss');
    });
    $('mobPresetRaidBoss').addEventListener('click', () => {
      const m = ctx.getState().mob;
      m.hp = 600; m.dmg = 22; m.armor = 20; m.kbRes = 1; m.scale = 1.85;
      m.flags = ['PersistenceRequired', 'Glowing'];
      renderMobModule(); ctx.updateAll();
      ctx.showToast('Zastosowano profil: Raid Boss');
    });
    $('mobPresetStatue').addEventListener('click', () => {
      const m = ctx.getState().mob;
      m.flags = ['PersistenceRequired', 'NoAI', 'Invulnerable', 'Silent'];
      renderMobModule(); ctx.updateAll();
      ctx.showToast('Zastosowano profil: Posąg / NPC (NoAI + Nieśmiertelny)');
    });

    $('mobDropChance').addEventListener('input', (e) => {
      const v = Number(e.target.value) || 0;
      ctx.getState().mob.dropChance = v;
      $('mobDropChanceVal').textContent = `${v}%`;
      ctx.updateAll();
    });

    $('btnMobKitNetherite').addEventListener('click', () => {
      ctx.getState().mob.equipment = {
        mainhand: { id: 'netherite_sword', enchantId: 'sharpness', enchantLvl: 5 },
        offhand:  { id: 'shield', enchantId: '', enchantLvl: 0 },
        head:     { id: 'netherite_helmet', enchantId: 'protection', enchantLvl: 4 },
        chest:    { id: 'netherite_chestplate', enchantId: 'protection', enchantLvl: 4 },
        legs:     { id: 'netherite_leggings', enchantId: 'protection', enchantLvl: 4 },
        feet:     { id: 'netherite_boots', enchantId: 'protection', enchantLvl: 4 }
      };
      renderMobEquipGrid(); ctx.updateAll();
    });
    $('btnMobKitDiamond').addEventListener('click', () => {
      ctx.getState().mob.equipment = {
        mainhand: { id: 'diamond_axe', enchantId: 'sharpness', enchantLvl: 3 },
        offhand:  { id: 'totem_of_undying', enchantId: '', enchantLvl: 0 },
        head:     { id: 'diamond_helmet', enchantId: 'protection', enchantLvl: 3 },
        chest:    { id: 'diamond_chestplate', enchantId: 'protection', enchantLvl: 3 },
        legs:     { id: 'diamond_leggings', enchantId: '', enchantLvl: 0 },
        feet:     { id: 'diamond_boots', enchantId: '', enchantLvl: 0 }
      };
      renderMobEquipGrid(); ctx.updateAll();
    });
    $('btnMobKitArcher').addEventListener('click', () => {
      ctx.getState().mob.equipment = {
        mainhand: { id: 'bow', enchantId: 'power', enchantLvl: 5 },
        offhand:  { id: '', enchantId: '', enchantLvl: 0 },
        head:     { id: 'chainmail_helmet', enchantId: 'projectile_protection', enchantLvl: 4 },
        chest:    { id: 'chainmail_chestplate', enchantId: '', enchantLvl: 0 },
        legs:     { id: '', enchantId: '', enchantLvl: 0 },
        feet:     { id: 'leather_boots', enchantId: '', enchantLvl: 0 }
      };
      renderMobEquipGrid(); ctx.updateAll();
    });
    $('btnMobKitClear').addEventListener('click', () => {
      ctx.getState().mob.equipment = createEmptyMobState().equipment;
      renderMobEquipGrid(); ctx.updateAll();
    });

    $('btnMobAddEffect').addEventListener('click', () => {
      const m = ctx.getState().mob;
      if (!m.effects) m.effects = [];
      m.effects.push({ id: 'strength', level: 1, seconds: 600, infinite: true, hideParticles: false });
      renderMobEffectsList();
      ctx.updateAll();
    });

    // --- KALKULATOR ---
    $('calcSourceSeg').querySelectorAll('[data-calc-src]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ctx.getState().calc.source = btn.dataset.calcSrc;
        renderCalcModule();
        ctx.updateAll();
      });
    });

    ['calcX', 'calcY', 'calcZ', 'calcAX', 'calcAY', 'calcAZ', 'calcBX', 'calcBY', 'calcBZ'].forEach((id) => {
      const key = id.replace('calc', '').toLowerCase();
      $(id).addEventListener('input', (e) => {
        ctx.getState().calc[key] = Number(e.target.value) || 0;
        updateCalcResults();
        ctx.updateAll();
      });
    });

    $('btnCalcResetZero').addEventListener('click', () => {
      const c = ctx.getState().calc;
      c.x = 0; c.y = 64; c.z = 0;
      renderCalcModule(); ctx.updateAll();
    });

    $('btnCalcUseFromStep1').addEventListener('click', () => {
      const c = ctx.getState().calc;
      const res = ExtrasEngine.calculatePortalAndChunk(c);
      c.ax = res.overworld.x;
      c.ay = res.overworld.y;
      c.az = res.overworld.z;
      renderCalcModule(); ctx.updateAll();
      ctx.showToast('Skopiowano współrzędne Overworld jako Punkt A.');
    });
  }

  function compile(modId) {
    const st = ctx.getState();
    if (modId === 'firework') return ExtrasEngine.compileFirework(st.firework, st.versionId, st.serverModeId);
    if (modId === 'hologram') return ExtrasEngine.compileHologram(st.hologram, st.versionId, st.serverModeId);
    if (modId === 'mob') return ExtrasEngine.compileMob(st.mob, st.versionId, st.serverModeId);
    if (modId === 'calc') {
      const res = ExtrasEngine.calculatePortalAndChunk(st.calc);
      return {
        commands: [res.commands.tpOverworld, res.commands.tpNether],
        warnings: [],
        notes: [
          `Chunk: (${res.chunk.x}, ${res.chunk.z}) • Pozycja w chunku: (${res.chunk.inX}, ${res.chunk.inZ}) • Plik regionu: ${res.region.file}`
        ]
      };
    }
    return { commands: [], warnings: [], notes: [] };
  }

  function renderModule(modId) {
    if (modId === 'firework') renderFireworkModule();
    else if (modId === 'hologram') renderHologramModule();
    else if (modId === 'mob') renderMobModule();
    else if (modId === 'calc') renderCalcModule();
  }

  function renderPreview(modId) {
    if (modId === 'firework') renderFireworkPreview();
    else if (modId === 'hologram') renderHologramPreview();
    else if (modId === 'mob') renderMobPreview();
    else if (modId === 'calc') renderCalcPreview();
  }

  function onModuleSwitch(modId) {
    if (modId === 'firework') {
      startFwLoop();
      setTimeout(launchCurrentShow, 120);
    } else {
      stopFwLoop();
    }
  }

  function resetUiPointers(modId) {
    if (modId === 'firework') xui.activeFwLayer = 0;
    else if (modId === 'hologram') xui.activeHoloLine = 0;
    else if (modId === 'mob') {
      xui.mobSearch = '';
      if ($('mobSearch')) $('mobSearch').value = '';
    }
  }

  function init(appCtx) {
    ctx = appCtx;
    bindEvents();
  }

  global.MecepyMCExtrasUI = {
    WIZARD_STEPS,
    MODULE_HEADERS,
    createDefaultFireworkState,
    createEmptyFireworkState,
    createDefaultHologramState,
    createEmptyHologramState,
    createDefaultMobState,
    createEmptyMobState,
    createDefaultCalcState,
    createEmptyCalcState,
    init,
    renderModule,
    renderPreview,
    compile,
    onModuleSwitch,
    resetUiPointers
  };
})(window);
