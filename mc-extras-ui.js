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
     1. DEFINICJE ETAPÓW KREATORA I SŁOWNIK PL / EN / ES
     ------------------------------------------------------------------------ */
  const WIZARD_STEPS = {
    firework: [
      { pl: 'Rakieta i presety', en: 'Rocket & Presets', es: 'Cohete y mezclas' },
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
      firework: ['Generator Fajerwerków (Symulator)', 'Mieszaj do 7 warstw, kształtów i kolorów — kliknij w niebo po prawej, aby odpalić rakietę w tym miejscu.'],
      hologram: ['Hologramy i napisy w powietrzu', 'Twórz wieloliniowe lewitujące napisy (text_display 1.19.4+ lub Armor Stand).'],
      mob: ['Generator Mobów i Bossów (/summon)', 'Skonfiguruj własnego bossa z HP, skalą, ekwipunkiem, flagami AI i efektami.'],
      calc: ['Kalkulator Portali, Chunków i Podróży', 'Przelicz dokładne portale Overworld ↔ Nether, chunki, pliki regionów i czasy podróży.']
    },
    en: {
      firework: ['Firework Designer & Simulator', 'Mix up to 7 explosion stars, shapes & colors — click anywhere on the sky preview to launch.'],
      hologram: ['Holograms & Floating Text', 'Build multi-line floating text using text_display (1.19.4+) or Armor Stands.'],
      mob: ['Mob & Boss Generator (/summon)', 'Customize HP, damage, scale, armor, AI flags, and permanent potion effects.'],
      calc: ['Portal, Chunk & Travel Calculator', 'Link Overworld ↔ Nether portals, inspect chunks, region files, and travel times.']
    },
    es: {
      firework: ['Generador y Simulador de Fuegos Artificiales', 'Mezcla hasta 7 cargas, formas y colores — pulsa en el cielo de la vista previa para lanzar.'],
      hologram: ['Hologramas y texto flotante', 'Crea textos flotantes multilínea con text_display (1.19.4+) o Armor Stands.'],
      mob: ['Generador de Mobs y Jefes (/summon)', 'Personaliza vida, escala, equipamiento, banderas de IA y efectos de pociones.'],
      calc: ['Calculadora de Portales, Chunks y Viaje', 'Vincula portales Overworld ↔ Nether, revisa chunks, regiones y tiempos de viaje.']
    }
  };

  const UI_TEXT = {
    pl: {
      fwFlightSec: (f) => `${f} (~${(f * 0.5).toFixed(1)} s lotu)`,
      fwPresetTip: 'Wczytuje gotowy, wielowarstwowy zestaw wybuchów i odpala podgląd.',
      fwPresetLoaded: (n) => `Załadowano miks: ${n}`,
      fwRandomToast: 'Wylosowano nowy wielowarstwowy miks fajerwerków!',
      fwNoLayers: 'Brak ładunków — rakieta do samego lotu Elytrą. Kliknij „+ Dodaj ładunek”, aby dodać wybuch.',
      fwNeedOneColor: 'Ładunek musi mieć przynajmniej 1 kolor główny.',
      fwMaxColors: 'Maksymalnie 8 kolorów na jedną warstwę.',
      fwPickMainHint: 'Wybierz przynajmniej 1 kolor poniżej.',
      fwNoFadeHint: 'Brak kolorów zanikania (opcjonalne).',
      fwFlightPill: (n) => `Moc lotu: ${n}`,
      fwLayersPill: (n) => `Ładunki: ${n}`,
      fwTrailPill: 'Smuga',
      fwFlickerPill: 'Migotanie',
      fwAutoOn: 'Auto: WŁ',
      fwAutoOff: 'Auto: WYŁ',
      fwSalvoOn: 'Salwa 3×',
      fwSalvoOff: '1 rakieta',
      fwSoundOn: 'Dźwięk: WŁ',
      fwSoundOff: 'Dźwięk: WYŁ',
      fwSkyHint: 'Kliknij niebo, aby odpalić',
      holoLinesCount: (n) => `${n} linii`,
      holoEmptyLine: '(pusta linia)',
      holoScalePill: (s) => `Skala ${s}×`,
      holoEntitiesPill: (n) => `${n} bytów`,
      holoSeeThroughPill: 'Przez ściany',
      holoKillCopied: 'Skopiowano komendę usuwania hologramu!',
      mobNoEnchant: 'Brak zaklęcia',
      mobNoEffects: 'Brak efektów mikstur na mobie. Kliknij „+ Dodaj efekt”.',
      mobHideParticles: 'Ukryj',
      mobHideParticlesTip: 'Ukrywa bąbelki cząsteczek wokół moba.',
      mobBaseTip: (name, hp, dmg) => `${name} • Bazowo ${hp} HP, ${dmg} obrażeń`,
      mobStatAtk: 'ATK',
      mobStatArm: 'ARM',
      mobStatSpd: 'SPD',
      mobStatScale: 'SKALA',
      mobEmptySlot: 'pusty',
      mobProfileMini: 'Zastosowano profil: Mini-Boss',
      mobProfileRaid: 'Zastosowano profil: Raid Boss',
      mobProfileStatue: 'Zastosowano profil: Posąg / NPC (NoAI + Nieśmiertelny)',
      calcOwTitle: 'OVERWORLD (Świat główny)',
      calcNeTitle: 'THE NETHER (÷8)',
      calcCopyXyz: 'Kopiuj XYZ',
      calcCopiedXyz: 'Skopiowano współrzędne!',
      calcCopiedFrom1: 'Skopiowano współrzędne Overworld jako Punkt A.',
      calcChunkPos: 'Chunk (X, Z)',
      calcInChunk: 'Pozycja w chunku',
      calcBoundsX: 'Granice chunka X',
      calcBoundsZ: 'Granice chunka Z',
      calcRegion: 'Region (X, Z)',
      calcRegionFile: 'Plik regionu',
      calcDist2D: 'Dystans 2D (poziomy)',
      calcDist3D: 'Dystans 3D (z Y)',
      calcNetherShort: 'Skrót w Netherze (÷8)',
      calcBlocksUnit: 'bl.',
      calcThMode: 'Środek transportu',
      calcThOw: 'Overworld',
      calcThNe: 'Przez Nether',
      calcChunkNote: (cx, cz, ix, iz, file) => `Chunk: (${cx}, ${cz}) • Pozycja w chunku: (${ix}, ${iz}) • Plik regionu: ${file}`
    },
    en: {
      fwFlightSec: (f) => `${f} (~${(f * 0.5).toFixed(1)} s flight)`,
      fwPresetTip: 'Loads a ready multi-layer firework mix and launches a preview.',
      fwPresetLoaded: (n) => `Loaded mix: ${n}`,
      fwRandomToast: 'Generated a random multi-layer firework mix!',
      fwNoLayers: 'No explosion stars — safe Elytra boost rocket. Click "+ Add star" to add an explosion.',
      fwNeedOneColor: 'An explosion star requires at least 1 primary color.',
      fwMaxColors: 'Maximum 8 colors per explosion layer.',
      fwPickMainHint: 'Pick at least 1 color below.',
      fwNoFadeHint: 'No fade colors (optional).',
      fwFlightPill: (n) => `Flight: ${n}`,
      fwLayersPill: (n) => `Stars: ${n}`,
      fwTrailPill: 'Trail',
      fwFlickerPill: 'Twinkle',
      fwAutoOn: 'Auto: ON',
      fwAutoOff: 'Auto: OFF',
      fwSalvoOn: 'Salvo 3×',
      fwSalvoOff: '1 rocket',
      fwSoundOn: 'Sound: ON',
      fwSoundOff: 'Sound: OFF',
      fwSkyHint: 'Click sky to launch',
      holoLinesCount: (n) => `${n} lines`,
      holoEmptyLine: '(empty line)',
      holoScalePill: (s) => `Scale ${s}×`,
      holoEntitiesPill: (n) => `${n} entities`,
      holoSeeThroughPill: 'See-through',
      holoKillCopied: 'Copied hologram remove command!',
      mobNoEnchant: 'No enchantment',
      mobNoEffects: 'No active potion effects on this mob. Click "+ Add effect".',
      mobHideParticles: 'Hide',
      mobHideParticlesTip: 'Hides swirling potion particles around the mob.',
      mobBaseTip: (name, hp, dmg) => `${name} • Base ${hp} HP, ${dmg} attack`,
      mobStatAtk: 'ATK',
      mobStatArm: 'ARM',
      mobStatSpd: 'SPD',
      mobStatScale: 'SCALE',
      mobEmptySlot: 'empty',
      mobProfileMini: 'Applied profile: Mini-Boss',
      mobProfileRaid: 'Applied profile: Raid Boss',
      mobProfileStatue: 'Applied profile: Statue / NPC (NoAI + Invulnerable)',
      calcOwTitle: 'OVERWORLD',
      calcNeTitle: 'THE NETHER (÷8)',
      calcCopyXyz: 'Copy XYZ',
      calcCopiedXyz: 'Coordinates copied!',
      calcCopiedFrom1: 'Copied Overworld coordinates into Point A.',
      calcChunkPos: 'Chunk (X, Z)',
      calcInChunk: 'In-chunk offset',
      calcBoundsX: 'Chunk X bounds',
      calcBoundsZ: 'Chunk Z bounds',
      calcRegion: 'Region (X, Z)',
      calcRegionFile: 'Region file',
      calcDist2D: '2D Distance (flat)',
      calcDist3D: '3D Distance (with Y)',
      calcNetherShort: 'Nether shortcut (÷8)',
      calcBlocksUnit: 'bl.',
      calcThMode: 'Travel method',
      calcThOw: 'Overworld',
      calcThNe: 'Via Nether',
      calcChunkNote: (cx, cz, ix, iz, file) => `Chunk: (${cx}, ${cz}) • In-chunk: (${ix}, ${iz}) • Region file: ${file}`
    },
    es: {
      fwFlightSec: (f) => `${f} (~${(f * 0.5).toFixed(1)} s vuelo)`,
      fwPresetTip: 'Carga una mezcla multicapa lista y la lanza en la vista previa.',
      fwPresetLoaded: (n) => `Mezcla cargada: ${n}`,
      fwRandomToast: '¡Mezcla aleatoria de fuegos artificiales generada!',
      fwNoLayers: 'Sin cargas — cohete seguro para Élitros. Pulsa "+ Añadir carga" para agregar explosiones.',
      fwNeedOneColor: 'La carga necesita al menos 1 color principal.',
      fwMaxColors: 'Máximo 8 colores por capa.',
      fwPickMainHint: 'Elige al menos 1 color abajo.',
      fwNoFadeHint: 'Sin colores de fundido (opcional).',
      fwFlightPill: (n) => `Vuelo: ${n}`,
      fwLayersPill: (n) => `Cargas: ${n}`,
      fwTrailPill: 'Estela',
      fwFlickerPill: 'Parpadeo',
      fwAutoOn: 'Auto: SÍ',
      fwAutoOff: 'Auto: NO',
      fwSalvoOn: 'Salva 3×',
      fwSalvoOff: '1 cohete',
      fwSoundOn: 'Sonido: SÍ',
      fwSoundOff: 'Sonido: NO',
      fwSkyHint: 'Pulsa el cielo para lanzar',
      holoLinesCount: (n) => `${n} líneas`,
      holoEmptyLine: '(línea vacía)',
      holoScalePill: (s) => `Escala ${s}×`,
      holoEntitiesPill: (n) => `${n} entidades`,
      holoSeeThroughPill: 'A través de muros',
      holoKillCopied: '¡Comando para eliminar holograma copiado!',
      mobNoEnchant: 'Sin encantamiento',
      mobNoEffects: 'Sin efectos de poción en este mob. Pulsa "+ Añadir efecto".',
      mobHideParticles: 'Ocultar',
      mobHideParticlesTip: 'Oculta las burbujas de partículas alrededor del mob.',
      mobBaseTip: (name, hp, dmg) => `${name} • Base ${hp} HP, ${dmg} ataque`,
      mobStatAtk: 'ATQ',
      mobStatArm: 'ARM',
      mobStatSpd: 'VEL',
      mobStatScale: 'ESCALA',
      mobEmptySlot: 'vacío',
      mobProfileMini: 'Perfil aplicado: Mini-Jefe',
      mobProfileRaid: 'Perfil aplicado: Jefe Raid',
      mobProfileStatue: 'Perfil aplicado: Estatua / NPC (Sin IA + Invulnerable)',
      calcOwTitle: 'OVERWORLD (Mundo normal)',
      calcNeTitle: 'EL NETHER (÷8)',
      calcCopyXyz: 'Copiar XYZ',
      calcCopiedXyz: '¡Coordenadas copiadas!',
      calcCopiedFrom1: 'Coordenadas de Overworld copiadas al Punto A.',
      calcChunkPos: 'Chunk (X, Z)',
      calcInChunk: 'Posición en chunk',
      calcBoundsX: 'Límites X del chunk',
      calcBoundsZ: 'Límites Z del chunk',
      calcRegion: 'Región (X, Z)',
      calcRegionFile: 'Archivo de región',
      calcDist2D: 'Distancia 2D (plana)',
      calcDist3D: 'Distancia 3D (con Y)',
      calcNetherShort: 'Atajo por el Nether (÷8)',
      calcBlocksUnit: 'bl.',
      calcThMode: 'Medio de viaje',
      calcThOw: 'Overworld',
      calcThNe: 'Por el Nether',
      calcChunkNote: (cx, cz, ix, iz, file) => `Chunk: (${cx}, ${cz}) • En chunk: (${ix}, ${iz}) • Archivo: ${file}`
    }
  };

  function ut() {
    const l = ctx ? ctx.getLang() : 'pl';
    return UI_TEXT[l] || UI_TEXT.pl;
  }

  /* ------------------------------------------------------------------------
     2. STANY DOMYŚLNE I STANY WYCZYSZCZONE DO ZERA
     ------------------------------------------------------------------------ */
  function createDefaultFireworkState() {
    return {
      mode: 'give',
      target: '@p',
      coords: '~ ~1 ~',
      count: 16,
      flight: 2,
      lifeTime: 30,
      shotAtAngle: false,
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
      mode: 'give',
      target: '@p',
      coords: '~ ~1 ~',
      count: 1,
      flight: 1,
      lifeTime: 20,
      shotAtAngle: false,
      nameSegments: [CoreEngine.createDefaultSegment({ text: '', colorMode: 'none' })],
      explosions: [
        { shape: 'small_ball', colors: ['#f0f0f0'], fadeColors: [], flicker: false, trail: false }
      ]
    };
  }

  function sanitizeFireworkState(fw) {
    if (!fw || typeof fw !== 'object') return createDefaultFireworkState();
    if (fw.mode !== 'give' && fw.mode !== 'summon') fw.mode = 'give';
    if (!fw.target) fw.target = '@p';
    if (!fw.coords) fw.coords = '~ ~1 ~';
    fw.count = Math.max(1, Math.min(6400, parseInt(fw.count, 10) || 1));
    fw.flight = Math.max(1, Math.min(3, parseInt(fw.flight, 10) || 1));
    fw.lifeTime = Math.max(0, Math.min(400, parseInt(fw.lifeTime, 10) || (fw.flight * 15)));
    if (!Array.isArray(fw.nameSegments) || !fw.nameSegments.length) {
      fw.nameSegments = [CoreEngine.createDefaultSegment({ text: '', colorMode: 'none' })];
    }
    if (!Array.isArray(fw.explosions)) {
      fw.explosions = createDefaultFireworkState().explosions;
    } else {
      fw.explosions = fw.explosions.map((ex) => ({
        shape: ExtrasEngine.FIREWORK_SHAPES.some((s) => s.id === (ex && ex.shape)) ? ex.shape : 'small_ball',
        colors: Array.isArray(ex && ex.colors) && ex.colors.length ? ex.colors.map(CoreEngine.normalizeHex) : ['#f0f0f0'],
        fadeColors: Array.isArray(ex && ex.fadeColors) ? ex.fadeColors.map(CoreEngine.normalizeHex) : [],
        flicker: Boolean(ex && ex.flicker),
        trail: Boolean(ex && ex.trail)
      }));
    }
    return fw;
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
      x: 1248, y: 64, z: -832,
      ax: 1248, ay: 64, az: -832,
      bx: -420, by: 72, bz: 910
    };
  }

  function createEmptyCalcState() {
    return {
      source: 'overworld',
      x: 0, y: 64, z: 0,
      ax: 0, ay: 64, az: 0,
      bx: 0, by: 64, bz: 0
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
    fwSalvoMode: false,
    fwSound: false
  };

  /* ------------------------------------------------------------------------
     4. SYMULATOR FAJERWERKÓW NA CANVAS (GLOW + KLIKANIE + DŹWIĘK + RESIZE)
     ------------------------------------------------------------------------ */
  const fwSim = {
    rafId: null,
    active: false,
    rockets: [],
    particles: [],
    flashes: [],
    stars: [],
    lastAutoTime: 0,
    width: 340,
    height: 300,
    audioCtx: null,
    roAttached: false
  };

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
          pts.push({ x: (c - 3.5) / 3.5, y: (r - 3.5) / 3.5 });
        }
      }
    }
    return pts;
  })();

  function playFwPop(isLarge) {
    if (!xui.fwSound) return;
    try {
      const AC = global.AudioContext || global.webkitAudioContext;
      if (!AC) return;
      if (!fwSim.audioCtx) fwSim.audioCtx = new AC();
      if (fwSim.audioCtx.state === 'suspended') fwSim.audioCtx.resume();
      const ac = fwSim.audioCtx;
      const dur = isLarge ? 0.28 : 0.18;
      const buf = ac.createBuffer(1, Math.floor(ac.sampleRate * dur), ac.sampleRate);
      const ch = buf.getChannelData(0);
      for (let i = 0; i < ch.length; i++) {
        const env = Math.pow(1 - i / ch.length, 2.2);
        ch[i] = (Math.random() * 2 - 1) * env * 0.25;
      }
      const src = ac.createBufferSource();
      src.buffer = buf;
      const flt = ac.createBiquadFilter();
      flt.type = 'lowpass';
      flt.frequency.setValueAtTime(isLarge ? 520 : 920, ac.currentTime);
      flt.frequency.exponentialRampToValueAtTime(110, ac.currentTime + dur);
      src.connect(flt);
      flt.connect(ac.destination);
      src.start();
    } catch (e) {}
  }

  function lerpRgb(c1, c2, t) {
    const k = Math.max(0, Math.min(1, t));
    const r = Math.round(c1.r + (c2.r - c1.r) * k);
    const g = Math.round(c1.g + (c2.g - c1.g) * k);
    const b = Math.round(c1.b + (c2.b - c1.b) * k);
    return `rgb(${r},${g},${b})`;
  }

  function ensureFwCanvasSize() {
    const canvas = $('fwPreviewCanvas');
    if (!canvas) return false;
    const rect = canvas.getBoundingClientRect();
    if (rect.width < 20 || rect.height < 20) return false;

    const w = Math.round(rect.width);
    const h = Math.round(rect.height);
    const dpr = Math.min(global.devicePixelRatio || 1, 2);
    const tw = Math.round(w * dpr);
    const th = Math.round(h * dpr);

    if (canvas.width !== tw || canvas.height !== th || fwSim.stars.length === 0) {
      canvas.width = tw;
      canvas.height = th;
      fwSim.width = w;
      fwSim.height = h;
      fwSim.stars = Array.from({ length: 48 }, () => ({
        x: Math.random() * w,
        y: Math.random() * (h * 0.78),
        r: Math.random() * 1.4 + 0.4,
        a: Math.random() * 0.55 + 0.25,
        p: Math.random() * Math.PI * 2
      }));
    }
    return true;
  }

  function spawnExplosionParticles(cx, cy, exp) {
    const mainHexes = Array.isArray(exp.colors) && exp.colors.length ? exp.colors : ['#ffffff'];
    const fadeHexes = Array.isArray(exp.fadeColors) && exp.fadeColors.length ? exp.fadeColors : null;
    const shape = exp.shape || 'small_ball';
    const hasTrail = Boolean(exp.trail);
    const hasFlicker = Boolean(exp.flicker);

    // Krótki błysk rozbłysku w miejscu eksplozji
    const flashCol = ExtrasEngine.hexToRgb(mainHexes[0]);
    fwSim.flashes.push({
      x: cx,
      y: cy,
      r: shape === 'large_ball' ? 68 : 46,
      col: flashCol,
      life: 1
    });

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
        maxAge: lifeBase * (0.86 + Math.random() * 0.28),
        size: size || 2.6,
        trail: hasTrail,
        flicker: hasFlicker,
        history: []
      });
    }

    if (shape === 'small_ball' || shape === 'large_ball') {
      const isLarge = shape === 'large_ball';
      const count = isLarge ? 105 : 62;
      const baseSpeed = isLarge ? 4.35 : 2.85;
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const radiusFactor = Math.cbrt(Math.random());
        const spd = baseSpeed * (0.38 + radiusFactor * 0.68);
        addParticle(Math.cos(angle) * spd, Math.sin(angle) * spd, isLarge ? 68 : 52, isLarge ? 2.9 : 2.35);
      }
    } else if (shape === 'star') {
      const spikes = 5;
      const vertices = [];
      for (let i = 0; i < spikes * 2; i++) {
        const ang = (i * Math.PI) / spikes - Math.PI / 2;
        const rad = i % 2 === 0 ? 4.2 : 1.75;
        vertices.push({ x: Math.cos(ang) * rad, y: Math.sin(ang) * rad });
      }
      for (let i = 0; i < vertices.length; i++) {
        const a = vertices[i];
        const b = vertices[(i + 1) % vertices.length];
        const steps = 9;
        for (let s = 0; s < steps; s++) {
          const t = s / steps;
          const vx = a.x + (b.x - a.x) * t + (Math.random() - 0.5) * 0.14;
          const vy = a.y + (b.y - a.y) * t + (Math.random() - 0.5) * 0.14;
          addParticle(vx, vy, 62, 2.6);
        }
      }
    } else if (shape === 'creeper') {
      const scale = 3.35;
      CREEPER_POINTS.forEach((pt) => {
        for (let j = 0; j < 2; j++) {
          const vx = pt.x * scale + (Math.random() - 0.5) * 0.18;
          const vy = pt.y * scale + (Math.random() - 0.5) * 0.18;
          addParticle(vx, vy, 68, 2.75);
        }
      });
    } else {
      for (let i = 0; i < 74; i++) {
        const angle = -Math.PI + Math.random() * Math.PI * 1.15 - 0.08;
        const spd = 1.7 + Math.random() * 3.9;
        addParticle(Math.cos(angle) * spd * 1.12, Math.sin(angle) * spd - 0.65, 58, 2.5);
      }
    }
  }

  function launchFireworkInSim(customXRatio, customTargetY) {
    if (!ctx) return;
    const fw = sanitizeFireworkState(ctx.getState().firework);
    if (!ensureFwCanvasSize()) return;

    const w = fwSim.width;
    const h = fwSim.height;
    const flight = Math.max(1, Math.min(3, parseInt(fw.flight, 10) || 1));
    const startX = w * (customXRatio !== undefined ? Math.max(0.12, Math.min(0.88, customXRatio)) : (0.3 + Math.random() * 0.4));
    const targetY = customTargetY !== undefined
      ? Math.max(28, Math.min(h - 60, customTargetY))
      : h * Math.max(0.18, 0.54 - (flight - 1) * 0.13 + (Math.random() - 0.5) * 0.06);

    fwSim.rockets.push({
      x: startX,
      y: h - 18,
      vx: (Math.random() - 0.5) * 0.42,
      vy: -(5.2 + flight * 0.65),
      targetY,
      explosions: JSON.parse(JSON.stringify(fw.explosions || [])),
      sparks: []
    });
  }

  function launchCurrentShow() {
    if (!fwSim.active) startFwLoop();
    if (xui.fwSalvoMode) {
      launchFireworkInSim(0.26);
      setTimeout(() => { if (fwSim.active) launchFireworkInSim(0.5); }, 230);
      setTimeout(() => { if (fwSim.active) launchFireworkInSim(0.74); }, 460);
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

    if (!ensureFwCanvasSize()) {
      fwSim.rafId = global.requestAnimationFrame(stepFireworkCanvas);
      return;
    }

    const c = canvas.getContext('2d');
    const dpr = Math.min(global.devicePixelRatio || 1, 2);
    const w = fwSim.width;
    const h = fwSim.height;

    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.globalCompositeOperation = 'source-over';

    // Nocne niebo Minecrafta
    const sky = c.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, '#040712');
    sky.addColorStop(0.72, '#0a1226');
    sky.addColorStop(1, '#102120');
    c.fillStyle = sky;
    c.fillRect(0, 0, w, h);

    // Kanciasty księżyc w rogu
    c.fillStyle = 'rgba(226, 232, 240, 0.86)';
    c.fillRect(w - 44, 18, 18, 18);
    c.fillStyle = 'rgba(148, 163, 184, 0.35)';
    c.fillRect(w - 40, 22, 6, 6);
    c.fillRect(w - 32, 28, 4, 4);

    // Gwiazdy
    for (let i = 0; i < fwSim.stars.length; i++) {
      const s = fwSim.stars[i];
      const alpha = s.a * (0.65 + 0.35 * Math.sin(now * 0.002 + s.p));
      c.fillStyle = `rgba(226, 232, 240, ${alpha.toFixed(2)})`;
      c.fillRect(s.x, s.y, s.r, s.r);
    }

    // Sylwetka terenu na dole
    c.fillStyle = '#070f0d';
    c.fillRect(0, h - 18, w, 18);
    c.fillStyle = '#143d2d';
    c.fillRect(0, h - 18, w, 3);

    // Auto-odpalanie co ok. 1.8s po wygaśnięciu
    if (xui.fwAutoPlay && fwSim.rockets.length === 0 && fwSim.particles.length < 14 && now - fwSim.lastAutoTime > 1600) {
      launchCurrentShow();
    }

    // Błyski rozbłysku (additive glow)
    c.globalCompositeOperation = 'lighter';
    for (let i = fwSim.flashes.length - 1; i >= 0; i--) {
      const fl = fwSim.flashes[i];
      fl.life -= 0.09;
      if (fl.life <= 0) { fwSim.flashes.splice(i, 1); continue; }
      const grad = c.createRadialGradient(fl.x, fl.y, 1, fl.x, fl.y, fl.r * (1.2 - fl.life * 0.4));
      grad.addColorStop(0, `rgba(${fl.col.r},${fl.col.g},${fl.col.b},${(fl.life * 0.42).toFixed(2)})`);
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      c.fillStyle = grad;
      c.beginPath();
      c.arc(fl.x, fl.y, fl.r, 0, Math.PI * 2);
      c.fill();
    }

    // Rakiety w locie
    for (let i = fwSim.rockets.length - 1; i >= 0; i--) {
      const rk = fwSim.rockets[i];
      rk.x += rk.vx;
      rk.y += rk.vy;
      rk.sparks.push({ x: rk.x, y: rk.y });
      if (rk.sparks.length > 12) rk.sparks.shift();

      for (let j = 0; j < rk.sparks.length; j++) {
        const sp = rk.sparks[j];
        const ratio = (j + 1) / rk.sparks.length;
        c.fillStyle = `rgba(253, 224, 71, ${(ratio * 0.78).toFixed(2)})`;
        c.fillRect(sp.x - 1.1, sp.y - 1.1, 2.3, 2.3);
      }
      c.fillStyle = '#ffffff';
      c.fillRect(rk.x - 1.6, rk.y - 2.5, 3.2, 5);

      if (rk.y <= rk.targetY) {
        if (rk.explosions.length > 0) {
          const hasLarge = rk.explosions.some((e) => e.shape === 'large_ball');
          playFwPop(hasLarge);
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
        if (p.history.length > 7) p.history.shift();
      }

      p.x += p.vx;
      p.y += p.vy;
      p.vx *= 0.952;
      p.vy = p.vy * 0.952 + 0.042;

      const progress = p.age / p.maxAge;
      let alpha = 1 - Math.pow(progress, 1.5);
      if (p.flicker && progress > 0.3 && Math.floor(p.age / 2) % 2 === 0) {
        alpha *= 0.14;
      }

      const col = lerpRgb(p.c1, p.c2, Math.min(1, progress * 1.45));

      if (p.trail && p.history.length > 1) {
        c.strokeStyle = col;
        c.lineWidth = Math.max(1.1, p.size * 0.65);
        for (let j = 1; j < p.history.length; j++) {
          const hr = j / p.history.length;
          c.globalAlpha = Math.max(0, alpha * hr * 0.58);
          c.beginPath();
          c.moveTo(p.history[j - 1].x, p.history[j - 1].y);
          c.lineTo(p.history[j].x, p.history[j].y);
          c.stroke();
        }
      }

      c.globalAlpha = Math.max(0, Math.min(1, alpha));
      c.fillStyle = col;
      const sz = Math.max(1.2, p.size * (1 - progress * 0.35));
      c.fillRect(p.x - sz / 2, p.y - sz / 2, sz, sz);

      if (p.flicker && progress > 0.4 && p.age % 3 === 0) {
        c.fillStyle = '#ffffff';
        c.fillRect(p.x - 1.1, p.y - 1.1, 2.2, 2.2);
      }
    }

    c.globalAlpha = 1;
    c.globalCompositeOperation = 'source-over';

    // Subtelny napis zachęcający do klikania w niebo
    c.fillStyle = 'rgba(226, 232, 240, 0.38)';
    c.font = '500 10px Inter, sans-serif';
    c.textAlign = 'left';
    c.fillText(ut().fwSkyHint, 10, 18);

    fwSim.rafId = global.requestAnimationFrame(stepFireworkCanvas);
  }

  function startFwLoop() {
    const canvas = $('fwPreviewCanvas');
    if (canvas && !fwSim.roAttached && global.ResizeObserver) {
      fwSim.roAttached = true;
      const ro = new global.ResizeObserver(() => {
        if (fwSim.active) ensureFwCanvasSize();
      });
      ro.observe(canvas);
    }

    fwSim.active = true;
    fwSim.lastAutoTime = performance.now() - 1350;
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
     5. EDYTOR 1: FAJERWERKI (PEŁNY PL/EN/ES + TRYB /give i /summon)
     ------------------------------------------------------------------------ */
  function renderFireworkModule() {
    const fw = sanitizeFireworkState(ctx.getState().firework);
    ctx.getState().firework = fw;
    const lang = ctx.getLang();
    const tr = ut();

    if (xui.activeFwLayer >= fw.explosions.length) {
      xui.activeFwLayer = Math.max(0, fw.explosions.length - 1);
    }

    // Tryb /give vs /summon
    const modeSeg = $('fwModeSeg');
    if (modeSeg) {
      modeSeg.querySelectorAll('[data-fw-mode]').forEach((btn) => {
        const m = ExtrasEngine.FIREWORK_MODES.find((x) => x.id === btn.dataset.fwMode);
        if (m) btn.textContent = Data.loc(m, 'pl', lang);
        btn.classList.toggle('active', btn.dataset.fwMode === fw.mode);
      });
    }

    const isSummon = fw.mode === 'summon';
    if ($('fwGiveWrap')) $('fwGiveWrap').style.display = isSummon ? 'none' : 'grid';
    if ($('fwSummonWrap')) $('fwSummonWrap').style.display = isSummon ? 'grid' : 'none';

    if ($('fwTarget')) $('fwTarget').value = fw.target || '@p';
    if ($('fwCount')) $('fwCount').value = fw.count || 1;
    if ($('fwCoords')) $('fwCoords').value = fw.coords || '~ ~1 ~';
    if ($('fwLifeTime')) $('fwLifeTime').value = fw.lifeTime ?? 30;
    if ($('fwShotAtAngle')) $('fwShotAtAngle').checked = Boolean(fw.shotAtAngle);
    if ($('fwFlight')) $('fwFlight').value = fw.flight || 1;
    if ($('fwFlightLabel')) $('fwFlightLabel').textContent = tr.fwFlightSec(fw.flight || 1);

    // Presety szybkich miksów
    const presetBar = $('fwPresetsBar');
    if (presetBar) {
      presetBar.innerHTML = ExtrasEngine.FIREWORK_PRESETS.map((pr) => {
        const lbl = Data.loc(pr, 'pl', lang);
        return `<button type="button" class="cat-pill" data-fw-preset="${pr.id}" data-tip="${ctx.escapeHtml(tr.fwPresetTip)}">${ctx.escapeHtml(lbl)}</button>`;
      }).join('');
      presetBar.querySelectorAll('[data-fw-preset]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const pr = ExtrasEngine.FIREWORK_PRESETS.find((x) => x.id === btn.dataset.fwPreset);
          if (!pr) return;
          fw.flight = pr.flight;
          fw.lifeTime = pr.flight * 15;
          fw.explosions = JSON.parse(JSON.stringify(pr.explosions));
          xui.activeFwLayer = 0;
          renderFireworkModule();
          ctx.updateAll();
          launchCurrentShow();
          ctx.showToast(tr.fwPresetLoaded(Data.loc(pr, 'pl', lang)));
        });
      });
    }

    // Nazwa rakiety (RTE)
    ctx.renderRichTextEditor({
      key: 'fwName',
      containerId: 'rteFwName',
      getSegments: () => ctx.getState().firework.nameSegments,
      allowClick: false,
      allowHover: false,
      multiline: false
    });

    // Pasek warstw (zsynchronizowany w Etapie 2 i Etapie 3!)
    if ($('fwLayerCountBadge')) $('fwLayerCountBadge').textContent = `${fw.explosions.length} / 7`;
    const layersHtml = fw.explosions.length === 0
      ? `<span style="font-size:0.76rem;color:var(--text-muted);">${ctx.escapeHtml(tr.fwNoLayers)}</span>`
      : fw.explosions
          .map((ex, idx) => {
            const shapeMeta = ExtrasEngine.FIREWORK_SHAPES.find((s) => s.id === ex.shape) || ExtrasEngine.FIREWORK_SHAPES[0];
            const dotColor = (ex.colors && ex.colors[0]) || '#ffffff';
            const shapeName = Data.loc(shapeMeta, 'pl', lang);
            return `
              <button type="button" class="fw-layer-tab ${idx === xui.activeFwLayer ? 'active' : ''}" data-fw-layer="${idx}">
                <span class="fw-layer-dot" style="background:${dotColor};"></span>
                <span>#${idx + 1} ${ctx.escapeHtml(shapeName)}</span>
              </button>
            `;
          })
          .join('');

    ['fwLayersBar', 'fwColorLayersBar'].forEach((barId) => {
      const bar = $(barId);
      if (!bar) return;
      bar.innerHTML = layersHtml;
      bar.querySelectorAll('[data-fw-layer]').forEach((btn) => {
        btn.addEventListener('click', () => {
          xui.activeFwLayer = parseInt(btn.dataset.fwLayer, 10) || 0;
          renderFireworkLayerDetails();
          renderFireworkModuleLayersHighlight();
        });
      });
    });

    if ($('btnFwAddLayer')) $('btnFwAddLayer').disabled = fw.explosions.length >= 7;
    if ($('btnFwDupLayer')) $('btnFwDupLayer').disabled = fw.explosions.length === 0 || fw.explosions.length >= 7;
    if ($('btnFwDelLayer')) $('btnFwDelLayer').disabled = fw.explosions.length === 0;

    renderFireworkLayerDetails();
  }

  function renderFireworkModuleLayersHighlight() {
    ['fwLayersBar', 'fwColorLayersBar'].forEach((barId) => {
      const bar = $(barId);
      if (!bar) return;
      bar.querySelectorAll('[data-fw-layer]').forEach((btn) => {
        btn.classList.toggle('active', parseInt(btn.dataset.fwLayer, 10) === xui.activeFwLayer);
      });
    });
  }

  function renderFireworkLayerDetails() {
    const fw = ctx.getState().firework;
    const ex = fw.explosions[xui.activeFwLayer];
    const hasLayer = Boolean(ex);
    const lang = ctx.getLang();

    if ($('fwLayerEditorBody')) $('fwLayerEditorBody').style.display = hasLayer ? 'flex' : 'none';
    if ($('fwColorStepBody')) $('fwColorStepBody').style.display = hasLayer ? 'flex' : 'none';
    if ($('fwColorStepEmpty')) $('fwColorStepEmpty').style.display = hasLayer ? 'none' : 'block';

    if (!hasLayer) return;

    const shapeGrid = $('fwShapeGrid');
    if (shapeGrid) {
      shapeGrid.innerHTML = ExtrasEngine.FIREWORK_SHAPES.map((sh) => {
        const lbl = Data.loc(sh, 'pl', lang);
        const tip = Data.loc(sh, 'desc', lang);
        return `
          <button type="button" class="fw-shape-btn ${ex.shape === sh.id ? 'active' : ''}" data-fw-shape="${sh.id}" data-tip="${ctx.escapeHtml(tip)}">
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
    }

    if ($('fwFlicker')) $('fwFlicker').checked = Boolean(ex.flicker);
    if ($('fwTrail')) $('fwTrail').checked = Boolean(ex.trail);

    renderFwColorPicker('main', ex.colors, 'fwColorsList', 'fwDyesMain');
    renderFwColorPicker('fade', ex.fadeColors, 'fwFadeList', 'fwDyesFade');
  }

  function renderFwColorPicker(kind, colorArr, listId, dyesId) {
    const listEl = $(listId);
    const dyesEl = $(dyesId);
    const fw = ctx.getState().firework;
    const ex = fw.explosions[xui.activeFwLayer];
    if (!ex || !listEl || !dyesEl) return;

    const lang = ctx.getLang();
    const tr = ut();

    if (!colorArr.length) {
      listEl.innerHTML = `<span style="font-size:0.74rem;color:var(--text-muted);">${ctx.escapeHtml(kind === 'main' ? tr.fwPickMainHint : tr.fwNoFadeHint)}</span>`;
    } else {
      listEl.innerHTML = colorArr
        .map((hex, i) => `
          <span class="fw-color-chip" style="border-color:${hex};">
            <span class="fw-color-swatch" style="background:${hex};"></span>
            <span>${ctx.escapeHtml(hex.toUpperCase())}</span>
            <button type="button" data-fw-rm-col="${kind}" data-col-idx="${i}" aria-label="Remove">✕</button>
          </span>
        `)
        .join('');

      listEl.querySelectorAll('[data-fw-rm-col]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = parseInt(btn.dataset.colIdx, 10);
          if (kind === 'main' && ex.colors.length <= 1) {
            ctx.showToast(tr.fwNeedOneColor);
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
      const dyeName = Data.loc(d, 'name', lang);
      return `<button type="button" class="mc-swatch ${isSelected ? 'active' : ''}" data-fw-dye="${d.hex}" style="background:${d.hex};" data-tip="${ctx.escapeHtml(dyeName)} (${d.hex})"></button>`;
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
          ctx.showToast(tr.fwMaxColors);
          return;
        }
        renderFireworkModule();
        ctx.updateAll();
        launchCurrentShow();
      });
    });
  }

  function renderFireworkPreview() {
    const fw = sanitizeFireworkState(ctx.getState().firework);
    const tr = ut();
    const layers = fw.explosions || [];
    const pills = [
      `<span class="header-stat-pill">${ctx.escapeHtml(tr.fwFlightPill(fw.flight || 1))}</span>`,
      `<span class="header-stat-pill">${ctx.escapeHtml(tr.fwLayersPill(layers.length))}</span>`
    ];
    if (layers.some((l) => l.trail)) pills.push(`<span class="header-stat-pill">${ctx.escapeHtml(tr.fwTrailPill)}</span>`);
    if (layers.some((l) => l.flicker)) pills.push(`<span class="header-stat-pill">${ctx.escapeHtml(tr.fwFlickerPill)}</span>`);
    if ($('fwPreviewMeta')) $('fwPreviewMeta').innerHTML = pills.join('');

    if ($('btnFwAutoToggle')) $('btnFwAutoToggle').textContent = xui.fwAutoPlay ? tr.fwAutoOn : tr.fwAutoOff;
    if ($('btnFwSalvoToggle')) $('btnFwSalvoToggle').textContent = xui.fwSalvoMode ? tr.fwSalvoOn : tr.fwSalvoOff;
    if ($('btnFwSoundToggle')) $('btnFwSoundToggle').textContent = xui.fwSound ? tr.fwSoundOn : tr.fwSoundOff;
  }

  /* ------------------------------------------------------------------------
     6. EDYTOR 2: HOLOGRAMY (PL/EN/ES)
     ------------------------------------------------------------------------ */
  function renderHologramModule() {
    const h = ctx.getState().hologram;
    const lang = ctx.getLang();
    const tr = ut();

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
      (b) => `<option value="${b.id}" ${h.billboard === b.id ? 'selected' : ''}>${ctx.escapeHtml(Data.loc(b, 'pl', lang))}</option>`
    ).join('');
    $('holoAlignment').innerHTML = ExtrasEngine.HOLOGRAM_ALIGNMENTS.map(
      (a) => `<option value="${a.id}" ${h.alignment === a.id ? 'selected' : ''}>${ctx.escapeHtml(Data.loc(a, 'pl', lang))}</option>`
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

    $('holoLineCountBadge').textContent = tr.holoLinesCount(h.lines.length);
    const listEl = $('holoLinesList');
    listEl.innerHTML = h.lines
      .map((line, i) => {
        const htmlPrev = ctx.renderSegmentsHtml(line, {
          fallbackColor: '#ffffff',
          emptyHtml: `<span style="color:var(--text-muted);">${ctx.escapeHtml(tr.holoEmptyLine)}</span>`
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
            emptyHtml: `<span style="color:var(--text-muted);">${ctx.escapeHtml(tr.holoEmptyLine)}</span>`
          });
        }
      }
    });
  }

  function renderHologramPreview() {
    const h = ctx.getState().hologram;
    const tr = ut();
    const box = $('prevHoloBox');
    const isDisplay = h.engine !== 'armor_stand';
    const rgb = ExtrasEngine.hexToRgb(h.bgColor || '#000000');
    const alpha = isDisplay ? (Number(h.bgAlpha ?? 40) / 100) : 0.35;

    box.style.background = `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${alpha.toFixed(2)})`;
    box.style.textAlign = isDisplay ? (h.alignment || 'center') : 'center';
    box.style.fontSize = `${Math.max(0.75, Math.min(1.45, 0.92 * Math.sqrt(Number(h.scale) || 1))).toFixed(2)}rem`;
    box.style.textShadow = h.shadow || !isDisplay ? '2px 2px 0 rgba(0,0,0,0.85)' : 'none';
    box.style.opacity = h.seeThrough ? '0.92' : '1';

    box.innerHTML = (h.lines || [])
      .map((line) => `<div class="mc-holo-line">${ctx.renderSegmentsHtml(line, { fallbackColor: '#ffffff', emptyHtml: '&nbsp;' })}</div>`)
      .join('');

    const pills = [
      `<span class="header-stat-pill">${isDisplay ? 'text_display' : 'armor_stand'}</span>`,
      `<span class="header-stat-pill">${ctx.escapeHtml(isDisplay ? tr.holoScalePill(Number(h.scale || 1).toFixed(1)) : tr.holoEntitiesPill((h.lines || []).length))}</span>`
    ];
    if (isDisplay) pills.push(`<span class="header-stat-pill">${ctx.escapeHtml(h.billboard || 'center')}</span>`);
    if (isDisplay && h.seeThrough) pills.push(`<span class="header-stat-pill">${ctx.escapeHtml(tr.holoSeeThroughPill)}</span>`);
    $('prevHoloMeta').innerHTML = pills.join('');
  }

  /* ------------------------------------------------------------------------
     7. EDYTOR 3: MOBY I BOSSOWIE (PL/EN/ES)
     ------------------------------------------------------------------------ */
  function renderMobModule() {
    const m = ctx.getState().mob;
    const lang = ctx.getLang();
    const mobMeta = ExtrasEngine.MOBS.find((x) => x.id === m.mobId) || ExtrasEngine.MOBS[0];

    $('mobCoords').value = m.coords || '~ ~1 ~';
    $('mobSelectedBadge').textContent = m.mobId;
    $('mobNameVisible').checked = Boolean(m.nameVisible);

    const isCreeper = m.mobId === 'creeper';
    const isSlime = m.mobId === 'slime' || m.mobId === 'magma_cube';
    $('mobSpecialWrap').style.display = (isCreeper || isSlime) ? 'flex' : 'none';
    $('mobPoweredCreeperWrap').style.display = isCreeper ? 'inline-flex' : 'none';
    $('mobSlimeSizeWrap').style.display = isSlime ? 'flex' : 'none';
    $('mobPoweredCreeper').checked = Boolean(m.poweredCreeper);
    $('mobSlimeSize').value = String(m.slimeSize ?? 4);

    const catWrap = $('mobCatPills');
    catWrap.innerHTML = ExtrasEngine.MOB_CATEGORIES.map((c) => {
      const lbl = Data.loc(c, 'pl', lang);
      return `<button type="button" class="cat-pill ${xui.mobCat === c.id ? 'active' : ''}" data-mob-cat="${c.id}">${ctx.escapeHtml(lbl)}</button>`;
    }).join('');
    catWrap.querySelectorAll('[data-mob-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        xui.mobCat = btn.dataset.mobCat;
        renderMobModule();
      });
    });

    renderMobGrid();

    ctx.renderRichTextEditor({
      key: 'mobName',
      containerId: 'rteMobName',
      getSegments: () => ctx.getState().mob.nameSegments,
      allowClick: false,
      allowHover: false,
      multiline: false
    });

    $('mobHp').value = m.hp ?? mobMeta.hp;
    $('mobDmg').value = m.dmg ?? mobMeta.dmg;
    $('mobArmor').value = m.armor ?? 0;
    $('mobSpeed').value = m.speed ?? mobMeta.speed;
    $('mobKbRes').value = m.kbRes ?? 0;
    $('mobScale').value = String(m.scale ?? 1);
    $('mobScaleVal').textContent = `${Number(m.scale ?? 1).toFixed(2)}×`;

    const flagsGrid = $('mobFlagsGrid');
    flagsGrid.innerHTML = ExtrasEngine.MOB_FLAGS.map((fl) => `
      <label class="check-pill" data-tip="${ctx.escapeHtml(Data.loc(fl, 'tip', lang))}">
        <input type="checkbox" data-mob-flag="${fl.id}" ${(m.flags || []).includes(fl.id) ? 'checked' : ''} />
        <span>${ctx.escapeHtml(Data.loc(fl, 'pl', lang))}</span>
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

    $('mobDropChance').value = String(m.dropChance ?? 8.5);
    $('mobDropChanceVal').textContent = `${m.dropChance ?? 8.5}%`;
    renderMobEquipGrid();
    renderMobEffectsList();
  }

  function renderMobGrid() {
    const m = ctx.getState().mob;
    const lang = ctx.getLang();
    const tr = ut();
    const grid = $('mobGrid');
    const q = xui.mobSearch.trim().toLowerCase();

    const filtered = ExtrasEngine.MOBS.filter((mb) => {
      if (xui.mobCat !== 'all' && mb.cat !== xui.mobCat) return false;
      if (!q) return true;
      return (
        mb.pl.toLowerCase().includes(q) ||
        mb.en.toLowerCase().includes(q) ||
        mb.es.toLowerCase().includes(q) ||
        mb.id.toLowerCase().includes(q)
      );
    });

    grid.innerHTML = filtered
      .map((mb) => {
        const name = Data.loc(mb, 'pl', lang);
        return `
          <button type="button" class="mc-item-row ${m.mobId === mb.id ? 'active' : ''}" data-pick-mob="${mb.id}" data-tip="${ctx.escapeHtml(tr.mobBaseTip(name, mb.hp, mb.dmg))}">
            <span class="mc-item-icon-box"><span class="mob-color-badge" style="background:${mb.tint};"></span></span>
            <span class="mc-item-row-main">
              <span class="mc-item-row-name">${ctx.escapeHtml(name)}</span>
              <span class="mc-item-row-id">${mb.id} • ${mb.hp} HP</span>
            </span>
          </button>
        `;
      })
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
    const lang = ctx.getLang();
    const tr = ut();
    if (!m.equipment) m.equipment = {};
    const grid = $('mobEquipGrid');

    const enchOptsBase = `<option value="">${ctx.escapeHtml(tr.mobNoEnchant)}</option>` +
      Data.ENCHANTS.map((e) => `<option value="${e.id}">${ctx.escapeHtml(Data.loc(e, 'name', lang))}</option>`).join('');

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
      const slotName = Data.loc(sl, 'pl', lang);

      return `
        <div class="mob-equip-card" data-mob-slot="${sl.id}">
          <div class="mob-equip-head">
            <span class="mc-item-icon-box" style="width:28px;height:28px;">${iconHtml}</span>
            <span class="mob-equip-title">${ctx.escapeHtml(slotName)}</span>
          </div>
          <input class="text-input" type="text" list="${listId}" data-eq-field="id" value="${ctx.escapeHtml(cur.id || '')}" placeholder="${(itemSuggestions[sl.id] || [''])[0]}" autocomplete="off" />
          ${datalist}
          <div class="mob-equip-ench-row">
            <select class="select-input" data-eq-field="enchantId">${enchOptsBase.replace(`value="${cur.enchantId}"`, `value="${cur.enchantId}" selected`)}</select>
            <input class="num-input" style="max-width:64px;" type="number" min="0" max="255" data-eq-field="enchantLvl" value="${cur.enchantLvl || 0}" placeholder="Lv" />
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
    const lang = ctx.getLang();
    const tr = ut();
    const list = $('mobEffectsList');
    const effects = m.effects || [];

    if (!effects.length) {
      list.innerHTML = `<div style="font-size:0.76rem;color:var(--text-muted);padding:4px 2px;">${ctx.escapeHtml(tr.mobNoEffects)}</div>`;
      return;
    }

    list.innerHTML = effects
      .map((ef, idx) => {
        const opts = ExtrasEngine.MOB_EFFECTS.map(
          (me) => `<option value="${me.id}" ${ef.id === me.id ? 'selected' : ''}>${ctx.escapeHtml(Data.loc(me, 'pl', lang))}</option>`
        ).join('');
        return `
          <div class="mob-effect-row" data-ef-idx="${idx}">
            <select class="select-input" data-ef-field="id">${opts}</select>
            <input class="num-input" type="number" min="1" max="255" data-ef-field="level" value="${ef.level || 1}" />
            <label class="check-pill" style="padding:5px 8px;">
              <input type="checkbox" data-ef-field="infinite" ${ef.infinite ? 'checked' : ''} />
              <span>∞</span>
            </label>
            <input class="num-input" type="number" min="1" max="99999" data-ef-field="seconds" value="${ef.seconds || 600}" ${ef.infinite ? 'disabled style="opacity:0.4;"' : ''} placeholder="s" />
            <label class="check-pill" style="padding:5px 8px;" data-tip="${ctx.escapeHtml(tr.mobHideParticlesTip)}">
              <input type="checkbox" data-ef-field="hideParticles" ${ef.hideParticles ? 'checked' : ''} />
              <span>${ctx.escapeHtml(tr.mobHideParticles)}</span>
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
    const lang = ctx.getLang();
    const tr = ut();
    const meta = ExtrasEngine.MOBS.find((x) => x.id === m.mobId) || ExtrasEngine.MOBS[0];

    const hasName = CoreEngine.hasAnyContent(m.nameSegments);
    $('prevMobName').innerHTML = hasName
      ? ctx.renderSegmentsHtml(m.nameSegments, { fallbackColor: '#ffffff' })
      : `<span style="color:#f3f4f6;">${ctx.escapeHtml(Data.loc(meta, 'pl', lang))}</span>`;

    $('prevMobAvatar').style.background = `radial-gradient(circle at 35% 30%, ${meta.tint}, #0f121a 85%)`;
    $('prevMobAvatar').style.borderColor = meta.tint;
    $('prevMobTypeId').textContent = `minecraft:${m.mobId}`;

    const hp = Math.max(1, Number(m.hp) || meta.hp);
    $('prevMobHpText').textContent = `${hp} HP (${Math.round(hp / 2)} ❤)`;
    const hpPct = Math.min(100, Math.max(12, Math.round((Math.log10(hp + 1) / 3) * 100)));
    $('prevMobHpFill').style.width = `${hpPct}%`;

    $('prevMobStats').innerHTML = `
      <div class="mob-stat-box"><span>${tr.mobStatAtk}</span><strong>${m.dmg ?? meta.dmg}</strong></div>
      <div class="mob-stat-box"><span>${tr.mobStatArm}</span><strong>${m.armor ?? 0}</strong></div>
      <div class="mob-stat-box"><span>${tr.mobStatSpd}</span><strong>${m.speed ?? meta.speed}</strong></div>
      <div class="mob-stat-box"><span>${tr.mobStatScale}</span><strong>${Number(m.scale || 1).toFixed(2)}×</strong></div>
    `;

    const eq = m.equipment || {};
    $('prevMobEquip').innerHTML = ExtrasEngine.MOB_EQUIP_SLOTS.map((sl) => {
      const it = eq[sl.id];
      const hasIt = it && it.id;
      const hasEnch = hasIt && it.enchantId && Number(it.enchantLvl) > 0;
      const slotName = Data.loc(sl, 'pl', lang);
      const iconHtml = hasIt ? Data.getItemIconSvg(it.id, 20) : `<span style="font-size:0.62rem;color:var(--text-muted);">${slotName.slice(0, 3)}</span>`;
      return `
        <div class="mob-prev-slot ${hasIt ? 'filled' : ''} ${hasEnch ? 'enchanted' : ''}" data-tip="${ctx.escapeHtml(slotName)}: ${hasIt ? ctx.escapeHtml(it.id) : tr.mobEmptySlot}">
          ${iconHtml}
        </div>
      `;
    }).join('');

    const badges = [];
    (m.flags || []).forEach((f) => badges.push(`<span class="header-stat-pill">${ctx.escapeHtml(f)}</span>`));
    if (m.mobId === 'creeper' && m.poweredCreeper) badges.push(`<span class="header-stat-pill" style="color:#38bdf8;">Powered</span>`);
    (m.effects || []).forEach((ef) => {
      const em = ExtrasEngine.MOB_EFFECTS.find((x) => x.id === ef.id);
      const efLabel = em ? Data.loc(em, 'pl', lang).split(' ')[0] : ef.id;
      badges.push(`<span class="header-stat-pill" style="border-color:${em ? em.color : 'var(--border)'};">${ctx.escapeHtml(efLabel)} ${Data.toRoman(ef.level || 1)}</span>`);
    });
    $('prevMobBadges').innerHTML = badges.join('');
  }

  /* ------------------------------------------------------------------------
     8. EDYTOR 4: KALKULATOR PORTALI, CHUNKÓW I PODRÓŻY (PL/EN/ES)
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
    const lang = ctx.getLang();
    const tr = ut();
    const res = ExtrasEngine.calculatePortalAndChunk(c);
    const dist = ExtrasEngine.calculateDistance(
      { x: c.ax, y: c.ay, z: c.az },
      { x: c.bx, y: c.by, z: c.bz },
      lang
    );

    const owStr = `${res.overworld.x} ${res.overworld.y} ${res.overworld.z}`;
    const neStr = `${res.nether.x} ${res.nether.y} ${res.nether.z}`;

    $('calcPortalResult').innerHTML = `
      <div class="calc-dim-card is-ow">
        <div class="calc-dim-head">
          <span>${ctx.escapeHtml(tr.calcOwTitle)}</span>
          <button type="button" class="btn-link-subtle" data-calc-copy="${ctx.escapeHtml(owStr)}">${ctx.escapeHtml(tr.calcCopyXyz)}</button>
        </div>
        <div class="calc-dim-coords">X: <strong>${res.overworld.x}</strong> • Y: <strong>${res.overworld.y}</strong> • Z: <strong>${res.overworld.z}</strong></div>
      </div>
      <div class="calc-dim-card is-ne">
        <div class="calc-dim-head">
          <span>${ctx.escapeHtml(tr.calcNeTitle)}</span>
          <button type="button" class="btn-link-subtle" data-calc-copy="${ctx.escapeHtml(neStr)}">${ctx.escapeHtml(tr.calcCopyXyz)}</button>
        </div>
        <div class="calc-dim-coords">X: <strong>${res.nether.x}</strong> • Y: <strong>${res.nether.y}</strong> • Z: <strong>${res.nether.z}</strong></div>
      </div>
    `;

    $('calcChunkResult').innerHTML = `
      <div class="calc-stat-grid">
        <div class="calc-stat-tile"><span>${ctx.escapeHtml(tr.calcChunkPos)}</span><strong>${res.chunk.x}, ${res.chunk.z}</strong></div>
        <div class="calc-stat-tile"><span>${ctx.escapeHtml(tr.calcInChunk)}</span><strong>${res.chunk.inX}, ${res.chunk.inZ} (0–15)</strong></div>
        <div class="calc-stat-tile"><span>${ctx.escapeHtml(tr.calcBoundsX)}</span><strong>${res.chunk.minX} … ${res.chunk.maxX}</strong></div>
        <div class="calc-stat-tile"><span>${ctx.escapeHtml(tr.calcBoundsZ)}</span><strong>${res.chunk.minZ} … ${res.chunk.maxZ}</strong></div>
        <div class="calc-stat-tile"><span>${ctx.escapeHtml(tr.calcRegion)}</span><strong>${res.region.x}, ${res.region.z}</strong></div>
        <div class="calc-stat-tile"><span>${ctx.escapeHtml(tr.calcRegionFile)}</span><strong>${res.region.file}</strong></div>
      </div>
    `;

    $('calcPortalResult').querySelectorAll('[data-calc-copy]').forEach((btn) => {
      btn.addEventListener('click', () => ctx.copyText(btn.dataset.calcCopy, tr.calcCopiedXyz));
    });

    const rowsHtml = dist.times
      .map((tm) => `
        <tr>
          <td>${ctx.escapeHtml(tm.label)}</td>
          <td><strong>${ctx.escapeHtml(tm.overworldText)}</strong></td>
          <td style="color:#fca5a5;">${ctx.escapeHtml(tm.netherText)}</td>
        </tr>
      `)
      .join('');

    $('calcDistResult').innerHTML = `
      <div class="calc-stat-grid" style="margin-bottom:10px;">
        <div class="calc-stat-tile"><span>${ctx.escapeHtml(tr.calcDist2D)}</span><strong>${dist.dist2D} ${tr.calcBlocksUnit}</strong></div>
        <div class="calc-stat-tile"><span>${ctx.escapeHtml(tr.calcDist3D)}</span><strong>${dist.dist3D} ${tr.calcBlocksUnit}</strong></div>
        <div class="calc-stat-tile"><span>${ctx.escapeHtml(tr.calcNetherShort)}</span><strong style="color:#fca5a5;">${dist.netherDist2D} ${tr.calcBlocksUnit}</strong></div>
      </div>
      <div class="calc-table-wrap">
        <table class="calc-table">
          <thead>
            <tr>
              <th>${ctx.escapeHtml(tr.calcThMode)}</th>
              <th>${ctx.escapeHtml(tr.calcThOw)}</th>
              <th>${ctx.escapeHtml(tr.calcThNe)}</th>
            </tr>
          </thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      </div>
    `;
  }

  function renderCalcPreview() {
    const c = ctx.getState().calc;
    const res = ExtrasEngine.calculatePortalAndChunk(c);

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

      g.strokeStyle = 'rgba(56, 189, 248, 0.65)';
      g.lineWidth = 1.5;
      g.strokeRect(pad, pad, gridPx, gridPx);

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
     9. PODPIĘCIE ZDARZEŃ I PUBLICZNE API
     ------------------------------------------------------------------------ */
  function bindEvents() {
    // --- FAJERWERKI ---
    if ($('fwModeSeg')) {
      $('fwModeSeg').querySelectorAll('[data-fw-mode]').forEach((btn) => {
        btn.addEventListener('click', () => {
          ctx.getState().firework.mode = btn.dataset.fwMode;
          renderFireworkModule();
          ctx.updateAll();
        });
      });
    }
    if ($('fwTarget')) $('fwTarget').addEventListener('input', (e) => { ctx.getState().firework.target = e.target.value; ctx.updateAll(); });
    if ($('fwCount')) $('fwCount').addEventListener('input', (e) => { ctx.getState().firework.count = Math.max(1, parseInt(e.target.value, 10) || 1); ctx.updateAll(); });
    if ($('fwCoords')) $('fwCoords').addEventListener('input', (e) => { ctx.getState().firework.coords = e.target.value; ctx.updateAll(); });
    if ($('fwLifeTime')) $('fwLifeTime').addEventListener('input', (e) => { ctx.getState().firework.lifeTime = Math.max(0, Math.min(400, parseInt(e.target.value, 10) || 0)); ctx.updateAll(); });
    if ($('fwShotAtAngle')) $('fwShotAtAngle').addEventListener('change', (e) => { ctx.getState().firework.shotAtAngle = e.target.checked; ctx.updateAll(); });

    if ($('fwFlight')) {
      $('fwFlight').addEventListener('input', (e) => {
        const val = Math.max(1, Math.min(3, parseInt(e.target.value, 10) || 1));
        ctx.getState().firework.flight = val;
        if ($('fwFlightLabel')) $('fwFlightLabel').textContent = ut().fwFlightSec(val);
        ctx.updateAll();
        launchCurrentShow();
      });
    }

    if ($('btnFwRandomMix')) {
      $('btnFwRandomMix').addEventListener('click', () => {
        const fw = sanitizeFireworkState(ctx.getState().firework);
        const shapes = ExtrasEngine.FIREWORK_SHAPES.map((s) => s.id);
        const dyes = ExtrasEngine.FIREWORK_DYES.filter((d) => d.id !== 'black' && d.id !== 'gray' && d.id !== 'brown').map((d) => d.hex);
        const layerCount = 2 + Math.floor(Math.random() * 2); // 2-3 warstwy
        fw.flight = 1 + Math.floor(Math.random() * 3);
        fw.explosions = Array.from({ length: layerCount }, () => {
          const cCount = 1 + Math.floor(Math.random() * 3);
          const cols = Array.from({ length: cCount }, () => dyes[Math.floor(Math.random() * dyes.length)]);
          const fade = Math.random() > 0.3 ? [dyes[Math.floor(Math.random() * dyes.length)]] : [];
          return {
            shape: shapes[Math.floor(Math.random() * shapes.length)],
            colors: [...new Set(cols)],
            fadeColors: fade,
            flicker: Math.random() > 0.45,
            trail: Math.random() > 0.45
          };
        });
        xui.activeFwLayer = 0;
        renderFireworkModule();
        ctx.updateAll();
        launchCurrentShow();
        ctx.showToast(ut().fwRandomToast);
      });
    }

    if ($('btnFwAddLayer')) {
      $('btnFwAddLayer').addEventListener('click', () => {
        const fw = sanitizeFireworkState(ctx.getState().firework);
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
    }

    if ($('btnFwDupLayer')) {
      $('btnFwDupLayer').addEventListener('click', () => {
        const fw = sanitizeFireworkState(ctx.getState().firework);
        if (!fw.explosions.length || fw.explosions.length >= 7) return;
        fw.explosions.splice(xui.activeFwLayer + 1, 0, JSON.parse(JSON.stringify(fw.explosions[xui.activeFwLayer])));
        xui.activeFwLayer++;
        renderFireworkModule();
        ctx.updateAll();
        launchCurrentShow();
      });
    }

    if ($('btnFwDelLayer')) {
      $('btnFwDelLayer').addEventListener('click', () => {
        const fw = sanitizeFireworkState(ctx.getState().firework);
        if (!fw.explosions.length) return;
        fw.explosions.splice(xui.activeFwLayer, 1);
        xui.activeFwLayer = Math.max(0, xui.activeFwLayer - 1);
        renderFireworkModule();
        ctx.updateAll();
      });
    }

    if ($('fwFlicker')) {
      $('fwFlicker').addEventListener('change', (e) => {
        const ex = ctx.getState().firework.explosions[xui.activeFwLayer];
        if (!ex) return;
        ex.flicker = e.target.checked;
        ctx.updateAll();
        launchCurrentShow();
      });
    }

    if ($('fwTrail')) {
      $('fwTrail').addEventListener('change', (e) => {
        const ex = ctx.getState().firework.explosions[xui.activeFwLayer];
        if (!ex) return;
        ex.trail = e.target.checked;
        ctx.updateAll();
        launchCurrentShow();
      });
    }

    if ($('btnFwAddHexMain')) {
      $('btnFwAddHexMain').addEventListener('click', () => {
        const ex = ctx.getState().firework.explosions[xui.activeFwLayer];
        if (!ex || ex.colors.length >= 8) return;
        const hex = CoreEngine.normalizeHex($('fwHexMain').value);
        if (!ex.colors.includes(hex)) ex.colors.push(hex);
        renderFireworkModule();
        ctx.updateAll();
        launchCurrentShow();
      });
    }

    if ($('btnFwAddHexFade')) {
      $('btnFwAddHexFade').addEventListener('click', () => {
        const ex = ctx.getState().firework.explosions[xui.activeFwLayer];
        if (!ex || ex.fadeColors.length >= 8) return;
        const hex = CoreEngine.normalizeHex($('fwHexFade').value);
        if (!ex.fadeColors.includes(hex)) ex.fadeColors.push(hex);
        renderFireworkModule();
        ctx.updateAll();
        launchCurrentShow();
      });
    }

    // Kliknięcie bezpośrednio w niebo symulatora odpala rakietę dokładnie tam!
    if ($('fwPreviewCanvas')) {
      $('fwPreviewCanvas').addEventListener('click', (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) return;
        const xRatio = (e.clientX - rect.left) / rect.width;
        const yPx = e.clientY - rect.top;
        launchFireworkInSim(xRatio, yPx);
        fwSim.lastAutoTime = performance.now();
      });
    }

    if ($('btnFwLaunchNow')) $('btnFwLaunchNow').addEventListener('click', launchCurrentShow);
    if ($('btnFwAutoToggle')) {
      $('btnFwAutoToggle').addEventListener('click', () => {
        xui.fwAutoPlay = !xui.fwAutoPlay;
        renderFireworkPreview();
      });
    }
    if ($('btnFwSalvoToggle')) {
      $('btnFwSalvoToggle').addEventListener('click', () => {
        xui.fwSalvoMode = !xui.fwSalvoMode;
        renderFireworkPreview();
        launchCurrentShow();
      });
    }
    if ($('btnFwSoundToggle')) {
      $('btnFwSoundToggle').addEventListener('click', () => {
        xui.fwSound = !xui.fwSound;
        renderFireworkPreview();
        if (xui.fwSound) launchCurrentShow();
      });
    }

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
      ctx.copyText(cmd, ut().holoKillCopied);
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
      ctx.showToast(ut().mobProfileMini);
    });
    $('mobPresetRaidBoss').addEventListener('click', () => {
      const m = ctx.getState().mob;
      m.hp = 600; m.dmg = 22; m.armor = 20; m.kbRes = 1; m.scale = 1.85;
      m.flags = ['PersistenceRequired', 'Glowing'];
      renderMobModule(); ctx.updateAll();
      ctx.showToast(ut().mobProfileRaid);
    });
    $('mobPresetStatue').addEventListener('click', () => {
      const m = ctx.getState().mob;
      m.flags = ['PersistenceRequired', 'NoAI', 'Invulnerable', 'Silent'];
      renderMobModule(); ctx.updateAll();
      ctx.showToast(ut().mobProfileStatue);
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
      ctx.showToast(ut().calcCopiedFrom1);
    });
  }

  function compile(modId) {
    const st = ctx.getState();
    const lang = ctx.getLang();
    if (modId === 'firework') {
      st.firework = sanitizeFireworkState(st.firework);
      return ExtrasEngine.compileFirework(st.firework, st.versionId, st.serverModeId, lang);
    }
    if (modId === 'hologram') return ExtrasEngine.compileHologram(st.hologram, st.versionId, st.serverModeId, lang);
    if (modId === 'mob') return ExtrasEngine.compileMob(st.mob, st.versionId, st.serverModeId, lang);
    if (modId === 'calc') {
      const res = ExtrasEngine.calculatePortalAndChunk(st.calc);
      return {
        commands: [res.commands.tpOverworld, res.commands.tpNether],
        warnings: [],
        notes: [ut().calcChunkNote(res.chunk.x, res.chunk.z, res.chunk.inX, res.chunk.inZ, res.region.file)]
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
      setTimeout(() => {
        if (fwSim.active) {
          ensureFwCanvasSize();
          launchCurrentShow();
        }
      }, 90);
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
