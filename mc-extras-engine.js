/* ==========================================================================
   MECEPY — Studio Komend Minecraft (Silnik Dodatkowych Narzędzi + PL/EN/ES)
   Narzędzia: Fajerwerki (/give & /summon), Hologramy, Moby/Bossowie, Kalkulator
   Plik: mc-extras-engine.js
   Eksport globalny: window.MecepyMCExtrasEngine
   ========================================================================== */
(function (global) {
  'use strict';

  const Data = global.MecepyMCData;
  const CoreEngine = global.MecepyMCEngine;

  if (!Data || !CoreEngine) {
    console.error('[MecepyMCExtras] Wymagane są mc-data.js oraz mc-engine.js.');
    return;
  }

  function pickLang(lang) {
    return (lang === 'en' || lang === 'es') ? lang : 'pl';
  }

  function locText(pl, en, es, lang) {
    const l = pickLang(lang);
    if (l === 'en') return en;
    if (l === 'es') return es;
    return pl;
  }

  /* ------------------------------------------------------------------------
     1. DANE: FAJERWERKI (TRYBY, 5 KSZTAŁTÓW, 16 BARWNIKÓW, PRESETY — PL/EN/ES)
     ------------------------------------------------------------------------ */
  const FIREWORK_MODES = [
    {
      id: 'give',
      pl: 'Daj rakietę (/give)',
      en: 'Give Rocket (/give)',
      es: 'Dar cohete (/give)'
    },
    {
      id: 'summon',
      pl: 'Wystrzel od razu (/summon)',
      en: 'Launch Instantly (/summon)',
      es: 'Lanzar al instante (/summon)'
    }
  ];

  const FIREWORK_SHAPES = [
    {
      id: 'small_ball', legacyId: 0,
      pl: 'Mała kula', en: 'Small Ball', es: 'Bola pequeña',
      desc: 'Klasyczny, zwarty wybuch kulisty.',
      descEn: 'Classic compact spherical burst.',
      descEs: 'Explosión esférica clásica y compacta.'
    },
    {
      id: 'large_ball', legacyId: 1,
      pl: 'Duża kula', en: 'Large Ball', es: 'Bola grande',
      desc: 'Szeroka, gęsta kula (Fire Charge).',
      descEn: 'Wide dense sphere (Fire Charge).',
      descEs: 'Esfera amplia y densa (Carga ígnea).'
    },
    {
      id: 'star', legacyId: 2,
      pl: 'Gwiazda', en: 'Star-shaped', es: 'Estrella',
      desc: '5-ramienna gwiazda (Gold Nugget).',
      descEn: '5-pointed star shape (Gold Nugget).',
      descEs: 'Estrella de 5 puntas (Pepita de oro).'
    },
    {
      id: 'creeper', legacyId: 3,
      pl: 'Creeper', en: 'Creeper', es: 'Creeper',
      desc: 'Twarz Creepera z cząsteczek (Głowa moba).',
      descEn: 'Creeper face particle pattern (Mob Head).',
      descEs: 'Cara de Creeper de partículas (Cabeza de mob).'
    },
    {
      id: 'burst', legacyId: 4,
      pl: 'Rozprysk', en: 'Burst', es: 'Estallido',
      desc: 'Asymetryczny rozprysk w górę (Pióro).',
      descEn: 'Asymmetric upward burst (Feather).',
      descEs: 'Estallido asimétrico hacia arriba (Pluma).'
    }
  ];

  const FIREWORK_DYES = [
    { id: 'white',      name: 'Biały',         nameEn: 'White',      nameEs: 'Blanco',       hex: '#f0f0f0' },
    { id: 'light_gray', name: 'Jasnoszary',    nameEn: 'Light Gray', nameEs: 'Gris claro',   hex: '#ababab' },
    { id: 'gray',       name: 'Szary',         nameEn: 'Gray',       nameEs: 'Gris',         hex: '#434343' },
    { id: 'black',      name: 'Czarny',        nameEn: 'Black',      nameEs: 'Negro',        hex: '#1e1b1b' },
    { id: 'red',        name: 'Czerwony',      nameEn: 'Red',        nameEs: 'Rojo',         hex: '#b3312c' },
    { id: 'orange',     name: 'Pomarańczowy',  nameEn: 'Orange',     nameEs: 'Naranja',      hex: '#eb8844' },
    { id: 'yellow',     name: 'Żółty',         nameEn: 'Yellow',     nameEs: 'Amarillo',     hex: '#decf2a' },
    { id: 'lime',       name: 'Limonkowy',     nameEn: 'Lime',       nameEs: 'Lima',         hex: '#41cd34' },
    { id: 'green',      name: 'Zielony',       nameEn: 'Green',      nameEs: 'Verde',        hex: '#3b511a' },
    { id: 'cyan',       name: 'Błękitny',      nameEn: 'Cyan',       nameEs: 'Cian',         hex: '#287697' },
    { id: 'light_blue', name: 'Jasnoniebieski', nameEn: 'Light Blue', nameEs: 'Azul claro',  hex: '#6689d3' },
    { id: 'blue',       name: 'Niebieski',     nameEn: 'Blue',       nameEs: 'Azul',         hex: '#253192' },
    { id: 'purple',     name: 'Fioletowy',     nameEn: 'Purple',     nameEs: 'Morado',       hex: '#7b2fbe' },
    { id: 'magenta',    name: 'Karmazynowy',   nameEn: 'Magenta',    nameEs: 'Magenta',      hex: '#c354cd' },
    { id: 'pink',       name: 'Różowy',        nameEn: 'Pink',       nameEs: 'Rosa',         hex: '#d88198' },
    { id: 'brown',      name: 'Brązowy',       nameEn: 'Brown',      nameEs: 'Marrón',       hex: '#51301a' }
  ];

  const FIREWORK_PRESETS = [
    {
      id: 'newyear',
      pl: 'Sylwester (Mix 3 warstw)',
      en: 'New Year (3-layer mix)',
      es: 'Año Nuevo (Mezcla 3 capas)',
      flight: 2,
      explosions: [
        { shape: 'large_ball', colors: ['#fbbf24', '#f8fafc'], fadeColors: ['#f97316'], flicker: true, trail: true },
        { shape: 'star', colors: ['#38bdf8', '#c084fc'], fadeColors: ['#f472b6'], flicker: true, trail: false },
        { shape: 'burst', colors: ['#fde047'], fadeColors: ['#ef4444'], flicker: false, trail: true }
      ]
    },
    {
      id: 'creeper_boom',
      pl: 'Eksplozja Creepera',
      en: 'Creeper Blast',
      es: 'Explosión Creeper',
      flight: 2,
      explosions: [
        { shape: 'creeper', colors: ['#41cd34', '#22c55e'], fadeColors: ['#166534'], flicker: true, trail: false },
        { shape: 'large_ball', colors: ['#f0f0f0', '#decf2a'], fadeColors: ['#eb8844'], flicker: false, trail: true }
      ]
    },
    {
      id: 'cyber_star',
      pl: 'Neonowa Gwiazda',
      en: 'Neon Star',
      es: 'Estrella Neón',
      flight: 2,
      explosions: [
        { shape: 'star', colors: ['#22d3ee', '#e879f9'], fadeColors: ['#3b82f6', '#7b2fbe'], flicker: true, trail: true },
        { shape: 'small_ball', colors: ['#ffffff'], fadeColors: ['#38bdf8'], flicker: true, trail: false }
      ]
    },
    {
      id: 'rainbow_mega',
      pl: 'Tęczowa Supernova',
      en: 'Rainbow Supernova',
      es: 'Supernova Arcoíris',
      flight: 3,
      explosions: [
        { shape: 'large_ball', colors: ['#ef4444', '#f97316', '#facc15'], fadeColors: ['#22c55e', '#38bdf8'], flicker: false, trail: true },
        { shape: 'star', colors: ['#22c55e', '#38bdf8', '#a855f7'], fadeColors: ['#f472b6'], flicker: true, trail: true },
        { shape: 'burst', colors: ['#ffffff'], fadeColors: ['#fde047'], flicker: true, trail: false }
      ]
    },
    {
      id: 'elytra_safe',
      pl: 'Bezpieczna Elytra (0 wybuchów)',
      en: 'Safe Elytra Boost (0 stars)',
      es: 'Impulso Élitros (0 cargas)',
      flight: 3,
      explosions: []
    }
  ];

  /* ------------------------------------------------------------------------
     2. DANE: HOLOGRAMY (text_display 1.19.4+ / armor_stand — PL/EN/ES)
     ------------------------------------------------------------------------ */
  const HOLOGRAM_BILLBOARDS = [
    { id: 'center',     pl: 'Zawsze przodem do gracza (center)',    en: 'Always face player (center)',        es: 'Siempre hacia el jugador (center)' },
    { id: 'vertical',   pl: 'Obrót tylko w poziomie (vertical)',    en: 'Horizontal rotation only (vertical)', es: 'Solo giro horizontal (vertical)' },
    { id: 'horizontal', pl: 'Obrót tylko w pionie (horizontal)',    en: 'Vertical rotation only (horizontal)', es: 'Solo giro vertical (horizontal)' },
    { id: 'fixed',      pl: 'Nieruchomy w przestrzeni (fixed)',     en: 'Fixed direction (fixed)',             es: 'Dirección fija (fixed)' }
  ];

  const HOLOGRAM_ALIGNMENTS = [
    { id: 'center', pl: 'Wyśrodkowany', en: 'Center', es: 'Centrado' },
    { id: 'left',   pl: 'Do lewej',     en: 'Left',   es: 'Izquierda' },
    { id: 'right',  pl: 'Do prawej',    en: 'Right',  es: 'Derecha' }
  ];

  /* ------------------------------------------------------------------------
     3. DANE: MOBY I BOSSOWIE (/summon — PL/EN/ES)
     ------------------------------------------------------------------------ */
  const MOB_CATEGORIES = [
    { id: 'all',     pl: 'Wszystkie',  en: 'All',               es: 'Todos' },
    { id: 'hostile', pl: 'Wrogie',     en: 'Hostile',           es: 'Hostiles' },
    { id: 'boss',    pl: 'Bossowie',   en: 'Bosses',            es: 'Jefes' },
    { id: 'passive', pl: 'Neutralne',  en: 'Passive & Neutral', es: 'Pasivos y neutrales' },
    { id: 'utility', pl: 'Specjalne',  en: 'Special',           es: 'Especiales' }
  ];

  const MOBS = [
    { id: 'zombie',          pl: 'Zombie',                 en: 'Zombie',                es: 'Zombi',                   cat: 'hostile', hp: 20,  dmg: 3,  speed: 0.23, tint: '#22c55e', canEquip: true,  canBaby: true },
    { id: 'skeleton',        pl: 'Szkielet',               en: 'Skeleton',              es: 'Esqueleto',               cat: 'hostile', hp: 20,  dmg: 2,  speed: 0.25, tint: '#cbd5e1', canEquip: true,  canBaby: false },
    { id: 'wither_skeleton', pl: 'Witherowy szkielet',     en: 'Wither Skeleton',       es: 'Esqueleto Wither',        cat: 'hostile', hp: 20,  dmg: 8,  speed: 0.25, tint: '#475569', canEquip: true,  canBaby: false },
    { id: 'creeper',         pl: 'Creeper',                en: 'Creeper',               es: 'Creeper',                 cat: 'hostile', hp: 20,  dmg: 0,  speed: 0.25, tint: '#4ade80', canEquip: false, canBaby: false, special: 'creeper' },
    { id: 'enderman',        pl: 'Enderman',               en: 'Enderman',              es: 'Enderman',                cat: 'hostile', hp: 40,  dmg: 7,  speed: 0.30, tint: '#9333ea', canEquip: false, canBaby: false },
    { id: 'spider',          pl: 'Pająk',                  en: 'Spider',                es: 'Araña',                   cat: 'hostile', hp: 16,  dmg: 2,  speed: 0.30, tint: '#52525b', canEquip: false, canBaby: false },
    { id: 'blaze',           pl: 'Płomyk (Blaze)',         en: 'Blaze',                 es: 'Blaze',                   cat: 'hostile', hp: 20,  dmg: 6,  speed: 0.23, tint: '#f97316', canEquip: false, canBaby: false },
    { id: 'breeze',          pl: 'Wicher (Breeze 1.21+)',  en: 'Breeze (1.21+)',        es: 'Brisa (Breeze 1.21+)',    cat: 'hostile', hp: 30,  dmg: 3,  speed: 0.60, tint: '#93c5fd', canEquip: false, canBaby: false },
    { id: 'piglin_brute',    pl: 'Brutalny Piglin',        en: 'Piglin Brute',          es: 'Piglin bruto',            cat: 'hostile', hp: 50,  dmg: 10, speed: 0.35, tint: '#f59e0b', canEquip: true,  canBaby: false },
    { id: 'pillager',        pl: 'Rozbójnik (Pillager)',   en: 'Pillager',              es: 'Saqueador (Pillager)',    cat: 'hostile', hp: 24,  dmg: 5,  speed: 0.35, tint: '#64748b', canEquip: true,  canBaby: false },
    { id: 'vindicator',      pl: 'Obrońca (Vindicator)',   en: 'Vindicator',            es: 'Vindicador',              cat: 'hostile', hp: 24,  dmg: 13, speed: 0.35, tint: '#94a3b8', canEquip: true,  canBaby: false },
    { id: 'evoker',          pl: 'Przywoływacz (Evoker)',  en: 'Evoker',                es: 'Evocador',                cat: 'hostile', hp: 24,  dmg: 6,  speed: 0.50, tint: '#6366f1', canEquip: true,  canBaby: false },
    { id: 'ravager',         pl: 'Niszczyciel (Ravager)',  en: 'Ravager',               es: 'Devastador (Ravager)',    cat: 'hostile', hp: 100, dmg: 12, speed: 0.30, tint: '#71717a', canEquip: false, canBaby: false },
    { id: 'witch',           pl: 'Wiedźma',                en: 'Witch',                 es: 'Bruja',                   cat: 'hostile', hp: 26,  dmg: 2,  speed: 0.25, tint: '#7c3aed', canEquip: false, canBaby: false },
    { id: 'phantom',         pl: 'Fantom',                 en: 'Phantom',               es: 'Fantasma (Phantom)',      cat: 'hostile', hp: 20,  dmg: 6,  speed: 0.30, tint: '#38bdf8', canEquip: false, canBaby: false },
    { id: 'shulker',         pl: 'Shulker',                en: 'Shulker',               es: 'Shulker',                 cat: 'hostile', hp: 30,  dmg: 4,  speed: 0.00, tint: '#a855f7', canEquip: false, canBaby: false },
    { id: 'slime',           pl: 'Szlam (Slime)',          en: 'Slime',                 es: 'Slime',                   cat: 'hostile', hp: 16,  dmg: 4,  speed: 0.40, tint: '#4ade80', canEquip: false, canBaby: false, special: 'slime' },
    { id: 'magma_cube',      pl: 'Kostka magmy',           en: 'Magma Cube',            es: 'Cubo de magma',           cat: 'hostile', hp: 16,  dmg: 6,  speed: 0.40, tint: '#ea580c', canEquip: false, canBaby: false, special: 'slime' },
    { id: 'warden',          pl: 'Nadzorca (Warden)',      en: 'Warden',                es: 'Warden',                  cat: 'boss',    hp: 500, dmg: 30, speed: 0.30, tint: '#0d9488', canEquip: false, canBaby: false },
    { id: 'wither',          pl: 'Wither',                 en: 'Wither',                es: 'Wither',                  cat: 'boss',    hp: 300, dmg: 8,  speed: 0.60, tint: '#334155', canEquip: false, canBaby: false },
    { id: 'ender_dragon',    pl: 'Smok Endu',              en: 'Ender Dragon',          es: 'Dragón del End',          cat: 'boss',    hp: 200, dmg: 10, speed: 0.70, tint: '#7e22ce', canEquip: false, canBaby: false },
    { id: 'elder_guardian',  pl: 'Prastrażnik',            en: 'Elder Guardian',        es: 'Guardián anciano',        cat: 'boss',    hp: 80,  dmg: 8,  speed: 0.30, tint: '#94a3b8', canEquip: false, canBaby: false },
    { id: 'giant',           pl: 'Gigant (Giant)',         en: 'Giant',                 es: 'Gigante',                 cat: 'boss',    hp: 100, dmg: 50, speed: 0.50, tint: '#16a34a', canEquip: true,  canBaby: false },
    { id: 'iron_golem',      pl: 'Żelazny Golem',          en: 'Iron Golem',            es: 'Gólem de hierro',         cat: 'passive', hp: 100, dmg: 15, speed: 0.25, tint: '#e4e4e7', canEquip: false, canBaby: false },
    { id: 'villager',        pl: 'Osadnik (Villager)',     en: 'Villager',              es: 'Aldeano',                 cat: 'passive', hp: 20,  dmg: 0,  speed: 0.50, tint: '#a16207', canEquip: false, canBaby: true },
    { id: 'wolf',            pl: 'Wilk',                   en: 'Wolf',                  es: 'Lobo',                    cat: 'passive', hp: 8,   dmg: 4,  speed: 0.30, tint: '#d6d3d1', canEquip: false, canBaby: true },
    { id: 'horse',           pl: 'Koń',                    en: 'Horse',                 es: 'Caballo',                 cat: 'passive', hp: 30,  dmg: 0,  speed: 0.25, tint: '#92400e', canEquip: false, canBaby: true },
    { id: 'allay',           pl: 'Otuszek (Allay)',        en: 'Allay',                 es: 'Allay',                   cat: 'passive', hp: 20,  dmg: 0,  speed: 0.30, tint: '#38bdf8', canEquip: true,  canBaby: false },
    { id: 'axolotl',         pl: 'Aksolotl',               en: 'Axolotl',               es: 'Ajolote',                 cat: 'passive', hp: 14,  dmg: 2,  speed: 0.30, tint: '#f472b6', canEquip: false, canBaby: true },
    { id: 'armor_stand',     pl: 'Stojak na zbroję',       en: 'Armor Stand',           es: 'Soporte de armadura',     cat: 'utility', hp: 20,  dmg: 0,  speed: 0.00, tint: '#b58d52', canEquip: true,  canBaby: false, special: 'armor_stand' }
  ];

  const MOB_FLAGS = [
    {
      id: 'PersistenceRequired',
      pl: 'Nie znika (PersistenceRequired)', en: 'Never Despawn (Persistence)', es: 'No desaparece (Persistence)',
      tip: 'Mob nigdy nie zdespawnuje się, nawet gdy gracze odejdą daleko.',
      tipEn: 'Prevents the mob from ever despawning when players move far away.',
      tipEs: 'Evita que el mob desaparezca cuando los jugadores se alejan.'
    },
    {
      id: 'NoAI',
      pl: 'Bez AI (Stoi w miejscu)', en: 'No AI (Frozen)', es: 'Sin IA (Inmóvil)',
      tip: 'Wyłącza ruch, ataki i grawitację AI — idealne pod posągi i NPC.',
      tipEn: 'Disables movement, attacks, and AI logic — great for statues and NPCs.',
      tipEs: 'Desactiva movimiento, ataques e IA — ideal para estatuas y NPCs.'
    },
    {
      id: 'Invulnerable',
      pl: 'Nieśmiertelny (Invulnerable)', en: 'Invulnerable', es: 'Invulnerable',
      tip: 'Gracze w trybie Survival nie mogą mu zadać żadnych obrażeń.',
      tipEn: 'Survival players cannot deal any damage to this mob.',
      tipEs: 'Los jugadores en Supervivencia no pueden hacerle daño.'
    },
    {
      id: 'Silent',
      pl: 'Cichy (Silent)', en: 'Silent', es: 'Silencioso',
      tip: 'Mob nie wydaje żadnych dźwięków.',
      tipEn: 'Mutes all mob sound effects.',
      tipEs: 'Silencia todos los sonidos del mob.'
    },
    {
      id: 'Glowing',
      pl: 'Świecąca obwódka (Glowing)', en: 'Glowing Outline', es: 'Contorno brillante (Glowing)',
      tip: 'Podświetla kontur moba (widoczny nawet przez ściany).',
      tipEn: 'Adds a glowing outline visible even through walls.',
      tipEs: 'Añade un contorno brillante visible incluso a través de paredes.'
    },
    {
      id: 'NoGravity',
      pl: 'Brak grawitacji (NoGravity)', en: 'No Gravity', es: 'Sin gravedad',
      tip: 'Mob lewituje w punkcie spawnu i nie spada w dół.',
      tipEn: 'The mob floats in place instead of falling.',
      tipEs: 'El mob flota en el aire sin caer.'
    },
    {
      id: 'IsBaby',
      pl: 'Mała wersja (IsBaby)', en: 'Baby Variant', es: 'Versión bebé (IsBaby)',
      tip: 'Zmienia moba w szybką, małą wersję (dla Zombie, Osadników itp.).',
      tipEn: 'Turns supported mobs (Zombie, Villager, Wolf, etc.) into baby variants.',
      tipEs: 'Convierte mobs compatibles (Zombi, Aldeano, etc.) en bebés.'
    },
    {
      id: 'CanPickUpLoot',
      pl: 'Podnosi przedmioty', en: 'Can Pick Up Loot', es: 'Puede recoger objetos',
      tip: 'Pozwala mobowi podnosić lepszą broń i zbroję z ziemi.',
      tipEn: 'Allows the mob to pick up weapons and armor from the ground.',
      tipEs: 'Permite al mob recoger armas y armaduras del suelo.'
    },
    {
      id: 'LeftHanded',
      pl: 'Leworęczny (LeftHanded)', en: 'Left-Handed', es: 'Zurdo (LeftHanded)',
      tip: 'Mob trzyma główną broń w lewej ręce.',
      tipEn: 'Mob holds its main weapon in its left hand.',
      tipEs: 'El mob sostiene su arma principal con la mano izquierda.'
    }
  ];

  const MOB_EFFECTS = [
    { id: 'strength',        legacyNum: 5,  pl: 'Siła (Strength)',        en: 'Strength',        es: 'Fuerza',                  color: '#dc2626' },
    { id: 'speed',           legacyNum: 1,  pl: 'Szybkość (Speed)',       en: 'Speed',           es: 'Velocidad',               color: '#38bdf8' },
    { id: 'resistance',      legacyNum: 11, pl: 'Odporność (Resistance)', en: 'Resistance',      es: 'Resistencia',             color: '#6366f1' },
    { id: 'fire_resistance', legacyNum: 12, pl: 'Odporność na ogień',     en: 'Fire Resistance', es: 'Resistencia al fuego',    color: '#f97316' },
    { id: 'regeneration',    legacyNum: 10, pl: 'Regeneracja',            en: 'Regeneration',    es: 'Regeneración',            color: '#ec4899' },
    { id: 'invisibility',    legacyNum: 14, pl: 'Niewidzialność',         en: 'Invisibility',    es: 'Invisibilidad',           color: '#94a3b8' },
    { id: 'jump_boost',      legacyNum: 8,  pl: 'Wysoki skok',            en: 'Jump Boost',      es: 'Salto mejorado',          color: '#4ade80' },
    { id: 'slow_falling',    legacyNum: 28, pl: 'Powolne opadanie',       en: 'Slow Falling',    es: 'Caída lenta',             color: '#e2e8f0' },
    { id: 'water_breathing', legacyNum: 13, pl: 'Oddychanie pod wodą',    en: 'Water Breathing', es: 'Respiración acuática',    color: '#0ea5e9' }
  ];

  const MOB_EQUIP_SLOTS = [
    { id: 'mainhand', pl: 'Główna ręka', en: 'Main Hand',  es: 'Mano principal',  catHint: 'weapons' },
    { id: 'offhand',  pl: 'Druga ręka',  en: 'Off Hand',   es: 'Mano secundaria', catHint: 'weapons' },
    { id: 'head',     pl: 'Hełm',        en: 'Helmet',     es: 'Casco',           catHint: 'armor' },
    { id: 'chest',    pl: 'Napierśnik',  en: 'Chestplate', es: 'Pechera',         catHint: 'armor' },
    { id: 'legs',     pl: 'Nogawice',    en: 'Leggings',   es: 'Pantalones',      catHint: 'armor' },
    { id: 'feet',     pl: 'Buty',        en: 'Boots',      es: 'Botas',           catHint: 'armor' }
  ];

  const MOB_ATTR_MAP = {
    max_health:           { v1215: 'minecraft:max_health',           v1205: 'minecraft:generic.max_health',           v116: 'minecraft:generic.max_health',           v112: 'generic.maxHealth' },
    attack_damage:        { v1215: 'minecraft:attack_damage',        v1205: 'minecraft:generic.attack_damage',        v116: 'minecraft:generic.attack_damage',        v112: 'generic.attackDamage' },
    movement_speed:       { v1215: 'minecraft:movement_speed',       v1205: 'minecraft:generic.movement_speed',       v116: 'minecraft:generic.movement_speed',       v112: 'generic.movementSpeed' },
    armor:                { v1215: 'minecraft:armor',                v1205: 'minecraft:generic.armor',                v116: 'minecraft:generic.armor',                v112: 'generic.armor' },
    knockback_resistance: { v1215: 'minecraft:knockback_resistance', v1205: 'minecraft:generic.knockback_resistance', v116: 'minecraft:generic.knockback_resistance', v112: 'generic.knockbackResistance' },
    scale:                { v1215: 'minecraft:scale',                v1205: 'minecraft:generic.scale',                v116: null,                                     v112: null }
  };

  /* ------------------------------------------------------------------------
     4. POMOCNIKI SNBT / JSON / KOLORÓW
     ------------------------------------------------------------------------ */
  function normalizeHex(hex) {
    return CoreEngine.normalizeHex ? CoreEngine.normalizeHex(hex) : '#ffffff';
  }

  function hexToRgb(hex) {
    const clean = normalizeHex(hex).replace('#', '');
    return {
      r: parseInt(clean.slice(0, 2), 16) || 0,
      g: parseInt(clean.slice(2, 4), 16) || 0,
      b: parseInt(clean.slice(4, 6), 16) || 0
    };
  }

  function hexToMcDecimal(hex) {
    const { r, g, b } = hexToRgb(hex);
    return (r << 16) | (g << 8) | b;
  }

  function hexAlphaToSignedArgb(hex, alphaPercent) {
    const { r, g, b } = hexToRgb(hex);
    const a = Math.max(0, Math.min(255, Math.round((Number(alphaPercent) / 100) * 255)));
    return ((a << 24) | (r << 16) | (g << 8) | b) | 0;
  }

  function escSnbtStr(str) {
    return `"${String(str || '')
      .replace(/\\/g, '\\\\')
      .replace(/"/g, '\\"')
      .replace(/\n/g, '\\n')}"`;
  }

  function escSingleQuoted(str) {
    return `'${String(str || '')
      .replace(/\\/g, '\\\\')
      .replace(/'/g, "\\'")}'`;
  }

  function hexToClosestMcColor(hex) {
    const { r, g, b } = hexToRgb(hex);
    let best = Data.MC_COLORS[15];
    let bestDist = Infinity;
    for (let i = 0; i < Data.MC_COLORS.length; i++) {
      const c = Data.MC_COLORS[i];
      const cr = hexToRgb(c.hex);
      const d = (r - cr.r) ** 2 + (g - cr.g) ** 2 + (b - cr.b) ** 2;
      if (d < bestDist) {
        bestDist = d;
        best = c;
      }
    }
    return best;
  }

  function buildJsonObjFromSegments(segments, ver, forceNonItalic) {
    const expanded = CoreEngine.expandSegments(segments, ver.supportsHex);
    if (!expanded.length) return { text: '' };

    const parts = expanded.map((seg) => {
      const obj = {};
      if (seg.type === 'selector') obj.selector = seg.selector || '@p';
      else if (seg.type === 'score') obj.score = { name: seg.scoreName || '@p', objective: seg.scoreObjective || 'punkty' };
      else if (seg.type === 'keybind') obj.keybind = seg.keybind || 'key.jump';
      else if (seg.type === 'translate') obj.translate = seg.translate || '';
      else obj.text = seg.text !== undefined ? String(seg.text) : '';

      if (seg.colorMode === 'mc' && seg.color) obj.color = seg.color;
      else if ((seg.colorMode === 'hex' || seg.colorMode === 'gradient') && seg.previewHex) {
        obj.color = ver.supportsHex ? normalizeHex(seg.previewHex) : hexToClosestMcColor(seg.previewHex).id;
      }

      if (seg.bold) obj.bold = true;
      if (seg.italic) obj.italic = true;
      else if (forceNonItalic) obj.italic = false;
      if (seg.underlined) obj.underlined = true;
      if (seg.strikethrough) obj.strikethrough = true;
      if (seg.obfuscated) obj.obfuscated = true;
      return obj;
    });

    if (parts.length === 1) return parts[0];
    const root = { text: '', extra: parts };
    if (forceNonItalic) root.italic = false;
    return root;
  }

  function objToSnbt(obj) {
    if (obj === null || obj === undefined) return '""';
    if (typeof obj === 'boolean') return obj ? '1b' : '0b';
    if (typeof obj === 'number') return String(obj);
    if (typeof obj === 'string') return escSnbtStr(obj);
    if (Array.isArray(obj)) return `[${obj.map(objToSnbt).join(',')}]`;
    const entries = Object.keys(obj)
      .filter((k) => obj[k] !== undefined)
      .map((k) => `${k}:${objToSnbt(obj[k])}`);
    return `{${entries.join(',')}}`;
  }

  function buildLegacySectionText(segments) {
    const expanded = CoreEngine.expandSegments(segments, false);
    return expanded
      .map((seg) => {
        let codes = '';
        if (seg.colorMode === 'mc' && seg.color) {
          const mc = Data.getColor(seg.color);
          if (mc) codes += `§${mc.code}`;
        } else if ((seg.colorMode === 'hex' || seg.colorMode === 'gradient') && seg.previewHex) {
          codes += `§${hexToClosestMcColor(seg.previewHex).code}`;
        }
        if (seg.bold) codes += '§l';
        if (seg.italic) codes += '§o';
        if (seg.underlined) codes += '§n';
        if (seg.strikethrough) codes += '§m';
        if (seg.obfuscated) codes += '§k';
        const txt = seg.type === 'text' ? String(seg.text || '') : (seg.selector || seg.translate || '');
        return codes + txt;
      })
      .join('');
  }

  function serializeTextForVersion(segments, ver, forceNonItalic) {
    if (ver.format === 'nbt-1.12') {
      return escSnbtStr(buildLegacySectionText(segments));
    }
    const obj = buildJsonObjFromSegments(segments, ver, forceNonItalic);
    if (ver.snbtTextComponents) {
      return objToSnbt(obj);
    }
    return escSingleQuoted(JSON.stringify(obj));
  }

  function getCommandPrefix(serverModeId, notes, lang) {
    if (serverModeId === 'plugin_safe') return '/minecraft:';
    if (serverModeId === 'essentials') {
      notes.push(
        locText(
          'Tryb EssentialsX: dla zaawansowanych tagów NBT/komponentów użyto bezpiecznego prefiksu /minecraft:, aby plugin nie wyciął parametrów.',
          'EssentialsX mode: safe /minecraft: prefix is used so plugins do not strip advanced NBT/component tags.',
          'Modo EssentialsX: se usa el prefijo seguro /minecraft: para evitar que el plugin elimine los tags avanzados.',
          lang
        )
      );
      return '/minecraft:';
    }
    return '/';
  }

  /* ------------------------------------------------------------------------
     5. KOMPILATOR 1: FAJERWERKI (/give ORAZ /summon firework_rocket)
     ------------------------------------------------------------------------ */
  function compileFirework(fw, versionId, serverModeId, lang) {
    const ver = Data.getVersion(versionId);
    const warnings = [];
    const notes = [];
    const prefix = getCommandPrefix(serverModeId, notes, lang);

    const mode = fw.mode === 'summon' ? 'summon' : 'give';
    const target = String(fw.target || '@p').trim() || '@p';
    const coords = String(fw.coords || '~ ~1 ~').trim() || '~ ~1 ~';
    const count = Math.max(1, Math.min(6400, parseInt(fw.count, 10) || 1));
    const flight = Math.max(1, Math.min(127, parseInt(fw.flight, 10) || 1));
    const lifeTime = Math.max(0, Math.min(400, parseInt(fw.lifeTime, 10) || (flight * 15)));
    const explosions = Array.isArray(fw.explosions) ? fw.explosions : [];

    if (explosions.length === 0) {
      notes.push(
        locText(
          'Brak ładunków wybuchowych — rakieta nie zadaje obrażeń i świetnie nadaje się do bezpiecznego lotu z Elytrą.',
          'No explosion stars — rocket deals zero blast damage, ideal for safe Elytra boosting.',
          'Sin cargas explosivas — el cohete no hace daño y es perfecto para volar con Élitros.',
          lang
        )
      );
    }

    // --- 1.20.5 – 26.x (Data Components: minecraft:fireworks) ---
    if (ver.supportsComponents) {
      const expSnbt = explosions.map((ex) => {
        const shape = FIREWORK_SHAPES.some((s) => s.id === ex.shape) ? ex.shape : 'small_ball';
        const cols = (Array.isArray(ex.colors) && ex.colors.length ? ex.colors : ['#ffffff']).map(hexToMcDecimal);
        const fields = [`shape:${escSnbtStr(shape)}`, `colors:[${cols.join(',')}]`];
        if (Array.isArray(ex.fadeColors) && ex.fadeColors.length) {
          fields.push(`fade_colors:[${ex.fadeColors.map(hexToMcDecimal).join(',')}]`);
        }
        if (ex.flicker) fields.push('has_twinkle:true');
        if (ex.trail) fields.push('has_trail:true');
        return `{${fields.join(',')}}`;
      });

      const fwBody = [`flight_duration:${flight}`, `explosions:[${expSnbt.join(',')}]`];
      const compMapEntries = [`"minecraft:fireworks":{${fwBody.join(',')}}`];
      const giveCompParts = [`minecraft:fireworks={${fwBody.join(',')}}`];

      if (CoreEngine.hasAnyContent(fw.nameSegments)) {
        const nameVal = serializeTextForVersion(fw.nameSegments, ver, true);
        giveCompParts.push(`minecraft:custom_name=${nameVal}`);
        compMapEntries.push(`"minecraft:custom_name":${nameVal}`);
      }

      if (mode === 'summon') {
        const entityTags = [
          `LifeTime:${lifeTime}`,
          `FireworksItem:{id:"minecraft:firework_rocket",count:1,components:{${compMapEntries.join(',')}}}`
        ];
        if (fw.shotAtAngle) entityTags.unshift('ShotAtAngle:1b');
        const cmd = `${prefix}summon minecraft:firework_rocket ${coords} {${entityTags.join(',')}}`;
        return { commands: [cmd], warnings, notes };
      }

      const cmd = `${prefix}give ${target} minecraft:firework_rocket[${giveCompParts.join(',')}] ${count}`;
      return { commands: [cmd], warnings, notes };
    }

    // --- 1.8 – 1.20.4 (Klasyczne NBT: Fireworks:{Flight, Explosions}) ---
    const expSnbt = explosions.map((ex) => {
      const shapeMeta = FIREWORK_SHAPES.find((s) => s.id === ex.shape) || FIREWORK_SHAPES[0];
      const cols = (Array.isArray(ex.colors) && ex.colors.length ? ex.colors : ['#ffffff']).map(hexToMcDecimal);
      const fields = [`Type:${shapeMeta.legacyId}b`, `Colors:[I;${cols.join(',')}]`];
      if (Array.isArray(ex.fadeColors) && ex.fadeColors.length) {
        fields.push(`FadeColors:[I;${ex.fadeColors.map(hexToMcDecimal).join(',')}]`);
      }
      if (ex.flicker) fields.push('Flicker:1b');
      if (ex.trail) fields.push('Trail:1b');
      return `{${fields.join(',')}}`;
    });

    const fwBody = [`Flight:${flight}b`];
    if (expSnbt.length) fwBody.push(`Explosions:[${expSnbt.join(',')}]`);

    const nbtParts = [`Fireworks:{${fwBody.join(',')}}`];
    if (CoreEngine.hasAnyContent(fw.nameSegments)) {
      nbtParts.push(`display:{Name:${serializeTextForVersion(fw.nameSegments, ver, true)}}`);
    }
    const nbtStr = `{${nbtParts.join(',')}}`;

    if (mode === 'summon') {
      const entityId = ver.format === 'nbt-1.12' ? 'minecraft:fireworks_rocket' : 'minecraft:firework_rocket';
      const itemId = ver.format === 'nbt-1.12' ? 'minecraft:fireworks' : 'minecraft:firework_rocket';
      const entityTags = [
        `LifeTime:${lifeTime}`,
        `FireworksItem:{id:${escSnbtStr(itemId)},Count:1b,tag:${nbtStr}}`
      ];
      if (fw.shotAtAngle && ver.format !== 'nbt-1.12') entityTags.unshift('ShotAtAngle:1b');
      const cmd = `${prefix}summon ${entityId} ${coords} {${entityTags.join(',')}}`;
      return { commands: [cmd], warnings, notes };
    }

    if (ver.format === 'nbt-1.12') {
      const cmd = `${prefix}give ${target} minecraft:fireworks ${count} 0 ${nbtStr}`;
      return { commands: [cmd], warnings, notes };
    }

    const cmd = `${prefix}give ${target} minecraft:firework_rocket${nbtStr} ${count}`;
    return { commands: [cmd], warnings, notes };
  }

  /* ------------------------------------------------------------------------
     6. KOMPILATOR 2: HOLOGRAMY (text_display 1.19.4+ / armor_stand)
     ------------------------------------------------------------------------ */
  function compileHologram(holo, versionId, serverModeId, lang) {
    const ver = Data.getVersion(versionId);
    const warnings = [];
    const notes = [];
    const prefix = getCommandPrefix(serverModeId, notes, lang);
    const coords = String(holo.coords || '~ ~2 ~').trim() || '~ ~2 ~';
    const lines = (Array.isArray(holo.lines) ? holo.lines : []).filter((l) => CoreEngine.hasAnyContent(l));

    if (!lines.length) {
      warnings.push(
        locText(
          'Hologram nie ma żadnej treści — dodaj przynajmniej jedną linijkę tekstu w Etapie 2.',
          'The hologram has no text yet — add at least one line in Step 2.',
          'El holograma no tiene texto — añade al menos una línea en el Paso 2.',
          lang
        )
      );
    }

    const supportsTextDisplay = ver.format === 'components-snbt' || ver.format === 'components-json' || ver.format === 'nbt-1.20';
    let mode = holo.engine === 'armor_stand' ? 'armor_stand' : 'text_display';

    if (mode === 'text_display' && !supportsTextDisplay) {
      mode = 'armor_stand';
      warnings.push(
        locText(
          `Wersja ${ver.shortLabel} nie obsługuje bytu text_display (1.19.4+) — przełączono na niewidzialne Armor Standy.`,
          `Version ${ver.shortLabel} does not support text_display (1.19.4+) — switched automatically to invisible Armor Stands.`,
          `La versión ${ver.shortLabel} no soporta text_display (1.19.4+) — cambiado automáticamente a Armor Stands invisibles.`,
          lang
        )
      );
    }

    if (mode === 'text_display') {
      const combined = [];
      lines.forEach((lineSegs, idx) => {
        if (idx > 0) combined.push(CoreEngine.createDefaultSegment({ text: '\n', colorMode: 'none' }));
        lineSegs.forEach((s) => combined.push(s));
      });

      const textVal = serializeTextForVersion(combined.length ? combined : [CoreEngine.createDefaultSegment({ text: 'Hologram' })], ver, false);
      const billboard = HOLOGRAM_BILLBOARDS.some((b) => b.id === holo.billboard) ? holo.billboard : 'center';
      const alignment = HOLOGRAM_ALIGNMENTS.some((a) => a.id === holo.alignment) ? holo.alignment : 'center';
      const scale = Math.max(0.2, Math.min(8, Number(holo.scale) || 1));
      const lineWidth = Math.max(60, Math.min(600, parseInt(holo.lineWidth, 10) || 220));
      const bgAlpha = Math.max(0, Math.min(100, Number(holo.bgAlpha ?? 40)));
      const bgInt = bgAlpha === 0 ? 0 : hexAlphaToSignedArgb(holo.bgColor || '#000000', bgAlpha);
      const yaw = Number(holo.yaw) || 0;
      const pitch = Number(holo.pitch) || 0;

      const tags = [
        `text:${textVal}`,
        `billboard:${escSnbtStr(billboard)}`,
        `alignment:${escSnbtStr(alignment)}`,
        `line_width:${lineWidth}`,
        `background:${bgInt}`,
        `shadow:${holo.shadow ? '1b' : '0b'}`,
        `see_through:${holo.seeThrough ? '1b' : '0b'}`
      ];

      if (scale !== 1) {
        const sf = `${Number(scale.toFixed(2))}f`;
        tags.push(`transformation:{left_rotation:[0f,0f,0f,1f],right_rotation:[0f,0f,0f,1f],translation:[0f,0f,0f],scale:[${sf},${sf},${sf}]}`);
      }
      if (billboard === 'fixed' && (yaw !== 0 || pitch !== 0)) {
        tags.push(`Rotation:[${yaw}f,${pitch}f]`);
      }

      notes.push(
        locText(
          'Usuwanie najbliższego hologramu: /kill @e[type=minecraft:text_display,sort=nearest,limit=1]',
          'Remove nearest hologram: /kill @e[type=minecraft:text_display,sort=nearest,limit=1]',
          'Eliminar el holograma más cercano: /kill @e[type=minecraft:text_display,sort=nearest,limit=1]',
          lang
        )
      );
      const cmd = `${prefix}summon minecraft:text_display ${coords} {${tags.join(',')}}`;
      return { commands: [cmd], warnings, notes };
    }

    const activeLines = lines.length ? lines : [[CoreEngine.createDefaultSegment({ text: 'Hologram' })]];
    const parsedCoords = parseCoordTriplet(coords);
    const spacing = 0.28;

    const commands = activeLines.map((lineSegs, idx) => {
      const yOffset = Number(((activeLines.length - 1 - idx) * spacing).toFixed(2));
      const lineCoords = formatCoordWithYOffset(parsedCoords, yOffset);
      const nameVal = serializeTextForVersion(lineSegs, ver, false);
      const tags = [
        'Invisible:1b',
        'Marker:1b',
        'NoGravity:1b',
        'Invulnerable:1b',
        'CustomNameVisible:1b',
        `CustomName:${nameVal}`
      ];
      return `${prefix}summon minecraft:armor_stand ${lineCoords} {${tags.join(',')}}`;
    });

    if (commands.length > 1) {
      notes.push(
        locText(
          `Tryb Armor Stand generuje ${commands.length} osobne komendy (po jednej na linię, odstęp 0.28 bloku).`,
          `Armor Stand mode generates ${commands.length} separate commands (one per line, 0.28 block spacing).`,
          `El modo Armor Stand genera ${commands.length} comandos separados (uno por línea, 0.28 bloques de espacio).`,
          lang
        )
      );
    }
    notes.push(
      locText(
        'Usuwanie najbliższego Armor Standa: /kill @e[type=minecraft:armor_stand,distance=..3]',
        'Remove nearest Armor Stand: /kill @e[type=minecraft:armor_stand,distance=..3]',
        'Eliminar Armor Stand cercano: /kill @e[type=minecraft:armor_stand,distance=..3]',
        lang
      )
    );
    return { commands, warnings, notes };
  }

  function parseCoordTriplet(str) {
    const parts = String(str || '~ ~2 ~').trim().split(/\s+/);
    return [parts[0] || '~', parts[1] || '~2', parts[2] || '~'];
  }

  function formatCoordWithYOffset(triplet, deltaY) {
    const [x, yStr, z] = triplet;
    if (!deltaY) return `${x} ${yStr} ${z}`;
    if (yStr.startsWith('~') || yStr.startsWith('^')) {
      const pfx = yStr[0];
      const base = parseFloat(yStr.slice(1)) || 0;
      const sum = Number((base + deltaY).toFixed(2));
      return `${x} ${pfx}${sum === 0 ? '' : sum} ${z}`;
    }
    const baseNum = parseFloat(yStr);
    if (!Number.isNaN(baseNum)) {
      return `${x} ${Number((baseNum + deltaY).toFixed(2))} ${z}`;
    }
    return `${x} ${yStr} ${z}`;
  }

  /* ------------------------------------------------------------------------
     7. KOMPILATOR 3: MOBY I BOSSOWIE (/summon)
     ------------------------------------------------------------------------ */
  function serializeMobEquipItem(slotData, ver) {
    const rawId = String(slotData && slotData.id ? slotData.id : '').replace(/^minecraft:/, '').trim();
    if (!rawId) return null;

    const fullId = rawId.includes(':') ? rawId : `minecraft:${rawId}`;
    const enchId = String(slotData.enchantId || '').replace(/^minecraft:/, '').trim();
    const enchLvl = Math.max(0, Math.min(255, parseInt(slotData.enchantLvl, 10) || 0));

    if (ver.supportsComponents) {
      const parts = [`id:${escSnbtStr(fullId)}`, 'count:1'];
      if (enchId && enchLvl > 0) {
        if (ver.flatEnchantments) {
          parts.push(`components:{"minecraft:enchantments":{"minecraft:${enchId}":${enchLvl}}}`);
        } else {
          parts.push(`components:{"minecraft:enchantments":{levels:{"minecraft:${enchId}":${enchLvl}}}}`);
        }
      }
      return `{${parts.join(',')}}`;
    }

    const parts = [`id:${escSnbtStr(fullId)}`, 'Count:1b'];
    if (enchId && enchLvl > 0) {
      if (ver.format === 'nbt-1.12') {
        const em = Data.getEnchant(enchId);
        if (em && em.legacyId !== null) {
          parts.push(`tag:{ench:[{id:${em.legacyId}s,lvl:${enchLvl}s}]}`);
        }
      } else {
        parts.push(`tag:{Enchantments:[{id:${escSnbtStr('minecraft:' + enchId)},lvl:${enchLvl}s}]}`);
      }
    }
    return `{${parts.join(',')}}`;
  }

  function compileMob(mob, versionId, serverModeId, lang) {
    const ver = Data.getVersion(versionId);
    const warnings = [];
    const notes = [];
    const prefix = getCommandPrefix(serverModeId, notes, lang);
    const coords = String(mob.coords || '~ ~1 ~').trim() || '~ ~1 ~';
    const mobId = String(mob.mobId || 'zombie').replace(/^minecraft:/, '').trim() || 'zombie';
    const mobMeta = MOBS.find((m) => m.id === mobId);

    const tags = [];

    if (CoreEngine.hasAnyContent(mob.nameSegments)) {
      tags.push(`CustomName:${serializeTextForVersion(mob.nameSegments, ver, false)}`);
      if (mob.nameVisible) tags.push('CustomNameVisible:1b');
    }

    const flags = Array.isArray(mob.flags) ? mob.flags : [];
    flags.forEach((fl) => {
      if (fl === 'IsBaby') {
        if (mobId === 'villager' || mobId === 'horse' || mobId === 'wolf' || mobId === 'axolotl') {
          tags.push('Age:-24000');
        } else {
          tags.push('IsBaby:1b');
        }
      } else {
        tags.push(`${fl}:1b`);
      }
    });

    if (mobId === 'creeper' && mob.poweredCreeper) tags.push('powered:1b');
    if ((mobId === 'slime' || mobId === 'magma_cube') && Number(mob.slimeSize) > 0) {
      tags.push(`Size:${Math.max(0, Math.min(20, parseInt(mob.slimeSize, 10) || 2))}`);
    }
    if (mobId === 'armor_stand') {
      tags.push('ShowArms:1b');
    }

    const hp = Number(mob.hp);
    const hasCustomHp = !Number.isNaN(hp) && hp > 0 && (!mobMeta || hp !== mobMeta.hp);
    const attrEntries = [];

    function pushAttr(key, value) {
      if (value === '' || value === null || value === undefined || Number.isNaN(Number(value))) return;
      const map = MOB_ATTR_MAP[key];
      if (!map) return;

      let attrId;
      if (ver.noGenericAttrPrefix) attrId = map.v1215;
      else if (ver.supportsComponents) attrId = map.v1205;
      else if (ver.format === 'nbt-1.12') attrId = map.v112;
      else attrId = map.v116;

      if (!attrId) {
        if (key === 'scale') {
          warnings.push(
            locText(
              `Atrybut skali (scale) wymaga Minecraft 1.20.5+ — pominięto dla wersji ${ver.shortLabel}.`,
              `The scale attribute requires Minecraft 1.20.5+ — omitted for ${ver.shortLabel}.`,
              `El atributo de escala requiere Minecraft 1.20.5+ — omitido para ${ver.shortLabel}.`,
              lang
            )
          );
        }
        return;
      }

      const numStr = `${Number(Number(value).toFixed(3))}d`;
      if (ver.noGenericAttrPrefix || ver.format === 'components-json') {
        attrEntries.push(`{id:${escSnbtStr(attrId)},base:${numStr}}`);
      } else {
        attrEntries.push(`{Name:${escSnbtStr(attrId)},Base:${numStr}}`);
      }
    }

    if (hasCustomHp) {
      pushAttr('max_health', hp);
      tags.push(`Health:${Number(hp.toFixed(1))}f`);
    }
    if (mob.dmg !== '' && mob.dmg !== null && mob.dmg !== undefined && (!mobMeta || Number(mob.dmg) !== mobMeta.dmg)) {
      pushAttr('attack_damage', mob.dmg);
    }
    if (mob.armor !== '' && Number(mob.armor) > 0) {
      pushAttr('armor', mob.armor);
    }
    if (mob.speed !== '' && mob.speed !== null && mob.speed !== undefined && (!mobMeta || Number(mob.speed) !== mobMeta.speed)) {
      pushAttr('movement_speed', mob.speed);
    }
    if (mob.kbRes !== '' && Number(mob.kbRes) > 0) {
      pushAttr('knockback_resistance', Math.max(0, Math.min(1, Number(mob.kbRes))));
    }
    if (mob.scale !== '' && Number(mob.scale) && Number(mob.scale) !== 1) {
      pushAttr('scale', mob.scale);
    }

    if (attrEntries.length) {
      const attrTag = (ver.noGenericAttrPrefix || ver.format === 'components-json') ? 'attributes' : 'Attributes';
      tags.push(`${attrTag}:[${attrEntries.join(',')}]`);
      if (ver.format === 'components-json') {
        notes.push(
          locText(
            'Wersja 1.20.5–1.21.4: użyto składni attributes. Na 1.21.2–1.21.4 usuń prefiks „generic.” lub wybierz profil 1.21.5+.',
            'Version 1.20.5–1.21.4: uses attributes syntax. On 1.21.2–1.21.4 remove the "generic." prefix or pick 1.21.5+.',
            'Versión 1.20.5–1.21.4: en 1.21.2–1.21.4 quita el prefijo "generic." o elige el perfil 1.21.5+.',
            lang
          )
        );
      }
    }

    const eq = mob.equipment || {};
    const dropPct = mob.dropChance !== '' && mob.dropChance !== undefined ? Math.max(0, Math.min(100, Number(mob.dropChance))) : null;
    const dropFloat = dropPct !== null ? `${Number((dropPct / 100).toFixed(3))}f` : null;

    if (ver.format === 'components-snbt') {
      const eqParts = [];
      const dropParts = [];
      ['mainhand', 'offhand', 'head', 'chest', 'legs', 'feet'].forEach((slot) => {
        const ser = serializeMobEquipItem(eq[slot], ver);
        if (ser) {
          eqParts.push(`${slot}:${ser}`);
          if (dropFloat !== null) dropParts.push(`${slot}:${dropFloat}`);
        }
      });
      if (eqParts.length) tags.push(`equipment:{${eqParts.join(',')}}`);
      if (dropParts.length) tags.push(`drop_chances:{${dropParts.join(',')}}`);
    } else {
      const mainSer = serializeMobEquipItem(eq.mainhand, ver);
      const offSer = serializeMobEquipItem(eq.offhand, ver);
      if (mainSer || offSer) {
        tags.push(`HandItems:[${mainSer || '{}'},${offSer || '{}'}]`);
        if (dropFloat !== null) tags.push(`HandDropChances:[${mainSer ? dropFloat : '0.085f'},${offSer ? dropFloat : '0.085f'}]`);
      }

      const feetSer = serializeMobEquipItem(eq.feet, ver);
      const legsSer = serializeMobEquipItem(eq.legs, ver);
      const chestSer = serializeMobEquipItem(eq.chest, ver);
      const headSer = serializeMobEquipItem(eq.head, ver);
      if (feetSer || legsSer || chestSer || headSer) {
        tags.push(`ArmorItems:[${feetSer || '{}'},${legsSer || '{}'},${chestSer || '{}'},${headSer || '{}'}]`);
        if (dropFloat !== null) {
          tags.push(`ArmorDropChances:[${feetSer ? dropFloat : '0.085f'},${legsSer ? dropFloat : '0.085f'},${chestSer ? dropFloat : '0.085f'},${headSer ? dropFloat : '0.085f'}]`);
        }
      }
    }

    const effects = Array.isArray(mob.effects) ? mob.effects.filter((ef) => ef && ef.id) : [];
    if (effects.length) {
      if (ver.supportsComponents || ver.format === 'nbt-1.20') {
        const efParts = effects.map((ef) => {
          const amp = Math.max(0, Math.min(254, (parseInt(ef.level, 10) || 1) - 1));
          const dur = ef.infinite ? -1 : Math.max(20, (parseInt(ef.seconds, 10) || 600) * 20);
          return `{id:${escSnbtStr('minecraft:' + ef.id)},amplifier:${amp}b,duration:${dur},show_particles:${ef.hideParticles ? '0b' : '1b'}}`;
        });
        tags.push(`active_effects:[${efParts.join(',')}]`);
      } else {
        const efParts = effects.map((ef) => {
          const meta = MOB_EFFECTS.find((x) => x.id === ef.id);
          const numId = meta ? meta.legacyNum : 1;
          const amp = Math.max(0, Math.min(127, (parseInt(ef.level, 10) || 1) - 1));
          const dur = ef.infinite ? 999999 : Math.max(20, (parseInt(ef.seconds, 10) || 600) * 20);
          return `{Id:${numId}b,Amplifier:${amp}b,Duration:${dur},ShowParticles:${ef.hideParticles ? '0b' : '1b'}}`;
        });
        tags.push(`ActiveEffects:[${efParts.join(',')}]`);
      }
    }

    const nbt = tags.length ? ` {${tags.join(',')}}` : '';
    const cmd = `${prefix}summon minecraft:${mobId} ${coords}${nbt}`;
    return { commands: [cmd], warnings, notes };
  }

  /* ------------------------------------------------------------------------
     8. KALKULATOR PORTALI NETHERU, CHUNKÓW, REGIONÓW I PODRÓŻY (PL/EN/ES)
     ------------------------------------------------------------------------ */
  const TRAVEL_MODES = [
    { id: 'walk',       pl: 'Chód',                       en: 'Walking',               es: 'Caminando',                bps: 4.317 },
    { id: 'sprint',     pl: 'Sprint',                     en: 'Sprinting',             es: 'Corriendo',                bps: 5.612 },
    { id: 'sprintjump', pl: 'Sprint ze skokami',          en: 'Sprint-jumping',        es: 'Corriendo y saltando',     bps: 7.127 },
    { id: 'horse',      pl: 'Szybki koń (~13 bl/s)',      en: 'Fast Horse (~13 b/s)',  es: 'Caballo rápido (~13 b/s)', bps: 13.0 },
    { id: 'elytra',     pl: 'Elytra z fajerwerkami',      en: 'Elytra + Rockets',      es: 'Élitros + Cohetes',        bps: 33.5 },
    { id: 'blue_ice',   pl: 'Łódka po niebieskim lodzie', en: 'Boat on Blue Ice',      es: 'Barca en hielo azul',      bps: 72.73 }
  ];

  function formatDurationSec(totalSec, lang) {
    const l = pickLang(lang);
    const s = Math.max(0, Math.round(totalSec));
    if (s < 60) return `${s} s`;
    const m = Math.floor(s / 60);
    const remS = s % 60;
    if (m < 60) return `${m} min ${remS} s`;
    const h = Math.floor(m / 60);
    const remM = m % 60;
    const hUnit = l === 'en' ? 'h' : (l === 'es' ? 'h' : 'godz.');
    return `${h} ${hUnit} ${remM} min`;
  }

  function calculatePortalAndChunk(input) {
    const source = input.source === 'nether' ? 'nether' : 'overworld';
    const x = Math.round(Number(input.x) || 0);
    const y = Math.max(-64, Math.min(320, Math.round(Number(input.y) || 64)));
    const z = Math.round(Number(input.z) || 0);

    let owX, owY, owZ, neX, neY, neZ;
    if (source === 'overworld') {
      owX = x; owY = y; owZ = z;
      neX = Math.floor(x / 8);
      neY = Math.max(4, Math.min(122, y));
      neZ = Math.floor(z / 8);
    } else {
      neX = x; neY = Math.max(4, Math.min(126, y)); neZ = z;
      owX = x * 8;
      owY = y;
      owZ = z * 8;
    }

    const chunkX = Math.floor(x / 16);
    const chunkZ = Math.floor(z / 16);
    const inChunkX = ((x % 16) + 16) % 16;
    const inChunkZ = ((z % 16) + 16) % 16;
    const chunkMinX = chunkX * 16;
    const chunkMaxX = chunkMinX + 15;
    const chunkMinZ = chunkZ * 16;
    const chunkMaxZ = chunkMinZ + 15;

    const regionX = Math.floor(chunkX / 32);
    const regionZ = Math.floor(chunkZ / 32);
    const regionFile = `r.${regionX}.${regionZ}.mca`;

    const tpOverworld = `/execute in minecraft:overworld run tp @s ${owX} ${owY} ${owZ}`;
    const tpNether = `/execute in minecraft:the_nether run tp @s ${neX} ${neY} ${neZ}`;

    return {
      source,
      overworld: { x: owX, y: owY, z: owZ },
      nether: { x: neX, y: neY, z: neZ },
      chunk: { x: chunkX, z: chunkZ, inX: inChunkX, inZ: inChunkZ, minX: chunkMinX, maxX: chunkMaxX, minZ: chunkMinZ, maxZ: chunkMaxZ },
      region: { x: regionX, z: regionZ, file: regionFile },
      commands: { tpOverworld, tpNether }
    };
  }

  function calculateDistance(a, b, lang) {
    const ax = Number(a.x) || 0, ay = Number(a.y) || 64, az = Number(a.z) || 0;
    const bx = Number(b.x) || 0, by = Number(b.y) || 64, bz = Number(b.z) || 0;
    const dx = bx - ax;
    const dy = by - ay;
    const dz = bz - az;

    const dist2D = Math.hypot(dx, dz);
    const dist3D = Math.hypot(dx, dy, dz);
    const netherDist2D = dist2D / 8;

    const times = TRAVEL_MODES.map((m) => ({
      id: m.id,
      label: Data.loc(m, 'pl', lang),
      bps: m.bps,
      overworldText: formatDurationSec(dist2D / m.bps, lang),
      netherText: formatDurationSec(netherDist2D / m.bps, lang)
    }));

    return {
      dx, dy, dz,
      dist2D: Number(dist2D.toFixed(1)),
      dist3D: Number(dist3D.toFixed(1)),
      netherDist2D: Number(netherDist2D.toFixed(1)),
      times
    };
  }

  global.MecepyMCExtrasEngine = {
    FIREWORK_MODES,
    FIREWORK_SHAPES,
    FIREWORK_DYES,
    FIREWORK_PRESETS,
    HOLOGRAM_BILLBOARDS,
    HOLOGRAM_ALIGNMENTS,
    MOB_CATEGORIES,
    MOBS,
    MOB_FLAGS,
    MOB_EFFECTS,
    MOB_EQUIP_SLOTS,
    TRAVEL_MODES,
    hexToRgb,
    hexToMcDecimal,
    hexAlphaToSignedArgb,
    compileFirework,
    compileHologram,
    compileMob,
    calculatePortalAndChunk,
    calculateDistance
  };
})(window);
