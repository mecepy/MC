/* ==========================================================================
   MECEPY — Studio Komend Minecraft (Baza danych + Ikonki SVG + PL/EN/ES)
   Plik: mc-data.js
   Eksport globalny: window.MecepyMCData
   ========================================================================== */
(function (global) {
  'use strict';

  function loc(obj, field, lang) {
    if (!obj) return '';
    const l = (lang === 'en' || lang === 'es') ? lang : 'pl';
    if (l === 'en' && obj[field + 'En'] !== undefined) return obj[field + 'En'];
    if (l === 'es' && obj[field + 'Es'] !== undefined) return obj[field + 'Es'];
    if (l === 'en' && obj.en !== undefined && (field === 'label' || field === 'name' || field === 'pl')) return obj.en;
    if (l === 'es' && obj.es !== undefined && (field === 'label' || field === 'name' || field === 'pl')) return obj.es;
    return obj[field] !== undefined ? obj[field] : (obj.pl || obj.label || obj.name || '');
  }

  /* ------------------------------------------------------------------------
     1. PROGI WERSJI MINECRAFT JAVA EDITION (PL / EN / ES)
     ------------------------------------------------------------------------ */
  const VERSIONS = [
    {
      id: '1.21.5+',
      label: '1.21.5 – 26.x (Najnowsza)',
      labelEn: '1.21.5 – 26.x (Latest)',
      labelEs: '1.21.5 – 26.x (Última)',
      shortLabel: '1.21.5+',
      format: 'components-snbt',
      supportsHex: true,
      supportsComponents: true,
      snbtTextComponents: true,
      snakeCaseEvents: true,
      flatEnchantments: true,
      usesTooltipDisplay: true,
      noGenericAttrPrefix: true,
      doubleSidedSigns: true,
      hangingSigns: true,
      glowingSigns: true,
      notes: 'Natywne SNBT w tekstach, click_event / hover_event (snake_case), płaskie enchantments, tooltip_display.',
      notesEn: 'Native SNBT text components, click_event / hover_event (snake_case), flat enchantments, tooltip_display.',
      notesEs: 'Texto nativo SNBT, click_event / hover_event (snake_case), encantamientos planos y tooltip_display.'
    },
    {
      id: '1.20.5',
      label: '1.20.5 – 1.21.4',
      labelEn: '1.20.5 – 1.21.4',
      labelEs: '1.20.5 – 1.21.4',
      shortLabel: '1.20.5–1.21.4',
      format: 'components-json',
      supportsHex: true,
      supportsComponents: true,
      snbtTextComponents: false,
      snakeCaseEvents: false,
      flatEnchantments: false,
      usesTooltipDisplay: false,
      noGenericAttrPrefix: false,
      doubleSidedSigns: true,
      hangingSigns: true,
      glowingSigns: true,
      notes: 'Komponenty przedmiotów [...], teksty w JSON, enchantments={levels:{...}}, clickEvent / hoverEvent.',
      notesEn: 'Item components [...], JSON text, enchantments={levels:{...}}, clickEvent / hoverEvent.',
      notesEs: 'Componentes de objetos [...], texto JSON, enchantments={levels:{...}}, clickEvent / hoverEvent.'
    },
    {
      id: '1.20',
      label: '1.20 – 1.20.4',
      labelEn: '1.20 – 1.20.4',
      labelEs: '1.20 – 1.20.4',
      shortLabel: '1.20–1.20.4',
      format: 'nbt-1.20',
      supportsHex: true,
      supportsComponents: false,
      snbtTextComponents: false,
      snakeCaseEvents: false,
      flatEnchantments: false,
      usesTooltipDisplay: false,
      noGenericAttrPrefix: false,
      doubleSidedSigns: true,
      hangingSigns: true,
      glowingSigns: true,
      notes: 'Klasyczne NBT {...} dla przedmiotów + dwustronne tabliczki (front_text / back_text) i woskowanie.',
      notesEn: 'Classic item NBT {...} + double-sided signs (front_text / back_text) and waxing.',
      notesEs: 'NBT clásico {...} para objetos + carteles de doble cara (front_text / back_text) y encerado.'
    },
    {
      id: '1.16',
      label: '1.16 – 1.19.4',
      labelEn: '1.16 – 1.19.4',
      labelEs: '1.16 – 1.19.4',
      shortLabel: '1.16–1.19.4',
      format: 'nbt-1.16',
      supportsHex: true,
      supportsComponents: false,
      snbtTextComponents: false,
      snakeCaseEvents: false,
      flatEnchantments: false,
      usesTooltipDisplay: false,
      noGenericAttrPrefix: false,
      doubleSidedSigns: false,
      hangingSigns: false,
      glowingSigns: true,
      notes: 'Klasyczne NBT {...}, pełne kolory HEX #RRGGBB, tabliczki jednostronne (Text1–Text4).',
      notesEn: 'Classic NBT {...}, full #RRGGBB HEX colors, single-sided signs (Text1–Text4).',
      notesEs: 'NBT clásico {...}, colores HEX #RRGGBB completos y carteles de una sola cara (Text1–Text4).'
    },
    {
      id: '1.13',
      label: '1.13 – 1.15.2',
      labelEn: '1.13 – 1.15.2',
      labelEs: '1.13 – 1.15.2',
      shortLabel: '1.13–1.15.2',
      format: 'nbt-1.13',
      supportsHex: false,
      supportsComponents: false,
      snbtTextComponents: false,
      snakeCaseEvents: false,
      flatEnchantments: false,
      usesTooltipDisplay: false,
      noGenericAttrPrefix: false,
      doubleSidedSigns: false,
      hangingSigns: false,
      glowingSigns: false,
      notes: 'Klasyczne NBT {...}, brak HEX (automatyczna zamiana na 16 kolorów MC), hoverEvent.value.',
      notesEn: 'Classic NBT {...}, no HEX (auto-mapped to 16 MC colors), hoverEvent.value.',
      notesEs: 'NBT clásico {...}, sin HEX (conversión automática a 16 colores MC) y hoverEvent.value.'
    },
    {
      id: '1.12',
      label: '1.8 – 1.12.2 (Klasyczna)',
      labelEn: '1.8 – 1.12.2 (Legacy)',
      labelEs: '1.8 – 1.12.2 (Clásica)',
      shortLabel: '1.8–1.12.2',
      format: 'nbt-1.12',
      supportsHex: false,
      supportsComponents: false,
      snbtTextComponents: false,
      snakeCaseEvents: false,
      flatEnchantments: false,
      usesTooltipDisplay: false,
      noGenericAttrPrefix: false,
      doubleSidedSigns: false,
      hangingSigns: false,
      glowingSigns: false,
      notes: 'Numeryczne ID enchantów (ench:[{id,lvl}]), kody § w nazwach itemów, JSON w czacie, książkach i tabliczkach.',
      notesEn: 'Numeric enchant IDs (ench:[{id,lvl}]), § codes in item names, JSON in chat, books and signs.',
      notesEs: 'IDs numéricos de encantamientos (ench:[{id,lvl}]), códigos § en objetos y JSON en chat, libros y carteles.'
    }
  ];

  /* ------------------------------------------------------------------------
     2. TRYBY SERWERA (VANILLA VS PLUGIN / ESSENTIALSX)
     ------------------------------------------------------------------------ */
  const SERVER_MODES = [
    {
      id: 'vanilla',
      label: 'Czysta Vanilla (Java)',
      labelEn: 'Pure Vanilla (Java)',
      labelEs: 'Vanilla Pura (Java)',
      shortLabel: 'Vanilla',
      prefix: '/',
      desc: 'Standardowe komendy gry (/give, /setblock, /tellraw, /title) dla singleplayera, Realms i czystych serwerów.',
      descEn: 'Standard game commands (/give, /setblock, /tellraw, /title) for singleplayer, Realms and vanilla servers.',
      descEs: 'Comandos estándar (/give, /setblock, /tellraw, /title) para un jugador, Realms y servidores vanilla.'
    },
    {
      id: 'plugin_safe',
      label: 'Serwer z EssentialsX (/minecraft:)',
      labelEn: 'EssentialsX Server (/minecraft:)',
      labelEs: 'Servidor EssentialsX (/minecraft:)',
      shortLabel: 'EssentialsX Bypass',
      prefix: '/minecraft:',
      desc: 'Wymusza prefiks /minecraft:, dzięki czemu EssentialsX nie przejmuje komendy i nie psuje zaawansowanych tagów NBT/komponentów.',
      descEn: 'Forces the /minecraft: prefix so EssentialsX does not override the command or strip advanced NBT/components.',
      descEs: 'Fuerza el prefijo /minecraft: para que EssentialsX no intercepte el comando ni rompa los tags NBT/componentes.'
    },
    {
      id: 'essentials',
      label: 'Natywna składnia EssentialsX',
      labelEn: 'Native EssentialsX Syntax',
      labelEs: 'Sintaxis nativa EssentialsX',
      shortLabel: 'EssentialsX',
      prefix: '/essentials:',
      desc: 'Dla przedmiotów generuje krótką komendę /essentials:give (name:, lore:, kody & i &#HEX). Dla reszty używa bezpiecznego /minecraft:.',
      descEn: 'Generates short /essentials:give syntax for items (name:, lore:, & / &#HEX). Uses safe /minecraft: for other modules.',
      descEs: 'Genera comandos cortos /essentials:give para objetos (name:, lore:, códigos & y &#HEX). Usa /minecraft: en el resto.'
    }
  ];

  /* ------------------------------------------------------------------------
     3. 16 KLASYCZNYCH KOLORÓW MINECRAFTA
     ------------------------------------------------------------------------ */
  const MC_COLORS = [
    { id: 'black',        name: 'Czarny',          nameEn: 'Black',        nameEs: 'Negro',          hex: '#000000', code: '0' },
    { id: 'dark_blue',    name: 'Ciemnoniebieski', nameEn: 'Dark Blue',    nameEs: 'Azul oscuro',    hex: '#0000AA', code: '1' },
    { id: 'dark_green',   name: 'Ciemnozielony',   nameEn: 'Dark Green',   nameEs: 'Verde oscuro',   hex: '#00AA00', code: '2' },
    { id: 'dark_aqua',    name: 'Ciemny morski',   nameEn: 'Dark Aqua',    nameEs: 'Aguamarina osc.', hex: '#00AAAA', code: '3' },
    { id: 'dark_red',     name: 'Ciemnoczerwony',  nameEn: 'Dark Red',     nameEs: 'Rojo oscuro',    hex: '#AA0000', code: '4' },
    { id: 'dark_purple',  name: 'Ciemnofioletowy', nameEn: 'Dark Purple',  nameEs: 'Morado oscuro',  hex: '#AA00AA', code: '5' },
    { id: 'gold',         name: 'Złoty',           nameEn: 'Gold',         nameEs: 'Dorado',         hex: '#FFAA00', code: '6' },
    { id: 'gray',         name: 'Szary',           nameEn: 'Gray',         nameEs: 'Gris',           hex: '#AAAAAA', code: '7' },
    { id: 'dark_gray',    name: 'Ciemnoszary',     nameEn: 'Dark Gray',    nameEs: 'Gris oscuro',    hex: '#555555', code: '8' },
    { id: 'blue',         name: 'Niebieski',       nameEn: 'Blue',         nameEs: 'Azul',           hex: '#5555FF', code: '9' },
    { id: 'green',        name: 'Zielony',         nameEn: 'Green',        nameEs: 'Verde',          hex: '#55FF55', code: 'a' },
    { id: 'aqua',         name: 'Jasnoniebieski',  nameEn: 'Aqua',         nameEs: 'Celeste',        hex: '#55FFFF', code: 'b' },
    { id: 'red',          name: 'Czerwony',        nameEn: 'Red',          nameEs: 'Rojo',           hex: '#FF5555', code: 'c' },
    { id: 'light_purple', name: 'Jasnofioletowy',  nameEn: 'Light Purple', nameEs: 'Magenta claro',  hex: '#FF55FF', code: 'd' },
    { id: 'yellow',       name: 'Żółty',           nameEn: 'Yellow',       nameEs: 'Amarillo',       hex: '#FFFF55', code: 'e' },
    { id: 'white',        name: 'Biały',           nameEn: 'White',        nameEs: 'Blanco',         hex: '#FFFFFF', code: 'f' }
  ];

  /* ------------------------------------------------------------------------
     4. KATEGORIE I KATALOG PRZEDMIOTÓW / BLOKÓW
     ------------------------------------------------------------------------ */
  const ITEM_CATEGORIES = [
    { id: 'all',      label: 'Wszystkie',           labelEn: 'All',                labelEs: 'Todos' },
    { id: 'weapons',  label: 'Broń',                labelEn: 'Weapons',            labelEs: 'Armas' },
    { id: 'tools',    label: 'Narzędzia',           labelEn: 'Tools',              labelEs: 'Herramientas' },
    { id: 'armor',    label: 'Zbroja',              labelEn: 'Armor',              labelEs: 'Armadura' },
    { id: 'blocks',   label: 'Bloki i teren',       labelEn: 'Blocks & Terrain',   labelEs: 'Bloques y terreno' },
    { id: 'wood',     label: 'Drewno i rośliny',    labelEn: 'Wood & Nature',      labelEs: 'Madera y naturaleza' },
    { id: 'colored',  label: 'Bloki kolorowe',      labelEn: 'Colored Blocks',     labelEs: 'Bloques de color' },
    { id: 'redstone', label: 'Redstone i stacje',   labelEn: 'Redstone & Work',    labelEs: 'Redstone y mesas' },
    { id: 'utility',  label: 'Surowce i użytkowe',  labelEn: 'Materials & Items',  labelEs: 'Recursos y útiles' },
    { id: 'food',     label: 'Jedzenie i mikstury', labelEn: 'Food & Potions',     labelEs: 'Comida y pociones' },
    { id: 'admin',    label: 'Admin i jaja mobów',  labelEn: 'Admin & Spawn Eggs', labelEs: 'Admin y huevos' }
  ];

  const ITEMS = [];
  const itemSeen = new Set();

  function addItem(id, name, cat, slotTag, tint, extra) {
    if (itemSeen.has(id)) return;
    itemSeen.add(id);
    ITEMS.push(
      Object.assign(
        {
          id,
          name,
          cat,
          slotTag: slotTag || 'all',
          tint: tint || '#64748b',
          essName: id
        },
        extra || {}
      )
    );
  }

  // --- A. BROŃ I NARZĘDZIA ---
  const TOOL_TIERS = [
    ['netherite', 'Netherytowy', 'Netherytowa', '#716570'],
    ['diamond',   'Diamentowy',  'Diamentowa',  '#38bdf8'],
    ['iron',      'Żelazny',     'Żelazna',     '#d4d4d8'],
    ['golden',    'Złoty',       'Złota',       '#facc15'],
    ['stone',     'Kamienny',    'Kamienna',    '#9ca3af'],
    ['wooden',    'Drewniany',   'Drewniana',   '#b47b44']
  ];
  TOOL_TIERS.forEach(([id, m, f, tint]) => {
    addItem(`${id}_sword`, `${m} miecz`, 'weapons', 'sword', tint, { svgType: 'sword' });
    addItem(`${id}_axe`, `${f} siekiera`, 'weapons', 'axe', tint, { svgType: 'axe' });
    addItem(`${id}_pickaxe`, `${m} kilof`, 'tools', 'pickaxe', tint, { svgType: 'pickaxe' });
    addItem(`${id}_shovel`, `${f} łopata`, 'tools', 'tool', tint, { svgType: 'shovel' });
    addItem(`${id}_hoe`, `${f} motyka`, 'tools', 'tool', tint, { svgType: 'hoe' });
  });

  [
    ['bow', 'Łuk', 'weapons', 'bow', '#c08446', 'bow'],
    ['crossbow', 'Kusza', 'weapons', 'crossbow', '#a66b38', 'crossbow'],
    ['trident', 'Trójząb', 'weapons', 'trident', '#2dd4bf', 'trident'],
    ['mace', 'Buzdygan (1.21+)', 'weapons', 'mace', '#94a3b8', 'mace'],
    ['shield', 'Tarcza', 'weapons', 'shield', '#a8a29e', 'shield'],
    ['fishing_rod', 'Wędka', 'tools', 'rod', '#ca8a04', 'rod'],
    ['carrot_on_a_stick', 'Marchewka na patyku', 'tools', 'all', '#f97316', 'rod'],
    ['warped_fungus_on_a_stick', 'Spaczony grzyb na patyku', 'tools', 'all', '#2dd4bf', 'rod'],
    ['shears', 'Nożyce', 'tools', 'tool', '#cbd5e1', 'shears'],
    ['flint_and_steel', 'Krzesiwo', 'tools', 'tool', '#fb923c', 'fire'],
    ['brush', 'Pędzel', 'tools', 'tool', '#d97706', 'tool'],
    ['spyglass', 'Luneta', 'tools', 'all', '#a855f7', 'tool'],
    ['compass', 'Kompas', 'tools', 'all', '#ef4444', 'compass'],
    ['recovery_compass', 'Kompas powrotny', 'tools', 'all', '#0d9488', 'compass'],
    ['clock', 'Zegar', 'tools', 'all', '#eab308', 'compass'],
    ['bucket', 'Wiadro', 'tools', 'all', '#cbd5e1', 'bucket'],
    ['water_bucket', 'Wiadro wody', 'tools', 'all', '#38bdf8', 'bucket'],
    ['lava_bucket', 'Wiadro lawy', 'tools', 'all', '#f97316', 'bucket'],
    ['powder_snow_bucket', 'Wiadro sypkiego śniegu', 'tools', 'all', '#f8fafc', 'bucket'],
    ['milk_bucket', 'Wiadro mleka', 'tools', 'all', '#e2e8f0', 'bucket'],
    ['lead', 'Smycz', 'tools', 'all', '#b45309', 'tool'],
    ['name_tag', 'Znacznik (Name Tag)', 'tools', 'all', '#d6d3d1', 'tag'],
    ['saddle', 'Siodło', 'tools', 'all', '#92400e', 'tool']
  ].forEach((x) => addItem(x[0], x[1], x[2], x[3], x[4], { svgType: x[5] }));

  // --- B. ZBROJE ---
  const ARMOR_TIERS = [
    ['netherite', 'Netherytowy', 'Netherytowe', '#716570'],
    ['diamond',   'Diamentowy',  'Diamentowe',  '#38bdf8'],
    ['iron',      'Żelazny',     'Żelazne',     '#d4d4d8'],
    ['golden',    'Złoty',       'Złote',       '#facc15'],
    ['chainmail', 'Kolczy',      'Kolcze',      '#94a3b8'],
    ['leather',   'Skórzany',    'Skórzane',    '#a66a3c']
  ];
  ARMOR_TIERS.forEach(([id, s, p, tint]) => {
    addItem(`${id}_helmet`, `${s} hełm`, 'armor', 'helmet', tint, { svgType: 'helmet' });
    addItem(`${id}_chestplate`, `${s} napierśnik`, 'armor', 'armor', tint, { svgType: 'chestplate' });
    addItem(`${id}_leggings`, `${p} nogawice`, 'armor', 'leggings', tint, { svgType: 'leggings' });
    addItem(`${id}_boots`, `${p} buty`, 'armor', 'boots', tint, { svgType: 'boots' });
  });
  addItem('turtle_helmet', 'Żółwia skorupa', 'armor', 'helmet', '#22c55e', { svgType: 'helmet' });
  addItem('elytra', 'Elytra', 'armor', 'elytra', '#94a3b8', { svgType: 'elytra' });
  addItem('wolf_armor', 'Zbroja dla wilka (1.20.5+)', 'armor', 'all', '#b45309', { svgType: 'chestplate' });
  addItem('diamond_horse_armor', 'Diamentowa zbroja końska', 'armor', 'all', '#38bdf8', { svgType: 'chestplate' });
  addItem('iron_horse_armor', 'Żelazna zbroja końska', 'armor', 'all', '#d4d4d8', { svgType: 'chestplate' });
  addItem('golden_horse_armor', 'Złota zbroja końska', 'armor', 'all', '#facc15', { svgType: 'chestplate' });
  addItem('leather_horse_armor', 'Skórzana zbroja końska', 'armor', 'all', '#a66a3c', { svgType: 'chestplate' });

  // --- C. BLOKI PODSTAWOWE, TEREN, KAMIENIE, RUDY, NETHER, END ---
  [
    ['dirt', 'Ziemia (Dirt)', '#8b5a2b', 'block'],
    ['grass_block', 'Blok trawy', '#22c55e', 'block'],
    ['coarse_dirt', 'Twarda ziemia', '#714824', 'block'],
    ['rooted_dirt', 'Zakorzeniona ziemia', '#7c502b', 'block'],
    ['podzol', 'Bielica (Podzol)', '#6b4423', 'block'],
    ['mycelium', 'Grzybnia', '#8b7e8e', 'block'],
    ['dirt_path', 'Ścieżka', '#a68246', 'block'],
    ['farmland', 'Ziemia uprawna', '#6b4322', 'block'],
    ['mud', 'Błoto', '#55505e', 'block'],
    ['packed_mud', 'Ubity muł', '#876b54', 'block'],
    ['mud_bricks', 'Cegły z błota', '#876b54', 'block'],
    ['clay', 'Glina', '#94a3b8', 'block'],
    ['sand', 'Piasek', '#e7d59b', 'block'],
    ['red_sand', 'Czerwony piasek', '#c96f32', 'block'],
    ['sandstone', 'Piaskowiec', '#dcc78a', 'block'],
    ['smooth_sandstone', 'Gładki piaskowiec', '#e0cc91', 'block'],
    ['chiseled_sandstone', 'Rzeźbiony piaskowiec', '#d9c384', 'block'],
    ['red_sandstone', 'Czerwony piaskowiec', '#b85d28', 'block'],
    ['gravel', 'Żwir', '#9ca3af', 'block'],
    ['stone', 'Kamień', '#9ca3af', 'block'],
    ['smooth_stone', 'Gładki kamień', '#a8aeb8', 'block'],
    ['cobblestone', 'Bruk (Cobblestone)', '#7f8691', 'block'],
    ['mossy_cobblestone', 'Zamszony bruk', '#65a30d', 'block'],
    ['stone_bricks', 'Kamienne cegły', '#94a3b8', 'block'],
    ['mossy_stone_bricks', 'Zamszone kamienne cegły', '#65a30d', 'block'],
    ['cracked_stone_bricks', 'Popękane kamienne cegły', '#848d9b', 'block'],
    ['chiseled_stone_bricks', 'Rzeźbione kamienne cegły', '#94a3b8', 'block'],
    ['stone_stairs', 'Kamienne schody', '#9ca3af', 'block'],
    ['stone_slab', 'Kamienna płyta', '#9ca3af', 'block'],
    ['cobblestone_stairs', 'Brukowe schody', '#7f8691', 'block'],
    ['cobblestone_slab', 'Brukowa płyta', '#7f8691', 'block'],
    ['cobblestone_wall', 'Brukowy murek', '#7f8691', 'block'],
    ['stone_brick_stairs', 'Schody z kamiennych cegieł', '#94a3b8', 'block'],
    ['stone_brick_slab', 'Płyta z kamiennych cegieł', '#94a3b8', 'block'],
    ['stone_brick_wall', 'Murek z kamiennych cegieł', '#94a3b8', 'block'],
    ['granite', 'Granit', '#b47864', 'block'],
    ['polished_granite', 'Wypolerowany granit', '#bc816d', 'block'],
    ['diorite', 'Dioryt', '#cbd5e1', 'block'],
    ['polished_diorite', 'Wypolerowany dioryt', '#d6dfe9', 'block'],
    ['andesite', 'Andezyt', '#8c929c', 'block'],
    ['polished_andesite', 'Wypolerowany andezyt', '#999fa8', 'block'],
    ['deepslate', 'Łupek (Deepslate)', '#475569', 'block'],
    ['cobbled_deepslate', 'Brukowany łupek', '#334155', 'block'],
    ['polished_deepslate', 'Wypolerowany łupek', '#475569', 'block'],
    ['deepslate_bricks', 'Łupkowe cegły', '#3f4959', 'block'],
    ['deepslate_tiles', 'Łupkowe kafelki', '#333c4a', 'block'],
    ['tuff', 'Tuf', '#6b7280', 'block'],
    ['polished_tuff', 'Wypolerowany tuf', '#757d8c', 'block'],
    ['tuff_bricks', 'Tufowe cegły', '#6e7685', 'block'],
    ['calcite', 'Kalcyt', '#e2e8f0', 'block'],
    ['dripstone_block', 'Blok nacieku', '#8a7462', 'block'],
    ['pointed_dripstone', 'Spiczasty naciek', '#8a7462'],
    ['bricks', 'Cegły', '#b4533c', 'block'],
    ['brick_stairs', 'Ceglane schody', '#b4533c', 'block'],
    ['brick_slab', 'Ceglana płyta', '#b4533c', 'block'],
    ['glass', 'Szkło', '#bae6fd', 'block'],
    ['glass_pane', 'Szyba', '#bae6fd'],
    ['tinted_glass', 'Przyciemnione szkło', '#6d28d9', 'block'],
    ['ice', 'Lód', '#7dd3fc', 'block'],
    ['packed_ice', 'Zbity lód', '#60a5fa', 'block'],
    ['blue_ice', 'Niebieski lód', '#3b82f6', 'block'],
    ['snow_block', 'Blok śniegu', '#f8fafc', 'block'],
    ['snow', 'Śnieg (warstwa)', '#f8fafc'],
    ['obsidian', 'Obsydian', '#4338ca', 'block'],
    ['crying_obsidian', 'Płaczący obsydian', '#7e22ce', 'block'],
    ['bedrock', 'Skała macierzysta (Bedrock)', '#475569', 'block'],
    ['netherrack', 'Netherrack', '#991b1b', 'block'],
    ['soul_sand', 'Piasek dusz', '#6b4f3e', 'block'],
    ['soul_soil', 'Gleba dusz', '#5c4435', 'block'],
    ['basalt', 'Bazalt', '#52525b', 'block'],
    ['polished_basalt', 'Wypolerowany bazalt', '#63636e', 'block'],
    ['smooth_basalt', 'Gładki bazalt', '#484852', 'block'],
    ['blackstone', 'Czernit (Blackstone)', '#3f3f46', 'block'],
    ['polished_blackstone', 'Wypolerowany czernit', '#4b4b54', 'block'],
    ['polished_blackstone_bricks', 'Cegły z czernitu', '#45454e', 'block'],
    ['nether_bricks', 'Netherowe cegły', '#6b2737', 'block'],
    ['red_nether_bricks', 'Czerwone netherowe cegły', '#88202c', 'block'],
    ['quartz_block', 'Blok kwarcu', '#f1ede6', 'block'],
    ['smooth_quartz', 'Gładki kwarc', '#f5f2ec', 'block'],
    ['quartz_pillar', 'Kwarcowy filar', '#ece8df', 'block'],
    ['quartz_bricks', 'Kwarcowe cegły', '#ebe6dd', 'block'],
    ['glowstone', 'Jasnogłaz (Glowstone)', '#f59e0b', 'block'],
    ['magma_block', 'Blok magmy', '#ea580c', 'block'],
    ['shroomlight', 'Grzybolampa', '#f59e0b', 'block'],
    ['end_stone', 'Kamień Endu', '#e2de9b', 'block'],
    ['end_stone_bricks', 'Cegły z kamienia Endu', '#ddd88e', 'block'],
    ['purpur_block', 'Blok purpuru', '#a855f7', 'block'],
    ['purpur_pillar', 'Filar purpuru', '#9d4edd', 'block'],
    ['prismarine', 'Pryzmaryn', '#2dd4bf', 'block'],
    ['prismarine_bricks', 'Pryzmarynowe cegły', '#14b8a6', 'block'],
    ['dark_prismarine', 'Ciemny pryzmaryn', '#115e59', 'block'],
    ['sea_lantern', 'Latarnia morska', '#7dd3fc', 'block'],
    ['amethyst_block', 'Blok ametystu', '#9333ea', 'block'],
    ['sponge', 'Gąbka', '#eab308', 'block'],
    ['wet_sponge', 'Mokra gąbka', '#ca8a04', 'block'],
    ['hay_block', 'Snop siana', '#ca8a04', 'block'],
    ['bone_block', 'Blok kości', '#e7e5d6', 'block'],
    ['bookshelf', 'Biblioteczka', '#a16207', 'book'],
    ['chiseled_bookshelf', 'Rzeźbiona biblioteczka', '#a16207', 'book'],
    ['cobweb', 'Pajęczyna', '#e2e8f0'],
    ['iron_bars', 'Żelazne kraty', '#94a3b8'],
    ['chain', 'Łańcuch', '#64748b'],
    ['ladder', 'Drabina', '#a16207'],
    ['scaffolding', 'Rusztowanie', '#d4a359'],
    ['terracotta', 'Terakota (zwykła)', '#9a5b42', 'block'],
    ['coal_ore', 'Ruda węgla', '#52525b', 'block'],
    ['deepslate_coal_ore', 'Łupkowa ruda węgla', '#3f3f46', 'block'],
    ['iron_ore', 'Ruda żelaza', '#d6b49c', 'block'],
    ['deepslate_iron_ore', 'Łupkowa ruda żelaza', '#a88c79', 'block'],
    ['copper_ore', 'Ruda miedzi', '#d97757', 'block'],
    ['deepslate_copper_ore', 'Łupkowa ruda miedzi', '#b86246', 'block'],
    ['gold_ore', 'Ruda złota', '#facc15', 'block'],
    ['deepslate_gold_ore', 'Łupkowa ruda złota', '#ca8a04', 'block'],
    ['redstone_ore', 'Ruda redstone', '#ef4444', 'block'],
    ['deepslate_redstone_ore', 'Łupkowa ruda redstone', '#dc2626', 'block'],
    ['emerald_ore', 'Ruda szmaragdu', '#10b981', 'block'],
    ['deepslate_emerald_ore', 'Łupkowa ruda szmaragdu', '#059669', 'block'],
    ['lapis_ore', 'Ruda lazurytu', '#2563eb', 'block'],
    ['deepslate_lapis_ore', 'Łupkowa ruda lazurytu', '#1d4ed8', 'block'],
    ['diamond_ore', 'Ruda diamentu', '#38bdf8', 'block'],
    ['deepslate_diamond_ore', 'Łupkowa ruda diamentu', '#0284c7', 'block'],
    ['nether_gold_ore', 'Netherowa ruda złota', '#eab308', 'block'],
    ['nether_quartz_ore', 'Ruda kwarcu Netheru', '#e2e8f0', 'block'],
    ['ancient_debris', 'Starożytne zgliszcza', '#855c50', 'block'],
    ['coal_block', 'Blok węgla', '#3f3f46', 'block'],
    ['iron_block', 'Blok żelaza', '#e4e4e7', 'block'],
    ['raw_iron_block', 'Blok surowego żelaza', '#c4a484', 'block'],
    ['copper_block', 'Blok miedzi', '#d97757', 'block'],
    ['cut_copper', 'Rzeźbiona miedź', '#d97757', 'block'],
    ['oxidized_copper', 'Utleniona miedź', '#2dd4bf', 'block'],
    ['gold_block', 'Blok złota', '#facc15', 'block'],
    ['raw_gold_block', 'Blok surowego złota', '#eab308', 'block'],
    ['emerald_block', 'Blok szmaragdu', '#10b981', 'block'],
    ['lapis_block', 'Blok lazurytu', '#2563eb', 'block'],
    ['diamond_block', 'Blok diamentu', '#38bdf8', 'block'],
    ['netherite_block', 'Blok netherytu', '#685d68', 'block'],
    ['sculk', 'Sculk', '#0f766e', 'block'],
    ['resin_bricks', 'Żywiczne cegły (1.21.4+)', '#d96b27', 'block']
  ].forEach((x) => addItem(x[0], x[1], 'blocks', 'all', x[2], x[3] ? { svgType: x[3] } : null));

  // --- D. DREWNO I ROŚLINY ---
  const WOOD_FAMILIES = [
    { id: 'oak',      pl: 'Dębowy',     plF: 'Dębowa',      plP: 'Dębowe',      tint: '#b58d52', log: 'log',  wood: 'wood',   sapling: 'oak_sapling',     leaves: 'oak_leaves' },
    { id: 'spruce',   pl: 'Świerkowy',  plF: 'Świerkowa',   plP: 'Świerkowe',   tint: '#785532', log: 'log',  wood: 'wood',   sapling: 'spruce_sapling',  leaves: 'spruce_leaves' },
    { id: 'birch',    pl: 'Brzozowy',   plF: 'Brzozowa',    plP: 'Brzozowe',    tint: '#d5c48c', log: 'log',  wood: 'wood',   sapling: 'birch_sapling',   leaves: 'birch_leaves' },
    { id: 'jungle',   pl: 'Dżunglowy',  plF: 'Dżunglowa',   plP: 'Dżunglowe',   tint: '#a87654', log: 'log',  wood: 'wood',   sapling: 'jungle_sapling',  leaves: 'jungle_leaves' },
    { id: 'acacia',   pl: 'Akacjowy',   plF: 'Akacjowa',    plP: 'Akacjowe',    tint: '#b46237', log: 'log',  wood: 'wood',   sapling: 'acacia_sapling',  leaves: 'acacia_leaves' },
    { id: 'dark_oak', pl: 'Ciemnodębowy', plF: 'Ciemnodębowa', plP: 'Ciemnodębowe', tint: '#5c3e22', log: 'log', wood: 'wood', sapling: 'dark_oak_sapling', leaves: 'dark_oak_leaves' },
    { id: 'mangrove', pl: 'Namorzynowy', plF: 'Namorzynowa', plP: 'Namorzynowe', tint: '#7e3533', log: 'log', wood: 'wood',   sapling: 'mangrove_propagule', leaves: 'mangrove_leaves' },
    { id: 'cherry',   pl: 'Wiśniowy',   plF: 'Wiśniowa',    plP: 'Wiśniowe',    tint: '#e5b5be', log: 'log',  wood: 'wood',   sapling: 'cherry_sapling',  leaves: 'cherry_leaves' },
    { id: 'pale_oak', pl: 'Bladodębowy', plF: 'Bladodębowa', plP: 'Bladodębowe', tint: '#d6d3cd', log: 'log', wood: 'wood',   sapling: 'pale_oak_sapling', leaves: 'pale_oak_leaves' },
    { id: 'bamboo',   pl: 'Bambusowy',  plF: 'Bambusowa',   plP: 'Bambusowe',   tint: '#c9b150', log: 'block', wood: null,    sapling: 'bamboo',          leaves: null },
    { id: 'crimson',  pl: 'Karmazynowy', plF: 'Karmazynowa', plP: 'Karmazynowe', tint: '#8c3d5c', log: 'stem', wood: 'hyphae', sapling: 'crimson_fungus',  leaves: 'nether_wart_block' },
    { id: 'warped',   pl: 'Spaczony',   plF: 'Spaczona',    plP: 'Spaczone',    tint: '#2b7d77', log: 'stem', wood: 'hyphae', sapling: 'warped_fungus',   leaves: 'warped_wart_block' }
  ];

  WOOD_FAMILIES.forEach((w) => {
    const logLabel = w.log === 'stem' ? 'trzon' : (w.log === 'block' ? 'blok bambusa' : 'pień');
    addItem(`${w.id}_${w.log}`, `${w.pl} ${logLabel}`, 'wood', 'all', w.tint, { svgType: 'block' });
    if (w.wood) addItem(`${w.id}_${w.wood}`, `${w.plP} drewno`, 'wood', 'all', w.tint, { svgType: 'block' });
    addItem(`${w.id}_planks`, `${w.plP} deski`, 'wood', 'all', w.tint, { svgType: 'block' });
    addItem(`${w.id}_stairs`, `${w.plP} schody`, 'wood', 'all', w.tint);
    addItem(`${w.id}_slab`, `${w.plF} płyta`, 'wood', 'all', w.tint);
    addItem(`${w.id}_fence`, `${w.pl} płot`, 'wood', 'all', w.tint);
    addItem(`${w.id}_fence_gate`, `${w.plF} furtka`, 'wood', 'all', w.tint);
    addItem(`${w.id}_door`, `${w.plP} drzwi`, 'wood', 'all', w.tint);
    addItem(`${w.id}_trapdoor`, `${w.plF} klapa`, 'wood', 'all', w.tint);
    addItem(`${w.id}_sign`, `${w.plF} tabliczka`, 'wood', 'all', w.tint);
    addItem(`${w.id}_hanging_sign`, `${w.plF} wisząca tabliczka`, 'wood', 'all', w.tint);
    if (w.leaves) addItem(w.leaves, `${w.plP} liście / blok`, 'wood', 'all', '#22c55e', { svgType: 'block' });
    if (w.sapling) addItem(w.sapling, `${w.plF} sadzonka / grzyb`, 'wood', 'all', '#4ade80');
  });

  [
    ['moss_block', 'Blok mchu', '#4d7c0f', 'block'],
    ['moss_carpet', 'Dywan z mchu', '#65a30d'],
    ['cactus', 'Kaktus', '#15803d', 'block'],
    ['sugar_cane', 'Trzcina cukrowa', '#84cc16'],
    ['vine', 'Pnącza', '#16a34a'],
    ['lily_pad', 'Lilia wodna', '#15803d'],
    ['pumpkin', 'Dynia', '#ea580c', 'block'],
    ['carved_pumpkin', 'Wykrojona dynia', '#ea580c', 'block'],
    ['jack_o_lantern', 'Jack o\'Lantern', '#f97316', 'block'],
    ['melon', 'Arbuz (blok)', '#65a30d', 'block'],
    ['poppy', 'Mak', '#ef4444'],
    ['dandelion', 'Mlecz', '#facc15'],
    ['blue_orchid', 'Niebieska orchidea', '#38bdf8'],
    ['sunflower', 'Słonecznik', '#facc15'],
    ['wither_rose', 'Róża Withera', '#52525b']
  ].forEach((x) => addItem(x[0], x[1], 'wood', 'all', x[2], x[3] ? { svgType: x[3] } : null));

  // --- E. BLOKI KOLOROWE ---
  const DYE_COLORS = [
    ['white',      'Biały',           'Biała',           'Białe',           '#f8fafc'],
    ['light_gray', 'Jasnoszary',      'Jasnoszara',      'Jasnoszare',      '#cbd5e1'],
    ['gray',       'Szary',           'Szara',           'Szare',           '#64748b'],
    ['black',      'Czarny',          'Czarna',          'Czarne',          '#334155'],
    ['brown',      'Brązowy',         'Brązowa',         'Brązowe',         '#9a6330'],
    ['red',        'Czerwony',        'Czerwona',        'Czerwone',        '#dc2626'],
    ['orange',     'Pomarańczowy',    'Pomarańczowa',    'Pomarańczowe',    '#f97316'],
    ['yellow',     'Żółty',           'Żółta',           'Żółte',           '#facc15'],
    ['lime',       'Jasnozielony',    'Jasnozielona',    'Jasnozielone',    '#84cc16'],
    ['green',      'Zielony',         'Zielona',         'Zielone',         '#16a34a'],
    ['cyan',       'Błękitny',        'Błękitna',        'Błękitne',        '#06b6d4'],
    ['light_blue', 'Jasnoniebieski',  'Jasnoniebieska',  'Jasnoniebieskie', '#38bdf8'],
    ['blue',       'Niebieski',       'Niebieska',       'Niebieskie',      '#2563eb'],
    ['purple',     'Fioletowy',       'Fioletowa',       'Fioletowe',       '#9333ea'],
    ['magenta',    'Karmazynowy',     'Karmazynowa',     'Karmazynowe',     '#d946ef'],
    ['pink',       'Różowy',          'Różowa',          'Różowe',          '#f472b6']
  ];

  DYE_COLORS.forEach(([c, m, f, n, hex]) => {
    addItem(`${c}_wool`, `${f} wełna`, 'colored', 'all', hex, { svgType: 'block' });
    addItem(`${c}_concrete`, `${m} beton`, 'colored', 'all', hex, { svgType: 'block' });
    addItem(`${c}_concrete_powder`, `${m} cement`, 'colored', 'all', hex, { svgType: 'block' });
    addItem(`${c}_terracotta`, `${f} terakota`, 'colored', 'all', hex, { svgType: 'block' });
    addItem(`${c}_glazed_terracotta`, `${f} glazurowana terakota`, 'colored', 'all', hex, { svgType: 'block' });
    addItem(`${c}_stained_glass`, `${n} barwione szkło`, 'colored', 'all', hex, { svgType: 'block' });
    addItem(`${c}_stained_glass_pane`, `${f} barwiona szyba`, 'colored', 'all', hex);
    addItem(`${c}_carpet`, `${m} dywan`, 'colored', 'all', hex);
    addItem(`${c}_bed`, `${n} łóżko`, 'colored', 'all', hex);
    addItem(`${c}_banner`, `${m} sztandar`, 'colored', 'all', hex);
    addItem(`${c}_shulker_box`, `${f} shulkerowa skrzynia`, 'colored', 'all', hex, { svgType: 'chest' });
    addItem(`${c}_candle`, `${f} świeca`, 'colored', 'all', hex);
    addItem(`${c}_dye`, `${m} barwnik`, 'colored', 'all', hex);
  });

  // --- F. REDSTONE I STACJE ROBOCZE ---
  [
    ['tnt', 'TNT', '#dc2626', 'block'],
    ['redstone', 'Proszek redstone', '#ef4444', 'redstone'],
    ['redstone_block', 'Blok redstone', '#dc2626', 'block'],
    ['redstone_torch', 'Pochodnia redstone', '#ef4444', 'redstone'],
    ['redstone_lamp', 'Lampa redstone', '#d97706', 'block'],
    ['repeater', 'Przekaźnik (Repeater)', '#ef4444', 'redstone'],
    ['comparator', 'Komparator', '#ef4444', 'redstone'],
    ['piston', 'Tłok (Piston)', '#94a3b8', 'redstone'],
    ['sticky_piston', 'Lepki tłok', '#22c55e', 'redstone'],
    ['observer', 'Detektor (Observer)', '#64748b', 'redstone'],
    ['hopper', 'Lej (Hopper)', '#71717a', 'redstone'],
    ['dispenser', 'Dozownik (Dispenser)', '#71717a', 'block'],
    ['dropper', 'Podajnik (Dropper)', '#71717a', 'block'],
    ['crafter', 'Wytwarzacz (Crafter 1.21+)', '#94a3b8', 'block'],
    ['copper_bulb', 'Miedziana żarówka (1.21+)', '#d97757', 'block'],
    ['lever', 'Dźwignia', '#a16207', 'redstone'],
    ['stone_button', 'Kamienny przycisk', '#94a3b8', 'redstone'],
    ['oak_button', 'Dębowy przycisk', '#b58d52', 'redstone'],
    ['stone_pressure_plate', 'Kamienna płyta naciskowa', '#94a3b8'],
    ['oak_pressure_plate', 'Dębowa płyta naciskowa', '#b58d52'],
    ['heavy_weighted_pressure_plate', 'Żelazna płyta naciskowa', '#d4d4d8'],
    ['light_weighted_pressure_plate', 'Złota płyta naciskowa', '#facc15'],
    ['daylight_detector', 'Detektor światła dziennego', '#ca8a04', 'redstone'],
    ['tripwire_hook', 'Zaczep na linkę (Klucz)', '#94a3b8', 'key'],
    ['target', 'Tarcza strzelnicza', '#ef4444', 'block'],
    ['sculk_sensor', 'Czujnik sculku', '#0d9488', 'redstone'],
    ['calibrated_sculk_sensor', 'Skalibrowany czujnik sculku', '#9333ea', 'redstone'],
    ['slime_block', 'Blok szlamu', '#4ade80', 'block'],
    ['honey_block', 'Blok miodu', '#f59e0b', 'block'],
    ['rail', 'Tory', '#94a3b8'],
    ['powered_rail', 'Zasilane tory', '#facc15'],
    ['detector_rail', 'Tory z czujnikiem', '#ef4444'],
    ['activator_rail', 'Tory aktywacyjne', '#dc2626'],
    ['iron_door', 'Żelazne drzwi', '#d4d4d8'],
    ['iron_trapdoor', 'Żelazna klapa', '#d4d4d8'],
    ['crafting_table', 'Stół rzemieślniczy', '#b45309', 'block'],
    ['furnace', 'Piec', '#64748b', 'block'],
    ['blast_furnace', 'Piec hutniczy', '#475569', 'block'],
    ['smoker', 'Wędzarka', '#78716c', 'block'],
    ['chest', 'Skrzynia', '#b45309', 'chest'],
    ['trapped_chest', 'Skrzynia-pułapka', '#b45309', 'chest'],
    ['barrel', 'Beczka', '#854d0e', 'chest'],
    ['ender_chest', 'Skrzynia Endu', '#0f766e', 'chest'],
    ['shulker_box', 'Shulkerowa skrzynia', '#a855f7', 'chest'],
    ['anvil', 'Kowadło', '#64748b', 'block'],
    ['enchanting_table', 'Stół do zaklinania', '#7c3aed', 'book'],
    ['brewing_stand', 'Statyw alchemiczny', '#f59e0b', 'potion'],
    ['smithing_table', 'Stół kowalski', '#475569', 'block'],
    ['grindstone', 'Kamień szlifierski', '#94a3b8'],
    ['stonecutter', 'Przecinarka', '#94a3b8'],
    ['cartography_table', 'Stół kartograficzny', '#b45309'],
    ['fletching_table', 'Stół łuczarski', '#d5c48c'],
    ['loom', 'Krosno', '#b58d52'],
    ['composter', 'Kompostownik', '#854d0e'],
    ['cauldron', 'Kocioł', '#52525b'],
    ['lectern', 'Pulpit (Lectern)', '#b45309', 'book'],
    ['jukebox', 'Szafa grająca', '#92400e', 'block'],
    ['note_block', 'Blok dźwiękowy', '#a16207', 'block'],
    ['bell', 'Dzwon', '#facc15'],
    ['beacon', 'Magiczna latarnia (Beacon)', '#38bdf8', 'star'],
    ['conduit', 'Przewodnia (Conduit)', '#2dd4bf', 'star'],
    ['respawn_anchor', 'Kotwica odrodzenia', '#7c3aed', 'block'],
    ['lodestone', 'Magnetyt (Lodestone)', '#64748b', 'block'],
    ['torch', 'Pochodnia', '#f59e0b', 'fire'],
    ['soul_torch', 'Pochodnia dusz', '#38bdf8', 'fire'],
    ['lantern', 'Latarenka', '#f59e0b', 'fire'],
    ['soul_lantern', 'Latarenka dusz', '#38bdf8', 'fire'],
    ['campfire', 'Ognisko', '#f97316', 'fire'],
    ['soul_campfire', 'Ognisko dusz', '#38bdf8', 'fire'],
    ['end_rod', 'Słupek Endu', '#f8fafc'],
    ['lightning_rod', 'Piorunochron', '#d97757']
  ].forEach((x) => addItem(x[0], x[1], 'redstone', 'all', x[2], x[3] ? { svgType: x[3] } : null));

  // --- G. SUROWCE I PRZEDMIOTY UŻYTKOWE ---
  [
    ['player_head', 'Głowa gracza (player_head)', '#f59e0b', { isHead: true, svgType: 'head' }],
    ['totem_of_undying', 'Totem nieśmiertelności', '#fbbf24', { svgType: 'star' }],
    ['nether_star', 'Gwiazda Netheru', '#f8fafc', { svgType: 'star' }],
    ['dragon_egg', 'Jajo smoka', '#7c3aed', { svgType: 'egg' }],
    ['dragon_head', 'Głowa smoka', '#6d28d9', { svgType: 'head' }],
    ['wither_skeleton_skull', 'Czaszka witherowego szkieleta', '#52525b', { svgType: 'head' }],
    ['end_crystal', 'Kryształ Endu', '#d946ef', { svgType: 'gem' }],
    ['ender_pearl', 'Perła Endu', '#0d9488', { svgType: 'gem' }],
    ['ender_eye', 'Oko Endu', '#10b981', { svgType: 'gem' }],
    ['firework_rocket', 'Fajerwerka', '#f43f5e', { svgType: 'fire' }],
    ['fire_charge', 'Kula ognia', '#f97316', { svgType: 'fire' }],
    ['wind_charge', 'Ładunek wiatru (1.21+)', '#bae6fd', { svgType: 'star' }],
    ['paper', 'Papier (kupon / bilet)', '#f1f5f9', { svgType: 'tag' }],
    ['book', 'Książka', '#b45309', { svgType: 'book' }],
    ['writable_book', 'Książka z piórem', '#b45309', { svgType: 'book' }],
    ['written_book', 'Zapisana książka', '#7c3aed', { svgType: 'book' }],
    ['enchanted_book', 'Zaklęta książka', '#c084fc', { svgType: 'book' }],
    ['map', 'Pusta mapa', '#e7d59b', { svgType: 'tag' }],
    ['stick', 'Patyk', '#a16207', { svgType: 'rod' }],
    ['blaze_rod', 'Płomienna różdżka', '#f97316', { svgType: 'rod' }],
    ['blaze_powder', 'Płomienny proszek', '#fb923c'],
    ['breeze_rod', 'Różdżka wichru (1.21+)', '#93c5fd', { svgType: 'rod' }],
    ['heavy_core', 'Ciężki rdzeń (1.21+)', '#64748b', { svgType: 'block' }],
    ['trial_key', 'Klucz próby (1.21+)', '#d97706', { svgType: 'key' }],
    ['ominous_trial_key', 'Złowieszczy klucz (1.21+)', '#0d9488', { svgType: 'key' }],
    ['coal', 'Węgiel', '#52525b', { svgType: 'gem' }],
    ['charcoal', 'Węgiel drzewny', '#52525b'],
    ['raw_iron', 'Surowe żelazo', '#c4a484'],
    ['iron_ingot', 'Sztabka żelaza', '#e4e4e7', { svgType: 'ingot' }],
    ['iron_nugget', 'Bryłka żelaza', '#d4d4d8'],
    ['raw_copper', 'Surowa miedź', '#d97757'],
    ['copper_ingot', 'Sztabka miedzi', '#d97757', { svgType: 'ingot' }],
    ['raw_gold', 'Surowe złoto', '#eab308'],
    ['gold_ingot', 'Sztabka złota', '#facc15', { svgType: 'ingot' }],
    ['gold_nugget', 'Bryłka złota', '#fde047'],
    ['diamond', 'Diament', '#38bdf8', { svgType: 'gem' }],
    ['emerald', 'Szmaragd', '#10b981', { svgType: 'gem' }],
    ['lapis_lazuli', 'Lazuryt', '#2563eb', { svgType: 'gem' }],
    ['quartz', 'Kwarc Netheru', '#f1f5f9', { svgType: 'gem' }],
    ['amethyst_shard', 'Odłamek ametystu', '#a855f7', { svgType: 'gem' }],
    ['netherite_scrap', 'Odłamek netherytu', '#6b4c43'],
    ['netherite_ingot', 'Sztabka netherytu', '#716570', { svgType: 'ingot' }],
    ['netherite_upgrade_smithing_template', 'Szablon ulepszenia netherytu', '#716570', { svgType: 'tag' }],
    ['flint', 'Krzemień', '#64748b'],
    ['feather', 'Pióro', '#f1f5f9'],
    ['leather', 'Skóra', '#92400e'],
    ['string', 'Nić', '#e2e8f0'],
    ['gunpowder', 'Proch', '#64748b'],
    ['slime_ball', 'Kula szlamu', '#4ade80'],
    ['magma_cream', 'Magmowy krem', '#f97316'],
    ['ghast_tear', 'Łza ghasta', '#e2e8f0'],
    ['phantom_membrane', 'Błona fantoma', '#cbd5e1'],
    ['shulker_shell', 'Skorupa shulkera', '#a855f7'],
    ['nautilus_shell', 'Muszla łodzika', '#e2e8f0'],
    ['heart_of_the_sea', 'Serce morza', '#38bdf8', { svgType: 'gem' }],
    ['bone', 'Kość', '#e2e8f0'],
    ['bone_meal', 'Mączka kostna', '#f8fafc'],
    ['glowstone_dust', 'Pył jasnogłazu', '#facc15'],
    ['nether_wart', 'Netherowa brodawka', '#991b1b'],
    ['arrow', 'Strzała', '#cbd5e1', { svgType: 'bow' }],
    ['spectral_arrow', 'Widmowa strzała', '#facc15', { svgType: 'bow' }],
    ['tipped_arrow', 'Strzała z efektem', '#c084fc', { svgType: 'bow' }],
    ['snowball', 'Śnieżka', '#f8fafc'],
    ['egg', 'Jajko', '#fef3c7', { svgType: 'egg' }],
    ['wheat', 'Pszenica', '#ca8a04'],
    ['wheat_seeds', 'Nasiona pszenicy', '#84cc16'],
    ['oak_boat', 'Dębowa łódka', '#a16207'],
    ['oak_chest_boat', 'Dębowa łódka ze skrzynią', '#a16207'],
    ['minecart', 'Wagonik', '#94a3b8'],
    ['chest_minecart', 'Wagonik ze skrzynią', '#b45309'],
    ['hopper_minecart', 'Wagonik z lejem', '#52525b'],
    ['tnt_minecart', 'Wagonik z TNT', '#dc2626'],
    ['armor_stand', 'Stojak na zbroję', '#b58d52'],
    ['item_frame', 'Ramka na przedmiot', '#b45309'],
    ['glow_item_frame', 'Świecąca ramka na przedmiot', '#38bdf8'],
    ['painting', 'Obraz', '#a16207'],
    ['flower_pot', 'Doniczka', '#b4533c'],
    ['goat_horn', 'Kozi róg', '#d6d3d1'],
    ['bundle', 'Sakwa (Bundle)', '#b45309', { svgType: 'chest' }],
    ['music_disc_pigstep', 'Płyta muzyczna Pigstep', '#f59e0b'],
    ['music_disc_otherside', 'Płyta muzyczna Otherside', '#2dd4bf'],
    ['music_disc_cat', 'Płyta muzyczna Cat', '#4ade80']
  ].forEach((x) => addItem(x[0], x[1], 'utility', 'all', x[2], x[3]));

  // --- H. JEDZENIE I MIKSTURY ---
  [
    ['enchanted_golden_apple', 'Zaklęte złote jabłko (Kox)', '#f59e0b', 'food'],
    ['golden_apple', 'Złote jabłko (Refil)', '#facc15', 'food'],
    ['golden_carrot', 'Złota marchewka', '#fbbf24', 'food'],
    ['cooked_beef', 'Befsztyk (Stek)', '#b45309', 'food'],
    ['cooked_porkchop', 'Pieczony schab', '#d97706', 'food'],
    ['cooked_chicken', 'Pieczony kurczak', '#ca8a04', 'food'],
    ['cooked_mutton', 'Pieczona baranina', '#b45309', 'food'],
    ['cooked_cod', 'Pieczony dorsz', '#d6d3d1', 'food'],
    ['cooked_salmon', 'Pieczony łosoś', '#fb7185', 'food'],
    ['bread', 'Chleb', '#ca8a04', 'food'],
    ['baked_potato', 'Pieczony ziemniak', '#d97706', 'food'],
    ['apple', 'Jabłko', '#ef4444', 'food'],
    ['melon_slice', 'Kawałek arbuza', '#f43f5e', 'food'],
    ['sweet_berries', 'Słodkie jagody', '#dc2626', 'food'],
    ['glow_berries', 'Świecące jagody', '#f59e0b', 'food'],
    ['carrot', 'Marchewka', '#f97316', 'food'],
    ['potato', 'Ziemniak', '#ca8a04', 'food'],
    ['cookie', 'Ciastko', '#a16207', 'food'],
    ['cake', 'Ciasto', '#f43f5e', 'food'],
    ['pumpkin_pie', 'Placek dyniowy', '#ea580c', 'food'],
    ['mushroom_stew', 'Zupa grzybowa', '#b45309', 'food'],
    ['suspicious_stew', 'Podejrzana potrawka', '#84cc16', 'food'],
    ['honey_bottle', 'Butelka miodu', '#f59e0b', 'potion'],
    ['chorus_fruit', 'Owoc refrenusu', '#a855f7', 'food'],
    ['rotten_flesh', 'Zgniłe mięso', '#854d0e', 'food'],
    ['spider_eye', 'Oko pająka', '#991b1b'],
    ['pufferfish', 'Rozdymka', '#facc15'],
    ['glass_bottle', 'Szklana butelka', '#bae6fd', 'potion'],
    ['potion', 'Mikstura', '#ec4899', 'potion'],
    ['splash_potion', 'Mikstura miotana', '#f472b6', 'potion'],
    ['lingering_potion', 'Mikstura trwała', '#c084fc', 'potion'],
    ['ominous_bottle', 'Złowieszcza butelka (1.21+)', '#0d9488', 'potion'],
    ['experience_bottle', 'Zaklęta butelka (EXP)', '#84cc16', 'potion']
  ].forEach((x) => addItem(x[0], x[1], 'food', 'all', x[2], x[3] ? { svgType: x[3] } : null));

  // --- I. ADMIN, TECHNICZNE I JAJA PRZYZYWAJĄCE ---
  [
    ['command_block', 'Blok poleceń (Command Block)', '#d97706', 'cmdblock'],
    ['repeating_command_block', 'Powtarzający blok poleceń', '#7c3aed', 'cmdblock'],
    ['chain_command_block', 'Łańcuchowy blok poleceń', '#059669', 'cmdblock'],
    ['command_block_minecart', 'Wagonik z blokiem poleceń', '#d97706', 'cmdblock'],
    ['barrier', 'Bariera (niewidzialny blok)', '#ef4444', 'cmdblock'],
    ['light', 'Blok światła (1.17+)', '#fde047', 'star'],
    ['debug_stick', 'Patyk debugowania', '#c084fc', 'rod'],
    ['structure_block', 'Blok struktur', '#6366f1', 'cmdblock'],
    ['structure_void', 'Pustka struktur', '#38bdf8', 'cmdblock'],
    ['jigsaw', 'Blok puzzli (Jigsaw)', '#8b5cf6', 'cmdblock'],
    ['spawner', 'Spawner mobów', '#64748b', 'cmdblock'],
    ['trial_spawner', 'Spawner próby (1.21+)', '#0d9488', 'cmdblock'],
    ['vault', 'Skarbiec (Vault 1.21+)', '#0284c7', 'chest'],
    ['end_portal_frame', 'Rama portalu Endu', '#0f766e', 'block'],
    ['reinforced_deepslate', 'Wzmocniony łupek', '#475569', 'block'],
    ['zombie_spawn_egg', 'Jajo przyzywające: Zombie', '#22c55e', 'egg'],
    ['skeleton_spawn_egg', 'Jajo przyzywające: Szkielet', '#cbd5e1', 'egg'],
    ['creeper_spawn_egg', 'Jajo przyzywające: Creeper', '#4ade80', 'egg'],
    ['spider_spawn_egg', 'Jajo przyzywające: Pająk', '#52525b', 'egg'],
    ['enderman_spawn_egg', 'Jajo przyzywające: Enderman', '#7c3aed', 'egg'],
    ['villager_spawn_egg', 'Jajo przyzywające: Osadnik', '#a16207', 'egg'],
    ['iron_golem_spawn_egg', 'Jajo przyzywające: Żelazny Golem', '#e4e4e7', 'egg'],
    ['pillager_spawn_egg', 'Jajo przyzywające: Rozbójnik', '#64748b', 'egg'],
    ['evoker_spawn_egg', 'Jajo przyzywające: Przywoływacz', '#475569', 'egg'],
    ['ravager_spawn_egg', 'Jajo przyzywające: Niszczyciel', '#52525b', 'egg'],
    ['warden_spawn_egg', 'Jajo przyzywające: Warden', '#0f766e', 'egg'],
    ['breeze_spawn_egg', 'Jajo przyzywające: Breeze (1.21+)', '#93c5fd', 'egg'],
    ['blaze_spawn_egg', 'Jajo przyzywające: Płomyk', '#f97316', 'egg'],
    ['ghast_spawn_egg', 'Jajo przyzywające: Ghast', '#f8fafc', 'egg'],
    ['piglin_spawn_egg', 'Jajo przyzywające: Piglin', '#f472b6', 'egg'],
    ['wither_skeleton_spawn_egg', 'Jajo przyzywające: Witherowy szkielet', '#52525b', 'egg'],
    ['shulker_spawn_egg', 'Jajo przyzywające: Shulker', '#a855f7', 'egg'],
    ['slime_spawn_egg', 'Jajo przyzywające: Szlam', '#4ade80', 'egg'],
    ['wolf_spawn_egg', 'Jajo przyzywające: Wilk', '#d6d3d1', 'egg'],
    ['cat_spawn_egg', 'Jajo przyzywające: Kot', '#f59e0b', 'egg'],
    ['horse_spawn_egg', 'Jajo przyzywające: Koń', '#92400e', 'egg'],
    ['cow_spawn_egg', 'Jajo przyzywające: Krowa', '#854d0e', 'egg'],
    ['pig_spawn_egg', 'Jajo przyzywające: Świnia', '#f472b6', 'egg'],
    ['sheep_spawn_egg', 'Jajo przyzywające: Owca', '#f8fafc', 'egg'],
    ['chicken_spawn_egg', 'Jajo przyzywające: Kura', '#e2e8f0', 'egg'],
    ['axolotl_spawn_egg', 'Jajo przyzywające: Aksolotl', '#f472b6', 'egg'],
    ['allay_spawn_egg', 'Jajo przyzywające: Otuszek (Allay)', '#38bdf8', 'egg']
  ].forEach((x) => addItem(x[0], x[1], 'admin', 'all', x[2], { svgType: x[3] }));

  /* ------------------------------------------------------------------------
     4B. CZYSTE IKONKI SVG
     ------------------------------------------------------------------------ */
  const SVG_PATHS = {
    sword:
      '<path d="M19 3l2 2-9.5 9.5-2-2L19 3z" fill="currentColor" opacity="0.95"/>' +
      '<path d="M19 3l2 2-9.5 9.5-2-2L19 3z" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/>' +
      '<path d="M7 11l6 6M5 19l4-4M4 20l2-2" stroke="#cbd5e1" stroke-width="2" stroke-linecap="round"/>',
    axe:
      '<path d="M14 4c3 0 6 2 6 5.5 0 2-1.5 3.5-3.5 3.5H13V4h1z" fill="currentColor" opacity="0.92"/>' +
      '<path d="M13 5L5 20" stroke="#c08446" stroke-width="2.2" stroke-linecap="round"/>',
    pickaxe:
      '<path d="M5 7c4-3.5 10-3.5 14 0l-2 2.5c-2.8-2-7.2-2-10 0L5 7z" fill="currentColor" opacity="0.95"/>' +
      '<path d="M12 7v13" stroke="#c08446" stroke-width="2.2" stroke-linecap="round"/>',
    shovel:
      '<path d="M14.5 3.5l6 6-3 3a3.5 3.5 0 0 1-5 0l-1-1a3.5 3.5 0 0 1 0-5l3-3z" fill="currentColor" opacity="0.92"/>' +
      '<path d="M12 12l-7.5 7.5" stroke="#c08446" stroke-width="2.2" stroke-linecap="round"/>',
    hoe:
      '<path d="M13 5h7v3.5h-4.5L13 10V5z" fill="currentColor" opacity="0.95"/>' +
      '<path d="M13 6L6 20" stroke="#c08446" stroke-width="2.2" stroke-linecap="round"/>',
    bow:
      '<path d="M6 19C5 11 11 5 19 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>' +
      '<path d="M6 19L19 6" stroke="#e2e8f0" stroke-width="1.2" stroke-dasharray="2 1"/>' +
      '<path d="M8 8l8 8m0-5v5h-5" fill="none" stroke="#f8fafc" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',
    crossbow:
      '<path d="M4 11c4-5 12-5 16 0" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>' +
      '<path d="M4 11l8 3 8-3" fill="none" stroke="#e2e8f0" stroke-width="1.3"/>' +
      '<path d="M12 5v15" stroke="#c08446" stroke-width="2.2" stroke-linecap="round"/>',
    trident:
      '<path d="M12 4v16M7 5v4a5 5 0 0 0 10 0V5M7 5l-1 2M17 5l1 2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
    mace:
      '<rect x="11" y="3" width="9" height="8" rx="1.5" fill="currentColor" opacity="0.95"/>' +
      '<path d="M13 11l-7.5 8.5" stroke="#c08446" stroke-width="2.4" stroke-linecap="round"/>',
    shield:
      '<path d="M12 3l7 3v5.5c0 4.5-3 7.5-7 9.5-4-2-7-5-7-9.5V6l7-3z" fill="currentColor" opacity="0.28" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>' +
      '<path d="M12 4v15" stroke="currentColor" stroke-width="1.4" opacity="0.7"/>',
    helmet:
      '<path d="M5 13a7 7 0 0 1 14 0v5h-4v-3H9v3H5v-5z" fill="currentColor" opacity="0.9"/>',
    chestplate:
      '<path d="M7 4l3 2h4l3-2 3 3-2 4h-2v9H8v-9H6L4 7l3-3z" fill="currentColor" opacity="0.9"/>',
    leggings:
      '<path d="M6 4h12v16h-4.5v-8h-3v8H6V4z" fill="currentColor" opacity="0.9"/>',
    boots:
      '<path d="M5 6h4v8h2v4H4v-3h1V6zm10 0h4v9h1v3h-7v-4h2V6z" fill="currentColor" opacity="0.9"/>',
    elytra:
      '<path d="M11 6C7 6 4 10 4 17l5 2 2-7V6zm2 0c4 0 7 4 7 11l-5 2-2-7V6z" fill="currentColor" opacity="0.88"/>',
    block:
      '<polygon points="12,3 20,7.5 12,12 4,7.5" fill="currentColor" opacity="0.98"/>' +
      '<polygon points="4,7.5 12,12 12,21 4,16.5" fill="currentColor" opacity="0.68"/>' +
      '<polygon points="20,7.5 12,12 12,21 20,16.5" fill="currentColor" opacity="0.45"/>' +
      '<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="1"/>',
    redstone:
      '<circle cx="12" cy="12" r="4" fill="currentColor"/>' +
      '<path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
    chest:
      '<rect x="4" y="6" width="16" height="13" rx="2" fill="currentColor" opacity="0.85"/>' +
      '<path d="M4 11h16" stroke="rgba(0,0,0,0.55)" stroke-width="1.6"/>' +
      '<rect x="10.5" y="9.5" width="3" height="3.5" rx="0.6" fill="#f8fafc"/>',
    book:
      '<path d="M5 4h11a2 2 0 0 1 2 2v14H7a2 2 0 0 1-2-2V4z" fill="currentColor" opacity="0.88"/>' +
      '<path d="M7 16h11v4H7a2 2 0 0 1 0-4z" fill="#f1ede6"/>',
    food:
      '<path d="M12 7c2.8-1 6 1 6 5.5 0 4.5-3 7.5-6 7.5s-6-3-6-7.5C6 8 9.2 6 12 7z" fill="currentColor" opacity="0.92"/>' +
      '<path d="M12 7c0-2 1.5-3.5 3-4" fill="none" stroke="#84cc16" stroke-width="2" stroke-linecap="round"/>',
    potion:
      '<path d="M9 3h6v2h-1v3.2l4.2 5.8A3 3 0 0 1 15.8 19H8.2a3 3 0 0 1-2.4-5L10 8.2V5H9V3z" fill="currentColor" opacity="0.88" stroke="rgba(255,255,255,0.35)" stroke-width="1"/>',
    gem:
      '<polygon points="12,3 20,10 12,21 4,10" fill="currentColor" opacity="0.92" stroke="rgba(255,255,255,0.35)" stroke-width="1"/>',
    ingot:
      '<polygon points="6,10 15,6 19,9 10,13" fill="currentColor" opacity="0.98"/>' +
      '<polygon points="4,14 6,10 10,13 8,17" fill="currentColor" opacity="0.72"/>' +
      '<polygon points="10,13 19,9 20,13 8,17" fill="currentColor" opacity="0.52"/>',
    egg:
      '<path d="M12 3c-3.8 0-6.5 5.5-6.5 10.2C5.5 17.5 8.3 20.5 12 20.5s6.5-3 6.5-7.3C18.5 8.5 15.8 3 12 3z" fill="currentColor" opacity="0.88"/>' +
      '<circle cx="10" cy="11" r="1.4" fill="rgba(0,0,0,0.35)"/><circle cx="14" cy="14" r="1.8" fill="rgba(0,0,0,0.3)"/>',
    head:
      '<rect x="5" y="5" width="14" height="14" rx="2" fill="currentColor" opacity="0.9"/>' +
      '<rect x="8" y="10" width="2.5" height="2" fill="#0f172a"/><rect x="13.5" y="10" width="2.5" height="2" fill="#0f172a"/>' +
      '<rect x="10" y="14" width="4" height="1.8" fill="#0f172a" opacity="0.7"/>',
    cmdblock:
      '<rect x="4" y="4" width="16" height="16" rx="2" fill="currentColor" opacity="0.85" stroke="rgba(255,255,255,0.35)" stroke-width="1.2"/>' +
      '<rect x="8.5" y="8.5" width="7" height="7" rx="1" fill="#0f172a" opacity="0.7"/>' +
      '<circle cx="12" cy="12" r="1.6" fill="#38bdf8"/>',
    rod:
      '<path d="M5 19L19 5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>',
    star:
      '<polygon points="12,3 14.7,8.7 21,9.5 16.3,13.9 17.5,20 12,17 6.5,20 7.7,13.9 3,9.5 9.3,8.7" fill="currentColor" opacity="0.94"/>',
    key:
      '<circle cx="8.5" cy="9.5" r="4" fill="none" stroke="currentColor" stroke-width="2.2"/>' +
      '<path d="M11.5 12.5L19 20M16 17l2.5-2.5M14 15l2-2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    fire:
      '<path d="M12 3c2 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2.5 1.5-4.5 2.5-6 0 2 1 3 2 3-0.5-2.5 0-5 0.5-7z" fill="currentColor" opacity="0.94"/>',
    compass:
      '<circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="2"/>' +
      '<polygon points="12,6.5 14,12 12,17.5 10,12" fill="currentColor"/>',
    bucket:
      '<path d="M6 7h12l-1.5 12h-9L6 7z" fill="currentColor" opacity="0.85"/>' +
      '<path d="M8 7a4 4 0 0 1 8 0" fill="none" stroke="#cbd5e1" stroke-width="1.8"/>',
    shears:
      '<circle cx="7.5" cy="16.5" r="2.5" fill="none" stroke="currentColor" stroke-width="2"/>' +
      '<circle cx="16.5" cy="16.5" r="2.5" fill="none" stroke="currentColor" stroke-width="2"/>' +
      '<path d="M9.5 14.5L17 5M14.5 14.5L7 5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    tag:
      '<path d="M4 11V5h6l9.5 9.5-6 6L4 11z" fill="currentColor" opacity="0.88"/>' +
      '<circle cx="8" cy="8.5" r="1.4" fill="#0f172a"/>',
    tool:
      '<path d="M14.5 6.5a4 4 0 0 0 3 3l-9.5 9.5-3-3 9.5-9.5z" fill="currentColor" opacity="0.88"/>'
  };

  function getItemIconSvg(itemOrId, size) {
    const px = size || 20;
    const item = typeof itemOrId === 'string' ? getItem(itemOrId) : itemOrId;
    const type = item && item.svgType ? item.svgType : null;
    const color = item && item.tint ? item.tint : '#94a3b8';

    if (!type || !SVG_PATHS[type]) {
      return `<span class="mc-item-dot-fallback" style="background:${color};"></span>`;
    }
    return `<svg class="mc-item-svg" width="${px}" height="${px}" viewBox="0 0 24 24" aria-hidden="true" style="color:${color};">${SVG_PATHS[type]}</svg>`;
  }

  /* ------------------------------------------------------------------------
     5. PEŁNA LISTA ZAKLĘĆ (42 OFICJALNE — PL / EN / ES)
     ------------------------------------------------------------------------ */
  const ENCHANTS = [
    { id: 'sharpness',             name: 'Ostrość',                  nameEn: 'Sharpness',             nameEs: 'Filo',                      maxVanilla: 5, legacyId: 16, essName: 'sharpness',             targets: ['sword', 'axe'] },
    { id: 'smite',                 name: 'Pogromca nieumarłych',     nameEn: 'Smite',                 nameEs: 'Castigo',                   maxVanilla: 5, legacyId: 17, essName: 'smite',                 targets: ['sword', 'axe', 'mace'] },
    { id: 'bane_of_arthropods',    name: 'Zmora stawonogów',         nameEn: 'Bane of Arthropods',    nameEs: 'Perdición de artrópodos',   maxVanilla: 5, legacyId: 18, essName: 'baneofarthropods',      targets: ['sword', 'axe', 'mace'] },
    { id: 'knockback',             name: 'Odrzut',                   nameEn: 'Knockback',             nameEs: 'Empuje',                    maxVanilla: 2, legacyId: 19, essName: 'knockback',             targets: ['sword'] },
    { id: 'fire_aspect',           name: 'Zaklęty ogień',            nameEn: 'Fire Aspect',           nameEs: 'Aspecto ígneo',             maxVanilla: 2, legacyId: 20, essName: 'fireaspect',            targets: ['sword', 'mace'] },
    { id: 'looting',               name: 'Grabież',                  nameEn: 'Looting',               nameEs: 'Saqueo',                    maxVanilla: 3, legacyId: 21, essName: 'looting',               targets: ['sword'] },
    { id: 'sweeping_edge',         name: 'Szerokie ostrze',          nameEn: 'Sweeping Edge',         nameEs: 'Filo arrasador',            maxVanilla: 3, legacyId: 22, essName: 'sweeping',              targets: ['sword'] },
    { id: 'density',               name: 'Gęstość (1.21+)',          nameEn: 'Density (1.21+)',       nameEs: 'Densidad (1.21+)',          maxVanilla: 5, legacyId: null, essName: 'density',             targets: ['mace'] },
    { id: 'breach',                name: 'Przełamanie (1.21+)',      nameEn: 'Breach (1.21+)',        nameEs: 'Brecha (1.21+)',            maxVanilla: 4, legacyId: null, essName: 'breach',              targets: ['mace'] },
    { id: 'wind_burst',            name: 'Podmuch wiatru (1.21+)',   nameEn: 'Wind Burst (1.21+)',    nameEs: 'Ráfaga de viento (1.21+)',  maxVanilla: 3, legacyId: null, essName: 'wind_burst',          targets: ['mace'] },
    { id: 'efficiency',            name: 'Wydajność',                nameEn: 'Efficiency',            nameEs: 'Eficiencia',                maxVanilla: 5, legacyId: 32, essName: 'efficiency',            targets: ['pickaxe', 'axe', 'tool'] },
    { id: 'silk_touch',            name: 'Jedwabny dotyk',           nameEn: 'Silk Touch',            nameEs: 'Toque de seda',             maxVanilla: 1, legacyId: 33, essName: 'silktouch',             targets: ['pickaxe', 'axe', 'tool'] },
    { id: 'fortune',               name: 'Szczęście',                nameEn: 'Fortune',               nameEs: 'Fortuna',                   maxVanilla: 3, legacyId: 35, essName: 'fortune',               targets: ['pickaxe', 'axe', 'tool'] },
    { id: 'power',                 name: 'Moc',                      nameEn: 'Power',                 nameEs: 'Poder',                     maxVanilla: 5, legacyId: 48, essName: 'power',                 targets: ['bow'] },
    { id: 'punch',                 name: 'Uderzenie',                nameEn: 'Punch',                 nameEs: 'Retroceso',                 maxVanilla: 2, legacyId: 49, essName: 'punch',                 targets: ['bow'] },
    { id: 'flame',                 name: 'Płomień',                  nameEn: 'Flame',                 nameEs: 'Fuego',                     maxVanilla: 1, legacyId: 50, essName: 'flame',                 targets: ['bow'] },
    { id: 'infinity',              name: 'Nieskończoność',           nameEn: 'Infinity',              nameEs: 'Infinidad',                 maxVanilla: 1, legacyId: 51, essName: 'infinity',              targets: ['bow'] },
    { id: 'quick_charge',          name: 'Szybkie ładowanie',        nameEn: 'Quick Charge',          nameEs: 'Carga rápida',              maxVanilla: 3, legacyId: null, essName: 'quickcharge',         targets: ['crossbow'] },
    { id: 'multishot',             name: 'Wielostrzał',              nameEn: 'Multishot',             nameEs: 'Multidisparo',              maxVanilla: 1, legacyId: null, essName: 'multishot',           targets: ['crossbow'] },
    { id: 'piercing',              name: 'Przeszycie',               nameEn: 'Piercing',              nameEs: 'Perforación',               maxVanilla: 4, legacyId: null, essName: 'piercing',            targets: ['crossbow'] },
    { id: 'loyalty',               name: 'Lojalność',                nameEn: 'Loyalty',               nameEs: 'Lealtad',                   maxVanilla: 3, legacyId: null, essName: 'loyalty',             targets: ['trident'] },
    { id: 'impaling',              name: 'Przebicie',                nameEn: 'Impaling',              nameEs: 'Empalamiento',              maxVanilla: 5, legacyId: null, essName: 'impaling',            targets: ['trident'] },
    { id: 'riptide',               name: 'Torpeda',                  nameEn: 'Riptide',               nameEs: 'Propulsión acuática',       maxVanilla: 3, legacyId: null, essName: 'riptide',             targets: ['trident'] },
    { id: 'channeling',            name: 'Porażenie',                nameEn: 'Channeling',            nameEs: 'Conductividad',             maxVanilla: 1, legacyId: null, essName: 'channeling',          targets: ['trident'] },
    { id: 'luck_of_the_sea',       name: 'Morska fortuna',           nameEn: 'Luck of the Sea',       nameEs: 'Suerte marina',             maxVanilla: 3, legacyId: 61, essName: 'luckofthesea',          targets: ['rod'] },
    { id: 'lure',                  name: 'Przynęta',                 nameEn: 'Lure',                  nameEs: 'Atracción',                 maxVanilla: 3, legacyId: 62, essName: 'lure',                  targets: ['rod'] },
    { id: 'protection',            name: 'Ochrona',                  nameEn: 'Protection',            nameEs: 'Protección',                maxVanilla: 4, legacyId: 0,  essName: 'protection',            targets: ['armor', 'helmet', 'leggings', 'boots'] },
    { id: 'fire_protection',       name: 'Ochrona przed ogniem',     nameEn: 'Fire Protection',       nameEs: 'Prot. contra el fuego',     maxVanilla: 4, legacyId: 1,  essName: 'fireprotection',        targets: ['armor', 'helmet', 'leggings', 'boots'] },
    { id: 'feather_falling',       name: 'Powolne opadanie',         nameEn: 'Feather Falling',       nameEs: 'Caída de pluma',            maxVanilla: 4, legacyId: 2,  essName: 'featherfalling',        targets: ['boots'] },
    { id: 'blast_protection',      name: 'Ochrona przed wybuchem',   nameEn: 'Blast Protection',      nameEs: 'Prot. contra explosiones',  maxVanilla: 4, legacyId: 3,  essName: 'blastprotection',       targets: ['armor', 'helmet', 'leggings', 'boots'] },
    { id: 'projectile_protection', name: 'Ochrona przed pociskami',  nameEn: 'Projectile Protection', nameEs: 'Prot. contra proyectiles',  maxVanilla: 4, legacyId: 4,  essName: 'projectileprotection',  targets: ['armor', 'helmet', 'leggings', 'boots'] },
    { id: 'respiration',           name: 'Oddychanie',               nameEn: 'Respiration',           nameEs: 'Respiración',               maxVanilla: 3, legacyId: 5,  essName: 'respiration',           targets: ['helmet'] },
    { id: 'aqua_affinity',         name: 'Wydajność pod wodą',       nameEn: 'Aqua Affinity',         nameEs: 'Afinidad acuática',         maxVanilla: 1, legacyId: 6,  essName: 'aquaaffinity',          targets: ['helmet'] },
    { id: 'thorns',                name: 'Ciernie',                  nameEn: 'Thorns',                nameEs: 'Espinas',                   maxVanilla: 3, legacyId: 7,  essName: 'thorns',                targets: ['armor', 'helmet', 'leggings', 'boots'] },
    { id: 'depth_strider',         name: 'Głębinowy wędrowiec',      nameEn: 'Depth Strider',         nameEs: 'Agilidad acuática',         maxVanilla: 3, legacyId: 8,  essName: 'depthstrider',          targets: ['boots'] },
    { id: 'frost_walker',          name: 'Mroźny piechur',           nameEn: 'Frost Walker',          nameEs: 'Paso helado',               maxVanilla: 2, legacyId: 9,  essName: 'frostwalker',           targets: ['boots'] },
    { id: 'soul_speed',            name: 'Prędkość dusz',            nameEn: 'Soul Speed',            nameEs: 'Velocidad de almas',        maxVanilla: 3, legacyId: null, essName: 'soulspeed',           targets: ['boots'] },
    { id: 'swift_sneak',           name: 'Szybkie skradanie',        nameEn: 'Swift Sneak',           nameEs: 'Sigilo veloz',              maxVanilla: 3, legacyId: null, essName: 'swiftsneak',          targets: ['leggings'] },
    { id: 'unbreaking',            name: 'Niezniszczalność',         nameEn: 'Unbreaking',            nameEs: 'Irrompibilidad',            maxVanilla: 3, legacyId: 34, essName: 'unbreaking',            targets: ['all'] },
    { id: 'mending',               name: 'Naprawa',                  nameEn: 'Mending',               nameEs: 'Reparación',                maxVanilla: 1, legacyId: 70, essName: 'mending',               targets: ['all'] },
    { id: 'binding_curse',         name: 'Klątwa uwiązania',         nameEn: 'Curse of Binding',      nameEs: 'Maldición de ligamiento',   maxVanilla: 1, legacyId: 10, essName: 'bindingcurse',          targets: ['armor', 'helmet', 'leggings', 'boots', 'elytra'], curse: true },
    { id: 'vanishing_curse',       name: 'Klątwa znikania',          nameEn: 'Curse of Vanishing',    nameEs: 'Maldición de desaparición', maxVanilla: 1, legacyId: 71, essName: 'vanishingcurse',        targets: ['all'], curse: true }
  ];

  /* ------------------------------------------------------------------------
     6. ATRYBUTY PRZEDMIOTÓW (PL / EN / ES)
     ------------------------------------------------------------------------ */
  const ATTRIBUTES = [
    { id: 'attack_damage',            legacyId: 'generic.attack_damage',            name: 'Obrażenia ataku',           nameEn: 'Attack Damage',          nameEs: 'Daño de ataque',          defaultAmount: 10,    step: 1 },
    { id: 'attack_speed',             legacyId: 'generic.attack_speed',             name: 'Szybkość ataku',            nameEn: 'Attack Speed',           nameEs: 'Velocidad de ataque',     defaultAmount: 1.6,   step: 0.1 },
    { id: 'max_health',               legacyId: 'generic.max_health',               name: 'Maks. zdrowie (HP)',        nameEn: 'Max Health (HP)',        nameEs: 'Salud máx. (HP)',         defaultAmount: 10,    step: 2 },
    { id: 'armor',                    legacyId: 'generic.armor',                    name: 'Punkty pancerza',           nameEn: 'Armor Points',           nameEs: 'Puntos de armadura',      defaultAmount: 6,     step: 1 },
    { id: 'armor_toughness',          legacyId: 'generic.armor_toughness',          name: 'Wytrzymałość pancerza',     nameEn: 'Armor Toughness',        nameEs: 'Dureza de armadura',      defaultAmount: 3,     step: 1 },
    { id: 'knockback_resistance',     legacyId: 'generic.knockback_resistance',     name: 'Odporność na odrzut (0–1)', nameEn: 'Knockback Res. (0–1)',   nameEs: 'Res. al empuje (0–1)',    defaultAmount: 0.5,   step: 0.1 },
    { id: 'movement_speed',           legacyId: 'generic.movement_speed',           name: 'Prędkość ruchu',            nameEn: 'Movement Speed',         nameEs: 'Velocidad de movimiento', defaultAmount: 0.05,  step: 0.01 },
    { id: 'luck',                     legacyId: 'generic.luck',                     name: 'Szczęście (Loot)',          nameEn: 'Luck (Loot)',            nameEs: 'Suerte (Loot)',           defaultAmount: 2,     step: 1 },
    { id: 'scale',                    legacyId: 'generic.scale',                    name: 'Skala gracza (1.20.5+)',    nameEn: 'Entity Scale (1.20.5+)', nameEs: 'Escala (1.20.5+)',        defaultAmount: 0.5,   step: 0.1 },
    { id: 'step_height',              legacyId: 'generic.step_height',              name: 'Wysokość kroku (1.20.5+)',  nameEn: 'Step Height (1.20.5+)',  nameEs: 'Altura de paso (1.20.5+)', defaultAmount: 1,    step: 0.5 },
    { id: 'jump_strength',            legacyId: 'generic.jump_strength',            name: 'Siła skoku (1.20.5+)',      nameEn: 'Jump Strength (1.20.5+)', nameEs: 'Fuerza de salto (1.20.5+)', defaultAmount: 0.2, step: 0.05 },
    { id: 'gravity',                  legacyId: 'generic.gravity',                  name: 'Grawitacja (1.20.5+)',      nameEn: 'Gravity (1.20.5+)',      nameEs: 'Gravedad (1.20.5+)',      defaultAmount: -0.04, step: 0.01 },
    { id: 'block_interaction_range',  legacyId: 'player.block_interaction_range',   name: 'Zasięg bloków (1.20.5+)',   nameEn: 'Block Reach (1.20.5+)',  nameEs: 'Alcance bloques (1.20.5+)', defaultAmount: 3,   step: 1 },
    { id: 'entity_interaction_range', legacyId: 'player.entity_interaction_range',  name: 'Zasięg walki (1.20.5+)',    nameEn: 'Entity Reach (1.20.5+)', nameEs: 'Alcance combate (1.20.5+)', defaultAmount: 2,   step: 0.5 }
  ];

  const ATTRIBUTE_SLOTS = [
    { id: 'mainhand', label: 'Główna ręka',       labelEn: 'Main Hand',        labelEs: 'Mano principal' },
    { id: 'offhand',  label: 'Druga ręka',        labelEn: 'Off Hand',         labelEs: 'Mano secundaria' },
    { id: 'head',     label: 'Głowa',             labelEn: 'Head',             labelEs: 'Cabeza' },
    { id: 'chest',    label: 'Klatka',            labelEn: 'Chest',            labelEs: 'Pecho' },
    { id: 'legs',     label: 'Nogi',              labelEn: 'Legs',             labelEs: 'Piernas' },
    { id: 'feet',     label: 'Stopy',             labelEn: 'Feet',             labelEs: 'Pies' },
    { id: 'any',      label: 'Dowolny (1.20.5+)', labelEn: 'Any (1.20.5+)',    labelEs: 'Cualquiera (1.20.5+)' }
  ];

  const ATTRIBUTE_OPS = [
    { id: 'add_value',            legacyOp: 0, label: 'Dodaj wartość (+X)',       labelEn: 'Add value (+X)',           labelEs: 'Sumar valor (+X)' },
    { id: 'add_multiplied_base',  legacyOp: 1, label: 'Mnożnik bazowy (+X%)',     labelEn: 'Multiply base (+X%)',      labelEs: 'Multiplicar base (+X%)' },
    { id: 'add_multiplied_total', legacyOp: 2, label: 'Mnożnik całkowity (×X)',   labelEn: 'Multiply total (×X)',      labelEs: 'Multiplicar total (×X)' }
  ];

  /* ------------------------------------------------------------------------
     7. FLAGI UKRYWANIA TOOLTIPU, TABLICZKI, KOMPONENTY TEKSTU (PL / EN / ES)
     ------------------------------------------------------------------------ */
  const HIDE_FLAGS = [
    {
      id: 'enchantments',
      label: 'Ukryj zaklęcia', labelEn: 'Hide Enchants', labelEs: 'Ocultar encantamientos',
      bit: 1, component: 'minecraft:enchantments',
      tip: 'Nie pokazuje listy zaklęć w opisie przedmiotu (efekt nadal działa).',
      tipEn: 'Hides the enchantment list from the tooltip (effects still work).',
      tipEs: 'Oculta los encantamientos del tooltip (siguen activos).'
    },
    {
      id: 'attributes',
      label: 'Ukryj atrybuty', labelEn: 'Hide Attributes', labelEs: 'Ocultar atributos',
      bit: 2, component: 'minecraft:attribute_modifiers',
      tip: 'Ukrywa niebieskie napisy typu +7 Obrażeń w dymku.',
      tipEn: 'Hides blue attribute lines such as +7 Attack Damage.',
      tipEs: 'Oculta líneas azules como +7 Daño de ataque.'
    },
    {
      id: 'unbreakable',
      label: 'Ukryj „Niezniszczalny”', labelEn: 'Hide "Unbreakable"', labelEs: 'Ocultar "Irrompible"',
      bit: 4, component: 'minecraft:unbreakable',
      tip: 'Ukrywa napis Niezniszczalny (przedmiot nadal się nie niszczy).',
      tipEn: 'Hides the Unbreakable label (item still never breaks).',
      tipEs: 'Oculta la etiqueta Irrompible (el objeto sigue sin romperse).'
    },
    {
      id: 'can_destroy',
      label: 'Ukryj „Może zniszczyć”', labelEn: 'Hide "Can Break"', labelEs: 'Ocultar "Puede romper"',
      bit: 8, component: 'minecraft:can_break',
      tip: 'Ukrywa listę bloków możliwych do zniszczenia w trybie Adventure.',
      tipEn: 'Hides the Can Break block list in Adventure mode.',
      tipEs: 'Oculta la lista de bloques rompibles en modo Aventura.'
    },
    {
      id: 'can_place',
      label: 'Ukryj „Może położyć”', labelEn: 'Hide "Can Place On"', labelEs: 'Ocultar "Puede colocarse"',
      bit: 16, component: 'minecraft:can_place_on',
      tip: 'Ukrywa listę bloków, na których można położyć przedmiot.',
      tipEn: 'Hides the Can Place On block list.',
      tipEs: 'Oculta la lista de bloques donde se puede colocar.'
    },
    {
      id: 'additional',
      label: 'Ukryj dodatkowe opisy', labelEn: 'Hide Additional Info', labelEs: 'Ocultar info adicional',
      bit: 32, component: 'minecraft:potion_contents',
      tip: 'Ukrywa efekty mikstur, fajerwerków i wzory sztandarów.',
      tipEn: 'Hides potion effects, firework details, and banner patterns.',
      tipEs: 'Oculta efectos de pociones, detalles de cohetes y patrones.'
    },
    {
      id: 'dyed',
      label: 'Ukryj kolor barwnika', labelEn: 'Hide Dyed Color', labelEs: 'Ocultar color teñido',
      bit: 64, component: 'minecraft:dyed_color',
      tip: 'Ukrywa etykietę koloru na skórzanej zbroi.',
      tipEn: 'Hides the dye color label on leather armor.',
      tipEs: 'Oculta la etiqueta de tinte en la armadura de cuero.'
    }
  ];

  const SIGN_WOODS = [
    { id: 'oak',      name: 'Dąb',                 nameEn: 'Oak',                 nameEs: 'Roble',               board: '#b69057', border: '#7b5c31', text: '#16110b' },
    { id: 'spruce',   name: 'Świerk',              nameEn: 'Spruce',              nameEs: 'Abeto',               board: '#755331', border: '#4c341d', text: '#140d07' },
    { id: 'birch',    name: 'Brzoza',              nameEn: 'Birch',               nameEs: 'Abedul',              board: '#d3c28a', border: '#9c8c58', text: '#1e1a10' },
    { id: 'jungle',   name: 'Dżungla',             nameEn: 'Jungle',              nameEs: 'Jungla',              board: '#a87654', border: '#724c34', text: '#1c110b' },
    { id: 'acacia',   name: 'Akacja',              nameEn: 'Acacia',              nameEs: 'Acacia',              board: '#b46237', border: '#793d1f', text: '#1a0c06' },
    { id: 'dark_oak', name: 'Ciemny dąb',          nameEn: 'Dark Oak',            nameEs: 'Roble oscuro',        board: '#4b321b', border: '#2c1c0d', text: '#f3e8d2' },
    { id: 'mangrove', name: 'Namorzyn',            nameEn: 'Mangrove',            nameEs: 'Manglar',             board: '#7e3533', border: '#521f1e', text: '#f7e5e4' },
    { id: 'cherry',   name: 'Wiśnia',              nameEn: 'Cherry',              nameEs: 'Cerezo',              board: '#e3b8c0', border: '#a87a84', text: '#2b161b' },
    { id: 'bamboo',   name: 'Bambus',              nameEn: 'Bamboo',              nameEs: 'Bambú',               board: '#c7b052', border: '#8c7931', text: '#1d1808' },
    { id: 'crimson',  name: 'Karmazyn',            nameEn: 'Crimson',             nameEs: 'Carmesí',             board: '#6f324a', border: '#481d2f', text: '#f7dce7' },
    { id: 'warped',   name: 'Spaczone',            nameEn: 'Warped',              nameEs: 'Distorsionada',       board: '#2b6f6a', border: '#194744', text: '#dcf7f5' },
    { id: 'pale_oak', name: 'Blady dąb (1.21.4+)', nameEn: 'Pale Oak (1.21.4+)',  nameEs: 'Roble pálido (1.21.4+)', board: '#dedad2', border: '#9e9990', text: '#1c1b19' }
  ];

  const SIGN_MODES = [
    { id: 'give_sign',         label: 'Item — Tabliczka (/give)',          labelEn: 'Item — Sign (/give)',            labelEs: 'Objeto — Cartel (/give)',           cmd: 'give',     suffix: '_sign' },
    { id: 'give_hanging_sign', label: 'Item — Wisząca tabliczka (/give)',  labelEn: 'Item — Hanging Sign (/give)',    labelEs: 'Objeto — Cartel colgante (/give)',  cmd: 'give',     suffix: '_hanging_sign', requiresHanging: true },
    { id: 'setblock_standing', label: 'Postaw stojącą (/setblock ~ ~ ~)',  labelEn: 'Place Standing (/setblock)',     labelEs: 'Colocar de pie (/setblock)',        cmd: 'setblock', suffix: '_sign' },
    { id: 'setblock_wall',     label: 'Postaw ścienną (/setblock ~ ~ ~)',  labelEn: 'Place Wall Sign (/setblock)',    labelEs: 'Colocar en pared (/setblock)',      cmd: 'setblock', suffix: '_wall_sign' },
    { id: 'setblock_hanging',  label: 'Postaw wiszącą (/setblock ~ ~ ~)',  labelEn: 'Place Hanging Sign (/setblock)', labelEs: 'Colocar colgante (/setblock)',      cmd: 'setblock', suffix: '_hanging_sign', requiresHanging: true }
  ];

  const SEGMENT_TYPES = [
    { id: 'text',      label: 'Tekst',         labelEn: 'Text',          labelEs: 'Texto' },
    { id: 'selector',  label: 'Selektor (@p)', labelEn: 'Selector (@p)', labelEs: 'Selector (@p)' },
    { id: 'score',     label: 'Wynik (Score)', labelEn: 'Score',         labelEs: 'Puntuación (Score)' },
    { id: 'keybind',   label: 'Klawisz',       labelEn: 'Keybind',       labelEs: 'Tecla' },
    { id: 'translate', label: 'Klucz gry',     labelEn: 'Translate Key', labelEs: 'Clave de traducción' }
  ];

  const CLICK_ACTIONS = [
    { id: 'none',              label: 'Brak akcji po kliknięciu', labelEn: 'No click action',          labelEs: 'Sin acción al clic',       scopes: ['chat', 'book', 'sign'] },
    { id: 'run_command',       label: 'Uruchom komendę (/...)',   labelEn: 'Run command (/...)',       labelEs: 'Ejecutar comando (/...)',  scopes: ['chat', 'book', 'sign'], placeholder: '/tp @s 0 100 0' },
    { id: 'suggest_command',   label: 'Wpisz komendę na czat',    labelEn: 'Suggest command in chat',  labelEs: 'Sugerir comando en chat',  scopes: ['chat', 'book'],         placeholder: '/msg Mecepy ' },
    { id: 'open_url',          label: 'Otwórz link (https://)',   labelEn: 'Open URL (https://)',      labelEs: 'Abrir enlace (https://)',  scopes: ['chat', 'book'],         placeholder: 'https://mecepy.github.io/' },
    { id: 'copy_to_clipboard', label: 'Kopiuj do schowka',        labelEn: 'Copy to clipboard',        labelEs: 'Copiar al portapapeles',   scopes: ['chat', 'book'],         placeholder: 'tmsmp.maxcraft.pl' },
    { id: 'change_page',       label: 'Przejdź do strony nr...',  labelEn: 'Go to page #...',          labelEs: 'Ir a la página #...',      scopes: ['book'],                 placeholder: '2' }
  ];

  const HOVER_ACTIONS = [
    { id: 'none',        label: 'Brak dymku po najechaniu',        labelEn: 'No hover tooltip',       labelEs: 'Sin tooltip al pasar' },
    { id: 'show_text',   label: 'Pokaż tekst (tooltip)',           labelEn: 'Show text (tooltip)',    labelEs: 'Mostrar texto (tooltip)' },
    { id: 'show_item',   label: 'Pokaż przedmiot (podgląd itemu)', labelEn: 'Show item preview',      labelEs: 'Mostrar objeto' },
    { id: 'show_entity', label: 'Pokaż moba / gracza (entity)',    labelEn: 'Show mob / player',      labelEs: 'Mostrar mob / jugador' }
  ];

  const KEYBINDS = [
    { id: 'key.jump',        label: 'Skok (Spacja)',           labelEn: 'Jump (Space)',        labelEs: 'Saltar (Espacio)' },
    { id: 'key.inventory',   label: 'Ekwipunek (E)',           labelEn: 'Inventory (E)',       labelEs: 'Inventario (E)' },
    { id: 'key.sneak',       label: 'Skradanie (Shift)',       labelEn: 'Sneak (Shift)',       labelEs: 'Agacharse (Shift)' },
    { id: 'key.sprint',      label: 'Sprint (Ctrl)',           labelEn: 'Sprint (Ctrl)',       labelEs: 'Correr (Ctrl)' },
    { id: 'key.drop',        label: 'Wyrzuć przedmiot (Q)',    labelEn: 'Drop Item (Q)',       labelEs: 'Soltar objeto (Q)' },
    { id: 'key.swapOffhand', label: 'Zamiana ręki (F)',        labelEn: 'Swap Hands (F)',      labelEs: 'Cambiar mano (F)' },
    { id: 'key.attack',      label: 'Atak / Niszczenie (LPM)', labelEn: 'Attack / Break (LMB)', labelEs: 'Atacar / Romper (LMB)' },
    { id: 'key.use',         label: 'Użyj / Postaw (PPM)',     labelEn: 'Use / Place (RMB)',   labelEs: 'Usar / Colocar (RMB)' },
    { id: 'key.chat',        label: 'Czat (T)',                labelEn: 'Chat (T)',            labelEs: 'Chat (T)' },
    { id: 'key.playerlist',  label: 'Lista graczy (Tab)',      labelEn: 'Player List (Tab)',   labelEs: 'Lista jugadores (Tab)' }
  ];

  const ENTITIES = [
    { id: 'minecraft:player',       label: 'Gracz',               labelEn: 'Player',        labelEs: 'Jugador' },
    { id: 'minecraft:zombie',       label: 'Zombie',              labelEn: 'Zombie',        labelEs: 'Zombi' },
    { id: 'minecraft:skeleton',     label: 'Szkielet',            labelEn: 'Skeleton',      labelEs: 'Esqueleto' },
    { id: 'minecraft:creeper',      label: 'Creeper',             labelEn: 'Creeper',       labelEs: 'Creeper' },
    { id: 'minecraft:enderman',     label: 'Enderman',            labelEn: 'Enderman',      labelEs: 'Enderman' },
    { id: 'minecraft:villager',     label: 'Osadnik',             labelEn: 'Villager',      labelEs: 'Aldeano' },
    { id: 'minecraft:iron_golem',   label: 'Żelazny Golem',       labelEn: 'Iron Golem',    labelEs: 'Gólem de hierro' },
    { id: 'minecraft:warden',       label: 'Nadzorca (Warden)',   labelEn: 'Warden',        labelEs: 'Warden' },
    { id: 'minecraft:ender_dragon', label: 'Smok Endu',           labelEn: 'Ender Dragon',  labelEs: 'Dragón del End' },
    { id: 'minecraft:wither',       label: 'Wither',              labelEn: 'Wither',        labelEs: 'Wither' },
    { id: 'minecraft:armor_stand',  label: 'Stojak na zbroję',    labelEn: 'Armor Stand',   labelEs: 'Soporte de armadura' }
  ];

  const TARGET_SELECTORS = [
    { id: '@p', label: '@p (Najbliższy gracz)',   labelEn: '@p (Nearest player)',  labelEs: '@p (Jugador más cercano)' },
    { id: '@s', label: '@s (Wykonujący komendę)', labelEn: '@s (Command sender)',  labelEs: '@s (Ejecutor)' },
    { id: '@a', label: '@a (Wszyscy gracze)',     labelEn: '@a (All players)',     labelEs: '@a (Todos los jugadores)' },
    { id: '@r', label: '@r (Losowy gracz)',       labelEn: '@r (Random player)',   labelEs: '@r (Jugador aleatorio)' }
  ];

  const ROMAN_MAP = [
    [1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'],
    [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'],
    [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']
  ];

  function toRoman(num) {
    const n = Math.floor(Number(num) || 0);
    if (n <= 0 || n > 10) return String(n);
    let rem = n;
    let out = '';
    for (let i = 0; i < ROMAN_MAP.length; i++) {
      while (rem >= ROMAN_MAP[i][0]) {
        out += ROMAN_MAP[i][1];
        rem -= ROMAN_MAP[i][0];
      }
    }
    return out;
  }

  function formatIdToEnglish(id) {
    return String(id || '')
      .replace(/^minecraft:/, '')
      .split('_')
      .filter(Boolean)
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(' ');
  }

  function getItemDisplayName(item, lang) {
    if (!item) return '';
    if (lang === 'en' || lang === 'es') return formatIdToEnglish(item.id);
    return item.name;
  }

  function getCategoryLabel(cat, lang) {
    return loc(cat, 'label', lang);
  }

  function getVersion(id) {
    return VERSIONS.find((v) => v.id === id) || VERSIONS[0];
  }

  function getServerMode(id) {
    return SERVER_MODES.find((m) => m.id === id) || SERVER_MODES[0];
  }

  function getItem(id) {
    const clean = String(id || '').replace(/^minecraft:/, '').trim();
    return ITEMS.find((it) => it.id === clean) || null;
  }

  function getEnchant(id) {
    const clean = String(id || '').replace(/^minecraft:/, '').trim();
    return ENCHANTS.find((e) => e.id === clean) || null;
  }

  function getColor(id) {
    return MC_COLORS.find((c) => c.id === id) || null;
  }

  global.MecepyMCData = {
    VERSIONS,
    SERVER_MODES,
    MC_COLORS,
    ITEM_CATEGORIES,
    ITEMS,
    ENCHANTS,
    ATTRIBUTES,
    ATTRIBUTE_SLOTS,
    ATTRIBUTE_OPS,
    HIDE_FLAGS,
    SIGN_WOODS,
    SIGN_MODES,
    SEGMENT_TYPES,
    CLICK_ACTIONS,
    HOVER_ACTIONS,
    KEYBINDS,
    ENTITIES,
    TARGET_SELECTORS,
    loc,
    toRoman,
    formatIdToEnglish,
    getItemDisplayName,
    getCategoryLabel,
    getItemIconSvg,
    getVersion,
    getServerMode,
    getItem,
    getEnchant,
    getColor
  };
})(window);
