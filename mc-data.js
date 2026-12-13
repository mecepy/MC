/* ==========================================================================
   MECEPY — Studio Komend Minecraft (Baza danych: ~650+ bloków i przedmiotów)
   Plik: mc-data.js
   Eksport globalny: window.MecepyMCData
   ========================================================================== */
(function (global) {
  'use strict';

  /* ------------------------------------------------------------------------
     1. PROGI WERSJI MINECRAFT JAVA EDITION
     ------------------------------------------------------------------------ */
  const VERSIONS = [
    {
      id: '1.21.5+',
      label: '1.21.5 – 26.x (Najnowsza)',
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
      notes: 'Natywne SNBT w tekstach, click_event / hover_event (snake_case), płaskie enchantments, tooltip_display.'
    },
    {
      id: '1.20.5',
      label: '1.20.5 – 1.21.4',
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
      notes: 'Komponenty przedmiotów [...], teksty w JSON, enchantments={levels:{...}}, clickEvent / hoverEvent.'
    },
    {
      id: '1.20',
      label: '1.20 – 1.20.4',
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
      notes: 'Klasyczne NBT {...} dla przedmiotów + dwustronne tabliczki (front_text / back_text) i woskowanie.'
    },
    {
      id: '1.16',
      label: '1.16 – 1.19.4',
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
      notes: 'Klasyczne NBT {...}, pełne kolory HEX #RRGGBB, tabliczki jednostronne (Text1–Text4).'
    },
    {
      id: '1.13',
      label: '1.13 – 1.15.2',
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
      notes: 'Klasyczne NBT {...}, brak HEX (automatyczna zamiana na 16 kolorów MC), hoverEvent.value.'
    },
    {
      id: '1.12',
      label: '1.8 – 1.12.2 (Klasyczna)',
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
      notes: 'Numeryczne ID enchantów (ench:[{id,lvl}]), kody § w nazwach itemów, JSON w czacie, książkach i tabliczkach.'
    }
  ];

  /* ------------------------------------------------------------------------
     2. TRYBY SERWERA (VANILLA VS PLUGIN / ESSENTIALSX)
     ------------------------------------------------------------------------ */
  const SERVER_MODES = [
    {
      id: 'vanilla',
      label: 'Czysta Vanilla',
      shortLabel: 'Vanilla',
      prefix: '/',
      desc: 'Standardowe komendy gry (/give, /setblock, /tellraw, /title) dla singleplayera, Realms i czystych serwerów.'
    },
    {
      id: 'plugin_safe',
      label: 'Serwer z EssentialsX (/minecraft:)',
      shortLabel: 'EssentialsX Bypass',
      prefix: '/minecraft:',
      desc: 'Wymusza prefiks /minecraft: (np. /minecraft:give), dzięki czemu EssentialsX nie przejmuje komendy i nie psuje zaawansowanych tagów NBT/komponentów.'
    },
    {
      id: 'essentials',
      label: 'Natywna składnia EssentialsX',
      shortLabel: 'EssentialsX',
      prefix: '/essentials:',
      desc: 'Dla przedmiotów generuje krótką komendę /essentials:give (name:, lore:, enchant:poziom, kody & i &#HEX). Dla książek/tabliczek/czatu automatycznie używa /minecraft:.'
    }
  ];

  /* ------------------------------------------------------------------------
     3. 16 KLASYCZNYCH KOLORÓW MINECRAFTA
     ------------------------------------------------------------------------ */
  const MC_COLORS = [
    { id: 'black',        name: 'Czarny',            hex: '#000000', code: '0' },
    { id: 'dark_blue',    name: 'Ciemnoniebieski',   hex: '#0000AA', code: '1' },
    { id: 'dark_green',   name: 'Ciemnozielony',     hex: '#00AA00', code: '2' },
    { id: 'dark_aqua',    name: 'Ciemny morski',     hex: '#00AAAA', code: '3' },
    { id: 'dark_red',     name: 'Ciemnoczerwony',    hex: '#AA0000', code: '4' },
    { id: 'dark_purple',  name: 'Ciemnofioletowy',   hex: '#AA00AA', code: '5' },
    { id: 'gold',         name: 'Złoty',             hex: '#FFAA00', code: '6' },
    { id: 'gray',         name: 'Szary',             hex: '#AAAAAA', code: '7' },
    { id: 'dark_gray',    name: 'Ciemnoszary',       hex: '#555555', code: '8' },
    { id: 'blue',         name: 'Niebieski',         hex: '#5555FF', code: '9' },
    { id: 'green',        name: 'Zielony',           hex: '#55FF55', code: 'a' },
    { id: 'aqua',         name: 'Jasnoniebieski',    hex: '#55FFFF', code: 'b' },
    { id: 'red',          name: 'Czerwony',          hex: '#FF5555', code: 'c' },
    { id: 'light_purple', name: 'Jasnofioletowy',    hex: '#FF55FF', code: 'd' },
    { id: 'yellow',       name: 'Żółty',             hex: '#FFFF55', code: 'e' },
    { id: 'white',        name: 'Biały',             hex: '#FFFFFF', code: 'f' }
  ];

  /* ------------------------------------------------------------------------
     4. KATEGORIE I PEŁNY KATALOG PRZEDMIOTÓW I BLOKÓW (~650+ pozycji, bez emotek)
     ------------------------------------------------------------------------ */
  const ITEM_CATEGORIES = [
    { id: 'all',      label: 'Wszystkie',          labelEn: 'All',                labelEs: 'Todos' },
    { id: 'weapons',  label: 'Broń',               labelEn: 'Weapons',            labelEs: 'Armas' },
    { id: 'tools',    label: 'Narzędzia',          labelEn: 'Tools',              labelEs: 'Herramientas' },
    { id: 'armor',    label: 'Zbroja',             labelEn: 'Armor',              labelEs: 'Armadura' },
    { id: 'blocks',   label: 'Bloki i teren',      labelEn: 'Blocks & Terrain',   labelEs: 'Bloques y terreno' },
    { id: 'wood',     label: 'Drewno i rośliny',   labelEn: 'Wood & Nature',      labelEs: 'Madera y naturaleza' },
    { id: 'colored',  label: 'Bloki kolorowe',     labelEn: 'Colored Blocks',     labelEs: 'Bloques de color' },
    { id: 'redstone', label: 'Redstone i stacje',  labelEn: 'Redstone & Work',    labelEs: 'Redstone y mesas' },
    { id: 'utility',  label: 'Surowce i użytkowe', labelEn: 'Materials & Items',  labelEs: 'Recursos y útiles' },
    { id: 'food',     label: 'Jedzenie i mikstury', labelEn: 'Food & Potions',    labelEs: 'Comida y pociones' },
    { id: 'admin',    label: 'Admin i jaja mobów', labelEn: 'Admin & Spawn Eggs', labelEs: 'Admin y huevos' }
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

  // --- A. BROŃ I NARZĘDZIA (wszystkie 6 materiałów) ---
  const TOOL_TIERS = [
    ['netherite', 'Netherytowy', 'Netherytowa', '#574d56'],
    ['diamond',   'Diamentowy',  'Diamentowa',  '#38bdf8'],
    ['iron',      'Żelazny',     'Żelazna',     '#d4d4d8'],
    ['golden',    'Złoty',       'Złota',       '#facc15'],
    ['stone',     'Kamienny',    'Kamienna',    '#9ca3af'],
    ['wooden',    'Drewniany',   'Drewniana',   '#a16207']
  ];
  TOOL_TIERS.forEach(([id, m, f, tint]) => {
    addItem(`${id}_sword`, `${m} miecz`, 'weapons', 'sword', tint);
    addItem(`${id}_axe`, `${f} siekiera`, 'weapons', 'axe', tint);
    addItem(`${id}_pickaxe`, `${m} kilof`, 'tools', 'pickaxe', tint);
    addItem(`${id}_shovel`, `${f} łopata`, 'tools', 'tool', tint);
    addItem(`${id}_hoe`, `${f} motyka`, 'tools', 'tool', tint);
  });

  [
    ['bow', 'Łuk', 'weapons', 'bow', '#b45309'],
    ['crossbow', 'Kusza', 'weapons', 'crossbow', '#92400e'],
    ['trident', 'Trójząb', 'weapons', 'trident', '#2dd4bf'],
    ['mace', 'Buzdygan (1.21+)', 'weapons', 'mace', '#94a3b8'],
    ['shield', 'Tarcza', 'weapons', 'shield', '#a8a29e'],
    ['fishing_rod', 'Wędka', 'tools', 'rod', '#ca8a04'],
    ['carrot_on_a_stick', 'Marchewka na patyku', 'tools', 'all', '#f97316'],
    ['warped_fungus_on_a_stick', 'Spaczony grzyb na patyku', 'tools', 'all', '#2dd4bf'],
    ['shears', 'Nożyce', 'tools', 'tool', '#cbd5e1'],
    ['flint_and_steel', 'Krzesiwo', 'tools', 'tool', '#fb923c'],
    ['brush', 'Pędzel', 'tools', 'tool', '#d97706'],
    ['spyglass', 'Luneta', 'tools', 'all', '#a855f7'],
    ['compass', 'Kompas', 'tools', 'all', '#ef4444'],
    ['recovery_compass', 'Kompas powrotny', 'tools', 'all', '#0d9488'],
    ['clock', 'Zegar', 'tools', 'all', '#eab308'],
    ['bucket', 'Wiadro', 'tools', 'all', '#cbd5e1'],
    ['water_bucket', 'Wiadro wody', 'tools', 'all', '#38bdf8'],
    ['lava_bucket', 'Wiadro lawy', 'tools', 'all', '#f97316'],
    ['powder_snow_bucket', 'Wiadro sypkiego śniegu', 'tools', 'all', '#f8fafc'],
    ['milk_bucket', 'Wiadro mleka', 'tools', 'all', '#e2e8f0'],
    ['lead', 'Smycz', 'tools', 'all', '#b45309'],
    ['name_tag', 'Znacznik (Name Tag)', 'tools', 'all', '#d6d3d1'],
    ['saddle', 'Siodło', 'tools', 'all', '#92400e']
  ].forEach((x) => addItem(x[0], x[1], x[2], x[3], x[4]));

  // --- B. ZBROJE (wszystkie zestawy) ---
  const ARMOR_TIERS = [
    ['netherite', 'Netherytowy', 'Netherytowe', '#574d56'],
    ['diamond',   'Diamentowy',  'Diamentowe',  '#38bdf8'],
    ['iron',      'Żelazny',     'Żelazne',     '#d4d4d8'],
    ['golden',    'Złoty',       'Złote',       '#facc15'],
    ['chainmail', 'Kolczy',      'Kolcze',      '#94a3b8'],
    ['leather',   'Skórzany',    'Skórzane',    '#92400e']
  ];
  ARMOR_TIERS.forEach(([id, s, p, tint]) => {
    addItem(`${id}_helmet`, `${s} hełm`, 'armor', 'helmet', tint);
    addItem(`${id}_chestplate`, `${s} napierśnik`, 'armor', 'armor', tint);
    addItem(`${id}_leggings`, `${p} nogawice`, 'armor', 'leggings', tint);
    addItem(`${id}_boots`, `${p} buty`, 'armor', 'boots', tint);
  });
  addItem('turtle_helmet', 'Żółwia skorupa', 'armor', 'helmet', '#22c55e');
  addItem('elytra', 'Elytra', 'armor', 'elytra', '#94a3b8');
  addItem('wolf_armor', 'Zbroja dla wilka (1.20.5+)', 'armor', 'all', '#b45309');
  addItem('diamond_horse_armor', 'Diamentowa zbroja końska', 'armor', 'all', '#38bdf8');
  addItem('iron_horse_armor', 'Żelazna zbroja końska', 'armor', 'all', '#d4d4d8');
  addItem('golden_horse_armor', 'Złota zbroja końska', 'armor', 'all', '#facc15');
  addItem('leather_horse_armor', 'Skórzana zbroja końska', 'armor', 'all', '#92400e');

  // --- C. BLOKI PODSTAWOWE, TEREN, KAMIENIE, RUDY, NETHER, END ---
  [
    ['dirt', 'Ziemia (Dirt)', '#8b5a2b'],
    ['grass_block', 'Blok trawy', '#22c55e'],
    ['coarse_dirt', 'Twarda ziemia', '#714824'],
    ['rooted_dirt', 'Zakorzeniona ziemia', '#7c502b'],
    ['podzol', 'Bielica (Podzol)', '#6b4423'],
    ['mycelium', 'Grzybnia', '#8b7e8e'],
    ['dirt_path', 'Ścieżka', '#a68246'],
    ['farmland', 'Ziemia uprawna', '#6b4322'],
    ['mud', 'Błoto', '#3f3b44'],
    ['packed_mud', 'Ubity muł', '#876b54'],
    ['mud_bricks', 'Cegły z błota', '#876b54'],
    ['clay', 'Glina', '#94a3b8'],
    ['sand', 'Piasek', '#e7d59b'],
    ['red_sand', 'Czerwony piasek', '#c96f32'],
    ['sandstone', 'Piaskowiec', '#dcc78a'],
    ['smooth_sandstone', 'Gładki piaskowiec', '#e0cc91'],
    ['chiseled_sandstone', 'Rzeźbiony piaskowiec', '#d9c384'],
    ['red_sandstone', 'Czerwony piaskowiec', '#b85d28'],
    ['gravel', 'Żwir', '#9ca3af'],
    ['stone', 'Kamień', '#9ca3af'],
    ['smooth_stone', 'Gładki kamień', '#a8aeb8'],
    ['cobblestone', 'Bruk (Cobblestone)', '#7f8691'],
    ['mossy_cobblestone', 'Zamszony bruk', '#65a30d'],
    ['stone_bricks', 'Kamienne cegły', '#94a3b8'],
    ['mossy_stone_bricks', 'Zamszone kamienne cegły', '#65a30d'],
    ['cracked_stone_bricks', 'Popękane kamienne cegły', '#848d9b'],
    ['chiseled_stone_bricks', 'Rzeźbione kamienne cegły', '#94a3b8'],
    ['stone_stairs', 'Kamienne schody', '#9ca3af'],
    ['stone_slab', 'Kamienna płyta', '#9ca3af'],
    ['cobblestone_stairs', 'Brukowe schody', '#7f8691'],
    ['cobblestone_slab', 'Brukowa płyta', '#7f8691'],
    ['cobblestone_wall', 'Brukowy murek', '#7f8691'],
    ['stone_brick_stairs', 'Schody z kamiennych cegieł', '#94a3b8'],
    ['stone_brick_slab', 'Płyta z kamiennych cegieł', '#94a3b8'],
    ['stone_brick_wall', 'Murek z kamiennych cegieł', '#94a3b8'],
    ['granite', 'Granit', '#b47864'],
    ['polished_granite', 'Wypolerowany granit', '#bc816d'],
    ['diorite', 'Dioryt', '#cbd5e1'],
    ['polished_diorite', 'Wypolerowany dioryt', '#d6dfe9'],
    ['andesite', 'Andezyt', '#8c929c'],
    ['polished_andesite', 'Wypolerowany andezyt', '#999fa8'],
    ['deepslate', 'Łupek (Deepslate)', '#475569'],
    ['cobbled_deepslate', 'Brukowany łupek', '#334155'],
    ['polished_deepslate', 'Wypolerowany łupek', '#475569'],
    ['deepslate_bricks', 'Łupkowe cegły', '#3f4959'],
    ['deepslate_tiles', 'Łupkowe kafelki', '#333c4a'],
    ['tuff', 'Tuf', '#6b7280'],
    ['polished_tuff', 'Wypolerowany tuf', '#757d8c'],
    ['tuff_bricks', 'Tufowe cegły', '#6e7685'],
    ['calcite', 'Kalcyt', '#e2e8f0'],
    ['dripstone_block', 'Blok nacieku', '#8a7462'],
    ['pointed_dripstone', 'Spiczasty naciek', '#8a7462'],
    ['bricks', 'Cegły', '#b4533c'],
    ['brick_stairs', 'Ceglane schody', '#b4533c'],
    ['brick_slab', 'Ceglana płyta', '#b4533c'],
    ['glass', 'Szkło', '#bae6fd'],
    ['glass_pane', 'Szyba', '#bae6fd'],
    ['tinted_glass', 'Przyciemnione szkło', '#4c1d95'],
    ['ice', 'Lód', '#7dd3fc'],
    ['packed_ice', 'Zbity lód', '#60a5fa'],
    ['blue_ice', 'Niebieski lód', '#3b82f6'],
    ['snow_block', 'Blok śniegu', '#f8fafc'],
    ['snow', 'Śnieg (warstwa)', '#f8fafc'],
    ['obsidian', 'Obsydian', '#312e81'],
    ['crying_obsidian', 'Płaczący obsydian', '#7e22ce'],
    ['bedrock', 'Skała macierzysta (Bedrock)', '#475569'],
    ['netherrack', 'Netherrack', '#7f1d1d'],
    ['soul_sand', 'Piasek dusz', '#574133'],
    ['soul_soil', 'Gleba dusz', '#4c382c'],
    ['basalt', 'Bazalt', '#52525b'],
    ['polished_basalt', 'Wypolerowany bazalt', '#63636e'],
    ['smooth_basalt', 'Gładki bazalt', '#484852'],
    ['blackstone', 'Czernit (Blackstone)', '#27272a'],
    ['polished_blackstone', 'Wypolerowany czernit', '#323238'],
    ['polished_blackstone_bricks', 'Cegły z czernitu', '#2d2d33'],
    ['nether_bricks', 'Netherowe cegły', '#451a24'],
    ['red_nether_bricks', 'Czerwone netherowe cegły', '#691922'],
    ['quartz_block', 'Blok kwarcu', '#f1ede6'],
    ['smooth_quartz', 'Gładki kwarc', '#f5f2ec'],
    ['quartz_pillar', 'Kwarcowy filar', '#ece8df'],
    ['quartz_bricks', 'Kwarcowe cegły', '#ebe6dd'],
    ['glowstone', 'Jasnogłaz (Glowstone)', '#f59e0b'],
    ['magma_block', 'Blok magmy', '#ea580c'],
    ['shroomlight', 'Grzybolampa', '#f59e0b'],
    ['end_stone', 'Kamień Endu', '#e2de9b'],
    ['end_stone_bricks', 'Cegły z kamienia Endu', '#ddd88e'],
    ['purpur_block', 'Blok purpuru', '#a855f7'],
    ['purpur_pillar', 'Filar purpuru', '#9d4edd'],
    ['prismarine', 'Pryzmaryn', '#2dd4bf'],
    ['prismarine_bricks', 'Pryzmarynowe cegły', '#14b8a6'],
    ['dark_prismarine', 'Ciemny pryzmaryn', '#115e59'],
    ['sea_lantern', 'Latarnia morska', '#7dd3fc'],
    ['amethyst_block', 'Blok ametystu', '#9333ea'],
    ['sponge', 'Gąbka', '#eab308'],
    ['wet_sponge', 'Mokra gąbka', '#ca8a04'],
    ['hay_block', 'Snop siana', '#ca8a04'],
    ['bone_block', 'Blok kości', '#e7e5d6'],
    ['bookshelf', 'Biblioteczka', '#92400e'],
    ['chiseled_bookshelf', 'Rzeźbiona biblioteczka', '#92400e'],
    ['cobweb', 'Pajęczyna', '#e2e8f0'],
    ['iron_bars', 'Żelazne kraty', '#94a3b8'],
    ['chain', 'Łańcuch', '#64748b'],
    ['ladder', 'Drabina', '#a16207'],
    ['scaffolding', 'Rusztowanie', '#d4a359'],
    ['terracotta', 'Terakota (zwykła)', '#9a5b42'],
    ['coal_ore', 'Ruda węgla', '#3f3f46'],
    ['deepslate_coal_ore', 'Łupkowa ruda węgla', '#27272a'],
    ['iron_ore', 'Ruda żelaza', '#d6b49c'],
    ['deepslate_iron_ore', 'Łupkowa ruda żelaza', '#a88c79'],
    ['copper_ore', 'Ruda miedzi', '#d97757'],
    ['deepslate_copper_ore', 'Łupkowa ruda miedzi', '#b86246'],
    ['gold_ore', 'Ruda złota', '#facc15'],
    ['deepslate_gold_ore', 'Łupkowa ruda złota', '#ca8a04'],
    ['redstone_ore', 'Ruda redstone', '#ef4444'],
    ['deepslate_redstone_ore', 'Łupkowa ruda redstone', '#dc2626'],
    ['emerald_ore', 'Ruda szmaragdu', '#10b981'],
    ['deepslate_emerald_ore', 'Łupkowa ruda szmaragdu', '#059669'],
    ['lapis_ore', 'Ruda lazurytu', '#2563eb'],
    ['deepslate_lapis_ore', 'Łupkowa ruda lazurytu', '#1d4ed8'],
    ['diamond_ore', 'Ruda diamentu', '#38bdf8'],
    ['deepslate_diamond_ore', 'Łupkowa ruda diamentu', '#0284c7'],
    ['nether_gold_ore', 'Netherowa ruda złota', '#eab308'],
    ['nether_quartz_ore', 'Ruda kwarcu Netheru', '#e2e8f0'],
    ['ancient_debris', 'Starożytne zgliszcza', '#6b4c43'],
    ['coal_block', 'Blok węgla', '#18181b'],
    ['iron_block', 'Blok żelaza', '#e4e4e7'],
    ['raw_iron_block', 'Blok surowego żelaza', '#c4a484'],
    ['copper_block', 'Blok miedzi', '#d97757'],
    ['cut_copper', 'Rzeźbiona miedź', '#d97757'],
    ['oxidized_copper', 'Utleniona miedź', '#2dd4bf'],
    ['gold_block', 'Blok złota', '#facc15'],
    ['raw_gold_block', 'Blok surowego złota', '#eab308'],
    ['emerald_block', 'Blok szmaragdu', '#10b981'],
    ['lapis_block', 'Blok lazurytu', '#1d4ed8'],
    ['diamond_block', 'Blok diamentu', '#38bdf8'],
    ['netherite_block', 'Blok netherytu', '#4c444c'],
    ['sculk', 'Sculk', '#0f3d44'],
    ['resin_bricks', 'Żywiczne cegły (1.21.4+)', '#d96b27']
  ].forEach((x) => addItem(x[0], x[1], 'blocks', 'all', x[2]));

  // --- D. DREWNO I ROŚLINY (wszystkie 12 gatunków + elementy budowlane) ---
  const WOOD_FAMILIES = [
    { id: 'oak',      pl: 'Dębowy',     plF: 'Dębowa',      plP: 'Dębowe',      tint: '#b58d52', log: 'log',  wood: 'wood',   sapling: 'oak_sapling',     leaves: 'oak_leaves' },
    { id: 'spruce',   pl: 'Świerkowy',  plF: 'Świerkowa',   plP: 'Świerkowe',   tint: '#785532', log: 'log',  wood: 'wood',   sapling: 'spruce_sapling',  leaves: 'spruce_leaves' },
    { id: 'birch',    pl: 'Brzozowy',   plF: 'Brzozowa',    plP: 'Brzozowe',    tint: '#d5c48c', log: 'log',  wood: 'wood',   sapling: 'birch_sapling',   leaves: 'birch_leaves' },
    { id: 'jungle',   pl: 'Dżunglowy',  plF: 'Dżunglowa',   plP: 'Dżunglowe',   tint: '#a87654', log: 'log',  wood: 'wood',   sapling: 'jungle_sapling',  leaves: 'jungle_leaves' },
    { id: 'acacia',   pl: 'Akacjowy',   plF: 'Akacjowa',    plP: 'Akacjowe',    tint: '#b46237', log: 'log',  wood: 'wood',   sapling: 'acacia_sapling',  leaves: 'acacia_leaves' },
    { id: 'dark_oak', pl: 'Ciemnodębowy', plF: 'Ciemnodębowa', plP: 'Ciemnodębowe', tint: '#4a311a', log: 'log', wood: 'wood', sapling: 'dark_oak_sapling', leaves: 'dark_oak_leaves' },
    { id: 'mangrove', pl: 'Namorzynowy', plF: 'Namorzynowa', plP: 'Namorzynowe', tint: '#7e3533', log: 'log', wood: 'wood',   sapling: 'mangrove_propagule', leaves: 'mangrove_leaves' },
    { id: 'cherry',   pl: 'Wiśniowy',   plF: 'Wiśniowa',    plP: 'Wiśniowe',    tint: '#e5b5be', log: 'log',  wood: 'wood',   sapling: 'cherry_sapling',  leaves: 'cherry_leaves' },
    { id: 'pale_oak', pl: 'Bladodębowy', plF: 'Bladodębowa', plP: 'Bladodębowe', tint: '#d6d3cd', log: 'log', wood: 'wood',   sapling: 'pale_oak_sapling', leaves: 'pale_oak_leaves' },
    { id: 'bamboo',   pl: 'Bambusowy',  plF: 'Bambusowa',   plP: 'Bambusowe',   tint: '#c9b150', log: 'block', wood: null,    sapling: 'bamboo',          leaves: null },
    { id: 'crimson',  pl: 'Karmazynowy', plF: 'Karmazynowa', plP: 'Karmazynowe', tint: '#6f324a', log: 'stem', wood: 'hyphae', sapling: 'crimson_fungus',  leaves: 'nether_wart_block' },
    { id: 'warped',   pl: 'Spaczony',   plF: 'Spaczona',    plP: 'Spaczone',    tint: '#2b6f6a', log: 'stem', wood: 'hyphae', sapling: 'warped_fungus',   leaves: 'warped_wart_block' }
  ];

  WOOD_FAMILIES.forEach((w) => {
    const logLabel = w.log === 'stem' ? 'trzon' : (w.log === 'block' ? 'blok bambusa' : 'pień');
    addItem(`${w.id}_${w.log}`, `${w.pl} ${logLabel}`, 'wood', 'all', w.tint);
    if (w.wood) addItem(`${w.id}_${w.wood}`, `${w.plP} drewno`, 'wood', 'all', w.tint);
    addItem(`${w.id}_planks`, `${w.plP} deski`, 'wood', 'all', w.tint);
    addItem(`${w.id}_stairs`, `${w.plP} schody`, 'wood', 'all', w.tint);
    addItem(`${w.id}_slab`, `${w.plF} płyta`, 'wood', 'all', w.tint);
    addItem(`${w.id}_fence`, `${w.pl} płot`, 'wood', 'all', w.tint);
    addItem(`${w.id}_fence_gate`, `${w.plF} furtka`, 'wood', 'all', w.tint);
    addItem(`${w.id}_door`, `${w.plP} drzwi`, 'wood', 'all', w.tint);
    addItem(`${w.id}_trapdoor`, `${w.plF} klapa`, 'wood', 'all', w.tint);
    addItem(`${w.id}_sign`, `${w.plF} tabliczka`, 'wood', 'all', w.tint);
    addItem(`${w.id}_hanging_sign`, `${w.plF} wisząca tabliczka`, 'wood', 'all', w.tint);
    if (w.leaves) addItem(w.leaves, `${w.plP} liście / blok`, 'wood', 'all', '#22c55e');
    if (w.sapling) addItem(w.sapling, `${w.plF} sadzonka / grzyb`, 'wood', 'all', '#4ade80');
  });

  [
    ['moss_block', 'Blok mchu', '#4d7c0f'],
    ['moss_carpet', 'Dywan z mchu', '#65a30d'],
    ['cactus', 'Kaktus', '#15803d'],
    ['sugar_cane', 'Trzcina cukrowa', '#84cc16'],
    ['vine', 'Pnącza', '#16a34a'],
    ['lily_pad', 'Lilia wodna', '#15803d'],
    ['pumpkin', 'Dynia', '#ea580c'],
    ['carved_pumpkin', 'Wykrojona dynia', '#ea580c'],
    ['jack_o_lantern', 'Jack o\'Lantern', '#f97316'],
    ['melon', 'Arbuz (blok)', '#65a30d'],
    ['poppy', 'Mak', '#ef4444'],
    ['dandelion', 'Mlecz', '#facc15'],
    ['blue_orchid', 'Niebieska orchidea', '#38bdf8'],
    ['sunflower', 'Słonecznik', '#facc15'],
    ['wither_rose', 'Róża Withera', '#27272a']
  ].forEach((x) => addItem(x[0], x[1], 'wood', 'all', x[2]));

  // --- E. BLOKI KOLOROWE (16 kolorów × 13 typów = 208 pozycji) ---
  const DYE_COLORS = [
    ['white',      'Biały',           'Biała',           'Białe',           '#f8fafc'],
    ['light_gray', 'Jasnoszary',      'Jasnoszara',      'Jasnoszare',      '#cbd5e1'],
    ['gray',       'Szary',           'Szara',           'Szare',           '#64748b'],
    ['black',      'Czarny',          'Czarna',          'Czarne',          '#1e293b'],
    ['brown',      'Brązowy',         'Brązowa',         'Brązowe',         '#854d0e'],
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
    addItem(`${c}_wool`, `${f} wełna`, 'colored', 'all', hex);
    addItem(`${c}_concrete`, `${m} beton`, 'colored', 'all', hex);
    addItem(`${c}_concrete_powder`, `${m} cement`, 'colored', 'all', hex);
    addItem(`${c}_terracotta`, `${f} terakota`, 'colored', 'all', hex);
    addItem(`${c}_glazed_terracotta`, `${f} glazurowana terakota`, 'colored', 'all', hex);
    addItem(`${c}_stained_glass`, `${n} barwione szkło`, 'colored', 'all', hex);
    addItem(`${c}_stained_glass_pane`, `${f} barwiona szyba`, 'colored', 'all', hex);
    addItem(`${c}_carpet`, `${m} dywan`, 'colored', 'all', hex);
    addItem(`${c}_bed`, `${n} łóżko`, 'colored', 'all', hex);
    addItem(`${c}_banner`, `${m} sztandar`, 'colored', 'all', hex);
    addItem(`${c}_shulker_box`, `${f} shulkerowa skrzynia`, 'colored', 'all', hex);
    addItem(`${c}_candle`, `${f} świeca`, 'colored', 'all', hex);
    addItem(`${c}_dye`, `${m} barwnik`, 'colored', 'all', hex);
  });

  // --- F. REDSTONE I STACJE ROBOCZE ---
  [
    ['tnt', 'TNT', '#dc2626'],
    ['redstone', 'Proszek redstone', '#ef4444'],
    ['redstone_block', 'Blok redstone', '#dc2626'],
    ['redstone_torch', 'Pochodnia redstone', '#ef4444'],
    ['redstone_lamp', 'Lampa redstone', '#d97706'],
    ['repeater', 'Przekaźnik (Repeater)', '#ef4444'],
    ['comparator', 'Komparator', '#ef4444'],
    ['piston', 'Tłok (Piston)', '#94a3b8'],
    ['sticky_piston', 'Lepki tłok', '#22c55e'],
    ['observer', 'Detektor (Observer)', '#64748b'],
    ['hopper', 'Lej (Hopper)', '#52525b'],
    ['dispenser', 'Dozownik (Dispenser)', '#71717a'],
    ['dropper', 'Podajnik (Dropper)', '#71717a'],
    ['crafter', 'Wytwarzacz (Crafter 1.21+)', '#94a3b8'],
    ['copper_bulb', 'Miedziana żarówka (1.21+)', '#d97757'],
    ['lever', 'Dźwignia', '#a16207'],
    ['stone_button', 'Kamienny przycisk', '#94a3b8'],
    ['oak_button', 'Dębowy przycisk', '#b58d52'],
    ['stone_pressure_plate', 'Kamienna płyta naciskowa', '#94a3b8'],
    ['oak_pressure_plate', 'Dębowa płyta naciskowa', '#b58d52'],
    ['heavy_weighted_pressure_plate', 'Żelazna płyta naciskowa', '#d4d4d8'],
    ['light_weighted_pressure_plate', 'Złota płyta naciskowa', '#facc15'],
    ['daylight_detector', 'Detektor światła dziennego', '#ca8a04'],
    ['tripwire_hook', 'Zaczep na linkę (Klucz)', '#94a3b8'],
    ['target', 'Tarcza strzelnicza', '#ef4444'],
    ['sculk_sensor', 'Czujnik sculku', '#0d9488'],
    ['calibrated_sculk_sensor', 'Skalibrowany czujnik sculku', '#9333ea'],
    ['slime_block', 'Blok szlamu', '#4ade80'],
    ['honey_block', 'Blok miodu', '#f59e0b'],
    ['rail', 'Tory', '#94a3b8'],
    ['powered_rail', 'Zasilane tory', '#facc15'],
    ['detector_rail', 'Tory z czujnikiem', '#ef4444'],
    ['activator_rail', 'Tory aktywacyjne', '#dc2626'],
    ['iron_door', 'Żelazne drzwi', '#d4d4d8'],
    ['iron_trapdoor', 'Żelazna klapa', '#d4d4d8'],
    ['crafting_table', 'Stół rzemieślniczy', '#b45309'],
    ['furnace', 'Piec', '#64748b'],
    ['blast_furnace', 'Piec hutniczy', '#475569'],
    ['smoker', 'Wędzarka', '#78716c'],
    ['chest', 'Skrzynia', '#b45309'],
    ['trapped_chest', 'Skrzynia-pułapka', '#b45309'],
    ['barrel', 'Beczka', '#854d0e'],
    ['ender_chest', 'Skrzynia Endu', '#0f766e'],
    ['shulker_box', 'Shulkerowa skrzynia', '#a855f7'],
    ['anvil', 'Kowadło', '#64748b'],
    ['enchanting_table', 'Stół do zaklinania', '#7c3aed'],
    ['brewing_stand', 'Statyw alchemiczny', '#f59e0b'],
    ['smithing_table', 'Stół kowalski', '#475569'],
    ['grindstone', 'Kamień szlifierski', '#94a3b8'],
    ['stonecutter', 'Przecinarka', '#94a3b8'],
    ['cartography_table', 'Stół kartograficzny', '#b45309'],
    ['fletching_table', 'Stół łuczarski', '#d5c48c'],
    ['loom', 'Krosno', '#b58d52'],
    ['composter', 'Kompostownik', '#854d0e'],
    ['cauldron', 'Kocioł', '#52525b'],
    ['lectern', 'Pulpit (Lectern)', '#b45309'],
    ['jukebox', 'Szafa grająca', '#92400e'],
    ['note_block', 'Blok dźwiękowy', '#a16207'],
    ['bell', 'Dzwon', '#facc15'],
    ['beacon', 'Magiczna latarnia (Beacon)', '#38bdf8'],
    ['conduit', 'Przewodnia (Conduit)', '#2dd4bf'],
    ['respawn_anchor', 'Kotwica odrodzenia', '#7c3aed'],
    ['lodestone', 'Magnetyt (Lodestone)', '#64748b'],
    ['torch', 'Pochodnia', '#f59e0b'],
    ['soul_torch', 'Pochodnia dusz', '#38bdf8'],
    ['lantern', 'Latarenka', '#f59e0b'],
    ['soul_lantern', 'Latarenka dusz', '#38bdf8'],
    ['campfire', 'Ognisko', '#f97316'],
    ['soul_campfire', 'Ognisko dusz', '#38bdf8'],
    ['end_rod', 'Słupek Endu', '#f8fafc'],
    ['lightning_rod', 'Piorunochron', '#d97757']
  ].forEach((x) => addItem(x[0], x[1], 'redstone', 'all', x[2]));

  // --- G. SUROWCE, PRZEDMIOTY UŻYTKOWE I RZADKIE ---
  [
    ['player_head', 'Głowa gracza (player_head)', '#f59e0b', { isHead: true }],
    ['totem_of_undying', 'Totem nieśmiertelności', '#fbbf24'],
    ['nether_star', 'Gwiazda Netheru', '#f8fafc'],
    ['dragon_egg', 'Jajo smoka', '#581c87'],
    ['dragon_head', 'Głowa smoka', '#3b0764'],
    ['wither_skeleton_skull', 'Czaszka witherowego szkieleta', '#27272a'],
    ['end_crystal', 'Kryształ Endu', '#d946ef'],
    ['ender_pearl', 'Perła Endu', '#0d9488'],
    ['ender_eye', 'Oko Endu', '#10b981'],
    ['firework_rocket', 'Fajerwerka', '#f43f5e'],
    ['fire_charge', 'Kula ognia', '#f97316'],
    ['wind_charge', 'Ładunek wiatru (1.21+)', '#bae6fd'],
    ['paper', 'Papier (kupon / bilet)', '#f1f5f9'],
    ['book', 'Książka', '#b45309'],
    ['writable_book', 'Książka z piórem', '#b45309'],
    ['written_book', 'Zapisana książka', '#7c3aed'],
    ['enchanted_book', 'Zaklęta książka', '#c084fc'],
    ['map', 'Pusta mapa', '#e7d59b'],
    ['stick', 'Patyk', '#a16207'],
    ['blaze_rod', 'Płomienna różdżka', '#f97316'],
    ['blaze_powder', 'Płomienny proszek', '#fb923c'],
    ['breeze_rod', 'Różdżka wichru (1.21+)', '#93c5fd'],
    ['heavy_core', 'Ciężki rdzeń (1.21+)', '#64748b'],
    ['trial_key', 'Klucz próby (1.21+)', '#d97706'],
    ['ominous_trial_key', 'Złowieszczy klucz (1.21+)', '#0d9488'],
    ['coal', 'Węgiel', '#27272a'],
    ['charcoal', 'Węgiel drzewny', '#3f3f46'],
    ['raw_iron', 'Surowe żelazo', '#c4a484'],
    ['iron_ingot', 'Sztabka żelaza', '#e4e4e7'],
    ['iron_nugget', 'Bryłka żelaza', '#d4d4d8'],
    ['raw_copper', 'Surowa miedź', '#d97757'],
    ['copper_ingot', 'Sztabka miedzi', '#d97757'],
    ['raw_gold', 'Surowe złoto', '#eab308'],
    ['gold_ingot', 'Sztabka złota', '#facc15'],
    ['gold_nugget', 'Bryłka złota', '#fde047'],
    ['diamond', 'Diament', '#38bdf8'],
    ['emerald', 'Szmaragd', '#10b981'],
    ['lapis_lazuli', 'Lazuryt', '#2563eb'],
    ['quartz', 'Kwarc Netheru', '#f1f5f9'],
    ['amethyst_shard', 'Odłamek ametystu', '#a855f7'],
    ['netherite_scrap', 'Odłamek netherytu', '#6b4c43'],
    ['netherite_ingot', 'Sztabka netherytu', '#574d56'],
    ['netherite_upgrade_smithing_template', 'Szablon ulepszenia netherytu', '#574d56'],
    ['flint', 'Krzemień', '#52525b'],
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
    ['heart_of_the_sea', 'Serce morza', '#38bdf8'],
    ['bone', 'Kość', '#e2e8f0'],
    ['bone_meal', 'Mączka kostna', '#f8fafc'],
    ['glowstone_dust', 'Pył jasnogłazu', '#facc15'],
    ['nether_wart', 'Netherowa brodawka', '#991b1b'],
    ['arrow', 'Strzała', '#cbd5e1'],
    ['spectral_arrow', 'Widmowa strzała', '#facc15'],
    ['tipped_arrow', 'Strzała z efektem', '#c084fc'],
    ['snowball', 'Śnieżka', '#f8fafc'],
    ['egg', 'Jajko', '#fef3c7'],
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
    ['bundle', 'Sakwa (Bundle)', '#b45309'],
    ['music_disc_pigstep', 'Płyta muzyczna Pigstep', '#f59e0b'],
    ['music_disc_otherside', 'Płyta muzyczna Otherside', '#2dd4bf'],
    ['music_disc_cat', 'Płyta muzyczna Cat', '#4ade80']
  ].forEach((x) => addItem(x[0], x[1], 'utility', 'all', x[2], x[3]));

  // --- H. JEDZENIE I MIKSTURY ---
  [
    ['enchanted_golden_apple', 'Zaklęte złote jabłko (Kox)', '#f59e0b'],
    ['golden_apple', 'Złote jabłko (Refil)', '#facc15'],
    ['golden_carrot', 'Złota marchewka', '#fbbf24'],
    ['cooked_beef', 'Befsztyk (Stek)', '#b45309'],
    ['cooked_porkchop', 'Pieczony schab', '#d97706'],
    ['cooked_chicken', 'Pieczony kurczak', '#ca8a04'],
    ['cooked_mutton', 'Pieczona baranina', '#b45309'],
    ['cooked_cod', 'Pieczony dorsz', '#d6d3d1'],
    ['cooked_salmon', 'Pieczony łosoś', '#fb7185'],
    ['bread', 'Chleb', '#ca8a04'],
    ['baked_potato', 'Pieczony ziemniak', '#d97706'],
    ['apple', 'Jabłko', '#ef4444'],
    ['melon_slice', 'Kawałek arbuza', '#f43f5e'],
    ['sweet_berries', 'Słodkie jagody', '#dc2626'],
    ['glow_berries', 'Świecące jagody', '#f59e0b'],
    ['carrot', 'Marchewka', '#f97316'],
    ['potato', 'Ziemniak', '#ca8a04'],
    ['cookie', 'Ciastko', '#a16207'],
    ['cake', 'Ciasto', '#f43f5e'],
    ['pumpkin_pie', 'Placek dyniowy', '#ea580c'],
    ['mushroom_stew', 'Zupa grzybowa', '#b45309'],
    ['suspicious_stew', 'Podejrzana potrawka', '#84cc16'],
    ['honey_bottle', 'Butelka miodu', '#f59e0b'],
    ['chorus_fruit', 'Owoc refrenusu', '#a855f7'],
    ['rotten_flesh', 'Zgniłe mięso', '#854d0e'],
    ['spider_eye', 'Oko pająka', '#991b1b'],
    ['pufferfish', 'Rozdymka', '#facc15'],
    ['glass_bottle', 'Szklana butelka', '#bae6fd'],
    ['potion', 'Mikstura', '#ec4899'],
    ['splash_potion', 'Mikstura miotana', '#f472b6'],
    ['lingering_potion', 'Mikstura trwała', '#c084fc'],
    ['ominous_bottle', 'Złowieszcza butelka (1.21+)', '#0d9488'],
    ['experience_bottle', 'Zaklęta butelka (EXP)', '#84cc16']
  ].forEach((x) => addItem(x[0], x[1], 'food', 'all', x[2]));

  // --- I. ADMIN, TECHNICZNE I JAJA PRZYZYWAJĄCE ---
  [
    ['command_block', 'Blok poleceń (Command Block)', '#d97706'],
    ['repeating_command_block', 'Powtarzający blok poleceń', '#7c3aed'],
    ['chain_command_block', 'Łańcuchowy blok poleceń', '#059669'],
    ['command_block_minecart', 'Wagonik z blokiem poleceń', '#d97706'],
    ['barrier', 'Bariera (niewidzialny blok)', '#ef4444'],
    ['light', 'Blok światła (1.17+)', '#fde047'],
    ['debug_stick', 'Patyk debugowania', '#c084fc'],
    ['structure_block', 'Blok struktur', '#6366f1'],
    ['structure_void', 'Pustka struktur', '#38bdf8'],
    ['jigsaw', 'Blok puzzli (Jigsaw)', '#8b5cf6'],
    ['spawner', 'Spawner mobów', '#334155'],
    ['trial_spawner', 'Spawner próby (1.21+)', '#0d9488'],
    ['vault', 'Skarbiec (Vault 1.21+)', '#0284c7'],
    ['end_portal_frame', 'Rama portalu Endu', '#0f766e'],
    ['reinforced_deepslate', 'Wzmocniony łupek', '#334155'],
    ['zombie_spawn_egg', 'Jajo przyzywające: Zombie', '#22c55e'],
    ['skeleton_spawn_egg', 'Jajo przyzywające: Szkielet', '#cbd5e1'],
    ['creeper_spawn_egg', 'Jajo przyzywające: Creeper', '#4ade80'],
    ['spider_spawn_egg', 'Jajo przyzywające: Pająk', '#52525b'],
    ['enderman_spawn_egg', 'Jajo przyzywające: Enderman', '#7c3aed'],
    ['villager_spawn_egg', 'Jajo przyzywające: Osadnik', '#a16207'],
    ['iron_golem_spawn_egg', 'Jajo przyzywające: Żelazny Golem', '#e4e4e7'],
    ['pillager_spawn_egg', 'Jajo przyzywające: Rozbójnik', '#64748b'],
    ['evoker_spawn_egg', 'Jajo przyzywające: Przywoływacz', '#475569'],
    ['ravager_spawn_egg', 'Jajo przyzywające: Niszczyciel', '#52525b'],
    ['warden_spawn_egg', 'Jajo przyzywające: Warden', '#0f766e'],
    ['breeze_spawn_egg', 'Jajo przyzywające: Breeze (1.21+)', '#93c5fd'],
    ['blaze_spawn_egg', 'Jajo przyzywające: Płomyk', '#f97316'],
    ['ghast_spawn_egg', 'Jajo przyzywające: Ghast', '#f8fafc'],
    ['piglin_spawn_egg', 'Jajo przyzywające: Piglin', '#f472b6'],
    ['wither_skeleton_spawn_egg', 'Jajo przyzywające: Witherowy szkielet', '#27272a'],
    ['shulker_spawn_egg', 'Jajo przyzywające: Shulker', '#a855f7'],
    ['slime_spawn_egg', 'Jajo przyzywające: Szlam', '#4ade80'],
    ['wolf_spawn_egg', 'Jajo przyzywające: Wilk', '#d6d3d1'],
    ['cat_spawn_egg', 'Jajo przyzywające: Kot', '#f59e0b'],
    ['horse_spawn_egg', 'Jajo przyzywające: Koń', '#92400e'],
    ['cow_spawn_egg', 'Jajo przyzywające: Krowa', '#78350f'],
    ['pig_spawn_egg', 'Jajo przyzywające: Świnia', '#f472b6'],
    ['sheep_spawn_egg', 'Jajo przyzywające: Owca', '#f8fafc'],
    ['chicken_spawn_egg', 'Jajo przyzywające: Kura', '#e2e8f0'],
    ['axolotl_spawn_egg', 'Jajo przyzywające: Aksolotl', '#f472b6'],
    ['allay_spawn_egg', 'Jajo przyzywające: Otuszek (Allay)', '#38bdf8']
  ].forEach((x) => addItem(x[0], x[1], 'admin', 'all', x[2]));

  /* ------------------------------------------------------------------------
     5. PEŁNA LISTA ZAKLĘĆ (42 oficjalne — z ID pod 1.12.2 i EssentialsX)
     ------------------------------------------------------------------------ */
  const ENCHANTS = [
    { id: 'sharpness',             name: 'Ostrość',                  maxVanilla: 5, legacyId: 16, essName: 'sharpness',             targets: ['sword', 'axe'] },
    { id: 'smite',                 name: 'Pogromca nieumarłych',     maxVanilla: 5, legacyId: 17, essName: 'smite',                 targets: ['sword', 'axe', 'mace'] },
    { id: 'bane_of_arthropods',    name: 'Zmora stawonogów',         maxVanilla: 5, legacyId: 18, essName: 'baneofarthropods',      targets: ['sword', 'axe', 'mace'] },
    { id: 'knockback',             name: 'Odrzut',                   maxVanilla: 2, legacyId: 19, essName: 'knockback',             targets: ['sword'] },
    { id: 'fire_aspect',           name: 'Zaklęty ogień',            maxVanilla: 2, legacyId: 20, essName: 'fireaspect',            targets: ['sword', 'mace'] },
    { id: 'looting',               name: 'Grabież',                  maxVanilla: 3, legacyId: 21, essName: 'looting',               targets: ['sword'] },
    { id: 'sweeping_edge',         name: 'Szerokie ostrze',          maxVanilla: 3, legacyId: 22, essName: 'sweeping',              targets: ['sword'] },
    { id: 'density',               name: 'Gęstość (1.21+)',          maxVanilla: 5, legacyId: null, essName: 'density',             targets: ['mace'] },
    { id: 'breach',                name: 'Przełamanie (1.21+)',      maxVanilla: 4, legacyId: null, essName: 'breach',              targets: ['mace'] },
    { id: 'wind_burst',            name: 'Podmuch wiatru (1.21+)',   maxVanilla: 3, legacyId: null, essName: 'wind_burst',          targets: ['mace'] },
    { id: 'efficiency',            name: 'Wydajność',                maxVanilla: 5, legacyId: 32, essName: 'efficiency',            targets: ['pickaxe', 'axe', 'tool'] },
    { id: 'silk_touch',            name: 'Jedwabny dotyk',           maxVanilla: 1, legacyId: 33, essName: 'silktouch',             targets: ['pickaxe', 'axe', 'tool'] },
    { id: 'fortune',               name: 'Szczęście',                maxVanilla: 3, legacyId: 35, essName: 'fortune',               targets: ['pickaxe', 'axe', 'tool'] },
    { id: 'power',                 name: 'Moc',                      maxVanilla: 5, legacyId: 48, essName: 'power',                 targets: ['bow'] },
    { id: 'punch',                 name: 'Uderzenie',                maxVanilla: 2, legacyId: 49, essName: 'punch',                 targets: ['bow'] },
    { id: 'flame',                 name: 'Płomień',                  maxVanilla: 1, legacyId: 50, essName: 'flame',                 targets: ['bow'] },
    { id: 'infinity',              name: 'Nieskończoność',           maxVanilla: 1, legacyId: 51, essName: 'infinity',              targets: ['bow'] },
    { id: 'quick_charge',          name: 'Szybkie ładowanie',        maxVanilla: 3, legacyId: null, essName: 'quickcharge',         targets: ['crossbow'] },
    { id: 'multishot',             name: 'Wielostrzał',              maxVanilla: 1, legacyId: null, essName: 'multishot',           targets: ['crossbow'] },
    { id: 'piercing',              name: 'Przeszycie',               maxVanilla: 4, legacyId: null, essName: 'piercing',            targets: ['crossbow'] },
    { id: 'loyalty',               name: 'Lojalność',                maxVanilla: 3, legacyId: null, essName: 'loyalty',             targets: ['trident'] },
    { id: 'impaling',              name: 'Przebicie',                maxVanilla: 5, legacyId: null, essName: 'impaling',            targets: ['trident'] },
    { id: 'riptide',               name: 'Torpeda',                  maxVanilla: 3, legacyId: null, essName: 'riptide',             targets: ['trident'] },
    { id: 'channeling',            name: 'Porażenie',                maxVanilla: 1, legacyId: null, essName: 'channeling',          targets: ['trident'] },
    { id: 'luck_of_the_sea',       name: 'Morska fortuna',           maxVanilla: 3, legacyId: 61, essName: 'luckofthesea',          targets: ['rod'] },
    { id: 'lure',                  name: 'Przynęta',                 maxVanilla: 3, legacyId: 62, essName: 'lure',                  targets: ['rod'] },
    { id: 'protection',            name: 'Ochrona',                  maxVanilla: 4, legacyId: 0,  essName: 'protection',            targets: ['armor', 'helmet', 'leggings', 'boots'] },
    { id: 'fire_protection',       name: 'Ochrona przed ogniem',     maxVanilla: 4, legacyId: 1,  essName: 'fireprotection',        targets: ['armor', 'helmet', 'leggings', 'boots'] },
    { id: 'feather_falling',       name: 'Powolne opadanie',         maxVanilla: 4, legacyId: 2,  essName: 'featherfalling',        targets: ['boots'] },
    { id: 'blast_protection',      name: 'Ochrona przed wybuchem',   maxVanilla: 4, legacyId: 3,  essName: 'blastprotection',       targets: ['armor', 'helmet', 'leggings', 'boots'] },
    { id: 'projectile_protection', name: 'Ochrona przed pociskami',  maxVanilla: 4, legacyId: 4,  essName: 'projectileprotection',  targets: ['armor', 'helmet', 'leggings', 'boots'] },
    { id: 'respiration',           name: 'Oddychanie',               maxVanilla: 3, legacyId: 5,  essName: 'respiration',           targets: ['helmet'] },
    { id: 'aqua_affinity',         name: 'Wydajność pod wodą',       maxVanilla: 1, legacyId: 6,  essName: 'aquaaffinity',          targets: ['helmet'] },
    { id: 'thorns',                name: 'Ciernie',                  maxVanilla: 3, legacyId: 7,  essName: 'thorns',                targets: ['armor', 'helmet', 'leggings', 'boots'] },
    { id: 'depth_strider',         name: 'Głębinowy wędrowiec',      maxVanilla: 3, legacyId: 8,  essName: 'depthstrider',          targets: ['boots'] },
    { id: 'frost_walker',          name: 'Mroźny piechur',           maxVanilla: 2, legacyId: 9,  essName: 'frostwalker',           targets: ['boots'] },
    { id: 'soul_speed',            name: 'Prędkość dusz',            maxVanilla: 3, legacyId: null, essName: 'soulspeed',           targets: ['boots'] },
    { id: 'swift_sneak',           name: 'Szybkie skradanie',        maxVanilla: 3, legacyId: null, essName: 'swiftsneak',          targets: ['leggings'] },
    { id: 'unbreaking',            name: 'Niezniszczalność',         maxVanilla: 3, legacyId: 34, essName: 'unbreaking',            targets: ['all'] },
    { id: 'mending',               name: 'Naprawa',                  maxVanilla: 1, legacyId: 70, essName: 'mending',               targets: ['all'] },
    { id: 'binding_curse',         name: 'Klątwa uwiązania',         maxVanilla: 1, legacyId: 10, essName: 'bindingcurse',          targets: ['armor', 'helmet', 'leggings', 'boots', 'elytra'], curse: true },
    { id: 'vanishing_curse',       name: 'Klątwa znikania',          maxVanilla: 1, legacyId: 71, essName: 'vanishingcurse',        targets: ['all'], curse: true }
  ];

  /* ------------------------------------------------------------------------
     6. ATRYBUTY PRZEDMIOTÓW (z obsługą zmiany generic.* w 1.21.2+)
     ------------------------------------------------------------------------ */
  const ATTRIBUTES = [
    { id: 'attack_damage',            legacyId: 'generic.attack_damage',            name: 'Obrażenia ataku',           defaultAmount: 10,  step: 1 },
    { id: 'attack_speed',             legacyId: 'generic.attack_speed',             name: 'Szybkość ataku',            defaultAmount: 1.6, step: 0.1 },
    { id: 'max_health',               legacyId: 'generic.max_health',               name: 'Maks. zdrowie (HP)',        defaultAmount: 10,  step: 2 },
    { id: 'armor',                    legacyId: 'generic.armor',                    name: 'Punkty pancerza',           defaultAmount: 6,   step: 1 },
    { id: 'armor_toughness',          legacyId: 'generic.armor_toughness',          name: 'Wytrzymałość pancerza',     defaultAmount: 3,   step: 1 },
    { id: 'knockback_resistance',     legacyId: 'generic.knockback_resistance',     name: 'Odporność na odrzut (0–1)', defaultAmount: 0.5, step: 0.1 },
    { id: 'movement_speed',           legacyId: 'generic.movement_speed',           name: 'Prędkość ruchu',            defaultAmount: 0.05, step: 0.01 },
    { id: 'luck',                     legacyId: 'generic.luck',                     name: 'Szczęście (Loot)',          defaultAmount: 2,   step: 1 },
    { id: 'scale',                    legacyId: 'generic.scale',                    name: 'Skala gracza (1.20.5+)',    defaultAmount: 0.5, step: 0.1 },
    { id: 'step_height',              legacyId: 'generic.step_height',              name: 'Wysokość kroku (1.20.5+)',  defaultAmount: 1,   step: 0.5 },
    { id: 'jump_strength',            legacyId: 'generic.jump_strength',            name: 'Siła skoku (1.20.5+)',      defaultAmount: 0.2, step: 0.05 },
    { id: 'gravity',                  legacyId: 'generic.gravity',                  name: 'Grawitacja (1.20.5+)',      defaultAmount: -0.04, step: 0.01 },
    { id: 'block_interaction_range',  legacyId: 'player.block_interaction_range',   name: 'Zasięg bloków (1.20.5+)',   defaultAmount: 3,   step: 1 },
    { id: 'entity_interaction_range', legacyId: 'player.entity_interaction_range',  name: 'Zasięg walki (1.20.5+)',    defaultAmount: 2,   step: 0.5 }
  ];

  const ATTRIBUTE_SLOTS = [
    { id: 'mainhand', label: 'Główna ręka' },
    { id: 'offhand',  label: 'Druga ręka' },
    { id: 'head',     label: 'Głowa' },
    { id: 'chest',    label: 'Klatka' },
    { id: 'legs',     label: 'Nogi' },
    { id: 'feet',     label: 'Stopy' },
    { id: 'any',      label: 'Dowolny (1.20.5+)' }
  ];

  const ATTRIBUTE_OPS = [
    { id: 'add_value',            legacyOp: 0, label: 'Dodaj wartość (+X)' },
    { id: 'add_multiplied_base',  legacyOp: 1, label: 'Mnożnik bazowy (+X%)' },
    { id: 'add_multiplied_total', legacyOp: 2, label: 'Mnożnik całkowity (×X)' }
  ];

  /* ------------------------------------------------------------------------
     7. FLAGI UKRYWANIA TOOLTIPU, TABLICZKI, KOMPONENTY TEKSTU
     ------------------------------------------------------------------------ */
  const HIDE_FLAGS = [
    { id: 'enchantments', label: 'Ukryj zaklęcia',          bit: 1,  component: 'minecraft:enchantments' },
    { id: 'attributes',   label: 'Ukryj atrybuty',          bit: 2,  component: 'minecraft:attribute_modifiers' },
    { id: 'unbreakable',  label: 'Ukryj „Niezniszczalny”',  bit: 4,  component: 'minecraft:unbreakable' },
    { id: 'can_destroy',  label: 'Ukryj „Może zniszczyć”',  bit: 8,  component: 'minecraft:can_break' },
    { id: 'can_place',    label: 'Ukryj „Może położyć”',    bit: 16, component: 'minecraft:can_place_on' },
    { id: 'additional',   label: 'Ukryj dodatkowe opisy',   bit: 32, component: 'minecraft:potion_contents' },
    { id: 'dyed',         label: 'Ukryj kolor barwnika',    bit: 64, component: 'minecraft:dyed_color' }
  ];

  const SIGN_WOODS = [
    { id: 'oak',      name: 'Dąb',           board: '#b69057', border: '#7b5c31', text: '#16110b' },
    { id: 'spruce',   name: 'Świerk',        board: '#755331', border: '#4c341d', text: '#140d07' },
    { id: 'birch',    name: 'Brzoza',        board: '#d3c28a', border: '#9c8c58', text: '#1e1a10' },
    { id: 'jungle',   name: 'Dżungla',       board: '#a87654', border: '#724c34', text: '#1c110b' },
    { id: 'acacia',   name: 'Akacja',        board: '#b46237', border: '#793d1f', text: '#1a0c06' },
    { id: 'dark_oak', name: 'Ciemny dąb',    board: '#4b321b', border: '#2c1c0d', text: '#f3e8d2' },
    { id: 'mangrove', name: 'Namorzyn',      board: '#7e3533', border: '#521f1e', text: '#f7e5e4' },
    { id: 'cherry',   name: 'Wiśnia',        board: '#e3b8c0', border: '#a87a84', text: '#2b161b' },
    { id: 'bamboo',   name: 'Bambus',        board: '#c7b052', border: '#8c7931', text: '#1d1808' },
    { id: 'crimson',  name: 'Karmazyn',      board: '#6f324a', border: '#481d2f', text: '#f7dce7' },
    { id: 'warped',   name: 'Spaczone',      board: '#2b6f6a', border: '#194744', text: '#dcf7f5' },
    { id: 'pale_oak', name: 'Blady dąb (1.21.4+)', board: '#dedad2', border: '#9e9990', text: '#1c1b19' }
  ];

  const SIGN_MODES = [
    { id: 'give_sign',         label: 'Item — Tabliczka (/give)',              cmd: 'give',     suffix: '_sign' },
    { id: 'give_hanging_sign', label: 'Item — Wisząca tabliczka (/give)',      cmd: 'give',     suffix: '_hanging_sign', requiresHanging: true },
    { id: 'setblock_standing', label: 'Postaw stojącą (/setblock ~ ~ ~)',      cmd: 'setblock', suffix: '_sign' },
    { id: 'setblock_wall',     label: 'Postaw ścienną (/setblock ~ ~ ~)',      cmd: 'setblock', suffix: '_wall_sign' },
    { id: 'setblock_hanging',  label: 'Postaw wiszącą (/setblock ~ ~ ~)',      cmd: 'setblock', suffix: '_hanging_sign', requiresHanging: true }
  ];

  const SEGMENT_TYPES = [
    { id: 'text',      label: 'Tekst',         desc: 'Zwykły fragment tekstu z kolorami, gradientem i stylami.' },
    { id: 'selector',  label: 'Selektor (@p)', desc: 'Wstawia na żywo nick gracza/bytu (np. @p, @s, @a).' },
    { id: 'score',     label: 'Wynik (Score)', desc: 'Wyświetla bieżącą wartość z tablicy wyników (scoreboard).' },
    { id: 'keybind',   label: 'Klawisz',       desc: 'Pokazuje aktualny klawisz przypisany przez gracza (np. Spacja).' },
    { id: 'translate', label: 'Klucz gry',     desc: 'Wstawia przetłumaczony tekst z plików językowych Minecrafta.' }
  ];

  const CLICK_ACTIONS = [
    { id: 'none',              label: 'Brak akcji po kliknięciu', scopes: ['chat', 'book', 'sign'] },
    { id: 'run_command',       label: 'Uruchom komendę (/...)',   scopes: ['chat', 'book', 'sign'], placeholder: '/tp @s 0 100 0' },
    { id: 'suggest_command',   label: 'Wpisz komendę na czat',    scopes: ['chat', 'book'],         placeholder: '/msg Mecepy ' },
    { id: 'open_url',          label: 'Otwórz link (https://)',   scopes: ['chat', 'book'],         placeholder: 'https://mecepy.github.io/' },
    { id: 'copy_to_clipboard', label: 'Kopiuj do schowka',        scopes: ['chat', 'book'],         placeholder: 'tmsmp.maxcraft.pl' },
    { id: 'change_page',       label: 'Przejdź do strony nr...',  scopes: ['book'],                 placeholder: '2' }
  ];

  const HOVER_ACTIONS = [
    { id: 'none',        label: 'Brak dymku po najechaniu' },
    { id: 'show_text',   label: 'Pokaż tekst (tooltip)' },
    { id: 'show_item',   label: 'Pokaż przedmiot (podgląd itemu)' },
    { id: 'show_entity', label: 'Pokaż moba / gracza (entity)' }
  ];

  const KEYBINDS = [
    { id: 'key.jump',        label: 'Skok (Spacja)' },
    { id: 'key.inventory',   label: 'Ekwipunek (E)' },
    { id: 'key.sneak',       label: 'Skradanie (Shift)' },
    { id: 'key.sprint',      label: 'Sprint (Ctrl)' },
    { id: 'key.drop',        label: 'Wyrzuć przedmiot (Q)' },
    { id: 'key.swapOffhand', label: 'Zamiana ręki (F)' },
    { id: 'key.attack',      label: 'Atak / Niszczenie (LPM)' },
    { id: 'key.use',         label: 'Użyj / Postaw (PPM)' },
    { id: 'key.chat',        label: 'Czat (T)' },
    { id: 'key.playerlist',  label: 'Lista graczy (Tab)' }
  ];

  const ENTITIES = [
    { id: 'minecraft:player',       label: 'Gracz' },
    { id: 'minecraft:zombie',       label: 'Zombie' },
    { id: 'minecraft:skeleton',     label: 'Szkielet' },
    { id: 'minecraft:creeper',      label: 'Creeper' },
    { id: 'minecraft:enderman',     label: 'Enderman' },
    { id: 'minecraft:villager',     label: 'Osadnik' },
    { id: 'minecraft:iron_golem',   label: 'Żelazny Golem' },
    { id: 'minecraft:warden',       label: 'Nadzorca (Warden)' },
    { id: 'minecraft:ender_dragon', label: 'Smok Endu' },
    { id: 'minecraft:wither',       label: 'Wither' },
    { id: 'minecraft:armor_stand',  label: 'Stojak na zbroję' }
  ];

  const TARGET_SELECTORS = [
    { id: '@p', label: '@p (Najbliższy gracz)' },
    { id: '@s', label: '@s (Wykonujący komendę)' },
    { id: '@a', label: '@a (Wszyscy gracze)' },
    { id: '@r', label: '@r (Losowy gracz)' }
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
    if (lang === 'en') return formatIdToEnglish(item.id);
    return item.name;
  }

  function getCategoryLabel(cat, lang) {
    if (!cat) return '';
    if (lang === 'en' && cat.labelEn) return cat.labelEn;
    if (lang === 'es' && cat.labelEs) return cat.labelEs;
    return cat.label;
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
    toRoman,
    formatIdToEnglish,
    getItemDisplayName,
    getCategoryLabel,
    getVersion,
    getServerMode,
    getItem,
    getEnchant,
    getColor
  };
})(window);
