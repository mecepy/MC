/* ==========================================================================
   MECEPY — Studio Komend Minecraft (Etap 1: Baza danych i mapowania wersji)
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
      desc: 'Dla przedmiotów generuje krótką komendę /essentials:give (name:, lore:, enchant:poziom, kody & i &#HEX) mieszczącą się na czacie. Dla książek/tabliczek/czatu automatycznie używa /minecraft:.'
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
     4. KATEGORIE I KATALOG PRZEDMIOTÓW (z opcją wpisania dowolnego własnego ID)
     ------------------------------------------------------------------------ */
  const ITEM_CATEGORIES = [
    { id: 'all',      label: 'Wszystkie' },
    { id: 'weapons',  label: 'Broń' },
    { id: 'tools',    label: 'Narzędzia' },
    { id: 'armor',    label: 'Zbroja' },
    { id: 'utility',  label: 'Użytkowe i rzadkie' },
    { id: 'blocks',   label: 'Bloki i admin' },
    { id: 'food',     label: 'Jedzenie i mikstury' }
  ];

  const ITEMS = [
    // BROŃ
    { id: 'netherite_sword',   name: 'Netherytowy miecz',    cat: 'weapons', slotTag: 'sword',    icon: '🗡️', tint: '#574d56', essName: 'netherite_sword' },
    { id: 'diamond_sword',     name: 'Diamentowy miecz',     cat: 'weapons', slotTag: 'sword',    icon: '🗡️', tint: '#38bdf8', essName: 'diamond_sword' },
    { id: 'iron_sword',        name: 'Żelazny miecz',        cat: 'weapons', slotTag: 'sword',    icon: '🗡️', tint: '#d4d4d8', essName: 'iron_sword' },
    { id: 'golden_sword',      name: 'Złoty miecz',          cat: 'weapons', slotTag: 'sword',    icon: '🗡️', tint: '#facc15', essName: 'golden_sword' },
    { id: 'stone_sword',       name: 'Kamienny miecz',       cat: 'weapons', slotTag: 'sword',    icon: '🗡️', tint: '#9ca3af', essName: 'stone_sword' },
    { id: 'wooden_sword',      name: 'Drewniany miecz',      cat: 'weapons', slotTag: 'sword',    icon: '🗡️', tint: '#a16207', essName: 'wooden_sword' },
    { id: 'bow',               name: 'Łuk',                  cat: 'weapons', slotTag: 'bow',      icon: '🏹', tint: '#b45309', essName: 'bow' },
    { id: 'crossbow',          name: 'Kusza',                cat: 'weapons', slotTag: 'crossbow', icon: '🏹', tint: '#92400e', essName: 'crossbow' },
    { id: 'trident',           name: 'Trójząb',              cat: 'weapons', slotTag: 'trident',  icon: '🔱', tint: '#2dd4bf', essName: 'trident' },
    { id: 'mace',              name: 'Buzdygan (1.21+)',     cat: 'weapons', slotTag: 'mace',     icon: '🔨', tint: '#94a3b8', essName: 'mace' },
    { id: 'shield',            name: 'Tarcza',               cat: 'weapons', slotTag: 'shield',   icon: '🛡️', tint: '#a8a29e', essName: 'shield' },
    { id: 'netherite_axe',     name: 'Netherytowa siekiera', cat: 'weapons', slotTag: 'axe',      icon: '🪓', tint: '#574d56', essName: 'netherite_axe' },
    { id: 'diamond_axe',       name: 'Diamentowa siekiera',  cat: 'weapons', slotTag: 'axe',      icon: '🪓', tint: '#38bdf8', essName: 'diamond_axe' },
    { id: 'iron_axe',          name: 'Żelazna siekiera',     cat: 'weapons', slotTag: 'axe',      icon: '🪓', tint: '#d4d4d8', essName: 'iron_axe' },

    // NARZĘDZIA
    { id: 'netherite_pickaxe', name: 'Netherytowy kilof',    cat: 'tools',   slotTag: 'pickaxe',  icon: '⛏️', tint: '#574d56', essName: 'netherite_pickaxe' },
    { id: 'diamond_pickaxe',   name: 'Diamentowy kilof',     cat: 'tools',   slotTag: 'pickaxe',  icon: '⛏️', tint: '#38bdf8', essName: 'diamond_pickaxe' },
    { id: 'iron_pickaxe',      name: 'Żelazny kilof',        cat: 'tools',   slotTag: 'pickaxe',  icon: '⛏️', tint: '#d4d4d8', essName: 'iron_pickaxe' },
    { id: 'golden_pickaxe',    name: 'Złoty kilof',          cat: 'tools',   slotTag: 'pickaxe',  icon: '⛏️', tint: '#facc15', essName: 'golden_pickaxe' },
    { id: 'netherite_shovel',  name: 'Netherytowa łopata',   cat: 'tools',   slotTag: 'tool',     icon: '🪏', tint: '#574d56', essName: 'netherite_shovel' },
    { id: 'diamond_shovel',    name: 'Diamentowa łopata',    cat: 'tools',   slotTag: 'tool',     icon: '🪏', tint: '#38bdf8', essName: 'diamond_shovel' },
    { id: 'netherite_hoe',     name: 'Netherytowa motyka',   cat: 'tools',   slotTag: 'tool',     icon: '🌾', tint: '#574d56', essName: 'netherite_hoe' },
    { id: 'diamond_hoe',       name: 'Diamentowa motyka',    cat: 'tools',   slotTag: 'tool',     icon: '🌾', tint: '#38bdf8', essName: 'diamond_hoe' },
    { id: 'fishing_rod',       name: 'Wędka',                cat: 'tools',   slotTag: 'rod',      icon: '🎣', tint: '#ca8a04', essName: 'fishing_rod' },
    { id: 'shears',            name: 'Nożyce',               cat: 'tools',   slotTag: 'tool',     icon: '✂️', tint: '#cbd5e1', essName: 'shears' },
    { id: 'flint_and_steel',   name: 'Krzesiwo',             cat: 'tools',   slotTag: 'tool',     icon: '🔥', tint: '#fb923c', essName: 'flint_and_steel' },
    { id: 'brush',             name: 'Pędzel',               cat: 'tools',   slotTag: 'tool',     icon: '🖌️', tint: '#d97706', essName: 'brush' },
    { id: 'spyglass',          name: 'Luneta',               cat: 'tools',   slotTag: 'all',      icon: '🔭', tint: '#a855f7', essName: 'spyglass' },

    // ZBROJA
    { id: 'netherite_helmet',     name: 'Netherytowy hełm',     cat: 'armor', slotTag: 'helmet',   icon: '🪖', tint: '#574d56', essName: 'netherite_helmet' },
    { id: 'netherite_chestplate', name: 'Netherytowy napierśnik', cat: 'armor', slotTag: 'armor',  icon: '🦺', tint: '#574d56', essName: 'netherite_chestplate' },
    { id: 'netherite_leggings',   name: 'Netherytowe nogawice', cat: 'armor', slotTag: 'leggings', icon: '👖', tint: '#574d56', essName: 'netherite_leggings' },
    { id: 'netherite_boots',      name: 'Netherytowe buty',     cat: 'armor', slotTag: 'boots',    icon: '🥾', tint: '#574d56', essName: 'netherite_boots' },
    { id: 'diamond_helmet',       name: 'Diamentowy hełm',      cat: 'armor', slotTag: 'helmet',   icon: '🪖', tint: '#38bdf8', essName: 'diamond_helmet' },
    { id: 'diamond_chestplate',   name: 'Diamentowy napierśnik', cat: 'armor', slotTag: 'armor',   icon: '🦺', tint: '#38bdf8', essName: 'diamond_chestplate' },
    { id: 'diamond_leggings',     name: 'Diamentowe nogawice',  cat: 'armor', slotTag: 'leggings', icon: '👖', tint: '#38bdf8', essName: 'diamond_leggings' },
    { id: 'diamond_boots',        name: 'Diamentowe buty',      cat: 'armor', slotTag: 'boots',    icon: '🥾', tint: '#38bdf8', essName: 'diamond_boots' },
    { id: 'iron_helmet',          name: 'Żelazny hełm',         cat: 'armor', slotTag: 'helmet',   icon: '🪖', tint: '#d4d4d8', essName: 'iron_helmet' },
    { id: 'iron_chestplate',      name: 'Żelazny napierśnik',   cat: 'armor', slotTag: 'armor',    icon: '🦺', tint: '#d4d4d8', essName: 'iron_chestplate' },
    { id: 'iron_leggings',        name: 'Żelazne nogawice',     cat: 'armor', slotTag: 'leggings', icon: '👖', tint: '#d4d4d8', essName: 'iron_leggings' },
    { id: 'iron_boots',           name: 'Żelazne buty',         cat: 'armor', slotTag: 'boots',    icon: '🥾', tint: '#d4d4d8', essName: 'iron_boots' },
    { id: 'turtle_helmet',        name: 'Żółwia skorupa',       cat: 'armor', slotTag: 'helmet',   icon: '🐢', tint: '#22c55e', essName: 'turtle_helmet' },
    { id: 'elytra',               name: 'Elytra',               cat: 'armor', slotTag: 'elytra',   icon: '🪽', tint: '#94a3b8', essName: 'elytra' },

    // UŻYTKOWE I RZADKIE
    { id: 'player_head',          name: 'Głowa gracza',         cat: 'utility', slotTag: 'all', icon: '🙂', tint: '#f59e0b', essName: 'player_head', isHead: true },
    { id: 'totem_of_undying',     name: 'Totem nieśmiertelności', cat: 'utility', slotTag: 'all', icon: '🗿', tint: '#fbbf24', essName: 'totem_of_undying' },
    { id: 'nether_star',          name: 'Gwiazda Netheru',      cat: 'utility', slotTag: 'all', icon: '⭐', tint: '#f8fafc', essName: 'nether_star' },
    { id: 'ender_pearl',          name: 'Perła Endu',           cat: 'utility', slotTag: 'all', icon: '🟣', tint: '#0d9488', essName: 'ender_pearl' },
    { id: 'firework_rocket',      name: 'Fajerwerka',           cat: 'utility', slotTag: 'all', icon: '🎆', tint: '#f43f5e', essName: 'firework_rocket' },
    { id: 'wind_charge',          name: 'Ładunek wiatru (1.21+)', cat: 'utility', slotTag: 'all', icon: '💨', tint: '#bae6fd', essName: 'wind_charge' },
    { id: 'name_tag',             name: 'Znacznik (Name Tag)',  cat: 'utility', slotTag: 'all', icon: '🏷️', tint: '#d6d3d1', essName: 'name_tag' },
    { id: 'compass',              name: 'Kompas',               cat: 'utility', slotTag: 'all', icon: '🧭', tint: '#ef4444', essName: 'compass' },
    { id: 'clock',                name: 'Zegar',                cat: 'utility', slotTag: 'all', icon: '🕰️', tint: '#eab308', essName: 'clock' },
    { id: 'paper',                name: 'Papier (kupon/bilet)', cat: 'utility', slotTag: 'all', icon: '📄', tint: '#f1f5f9', essName: 'paper' },
    { id: 'book',                 name: 'Książka',              cat: 'utility', slotTag: 'all', icon: '📕', tint: '#b45309', essName: 'book' },
    { id: 'enchanted_book',       name: 'Zaklęta książka',      cat: 'utility', slotTag: 'all', icon: '📘', tint: '#c084fc', essName: 'enchanted_book' },
    { id: 'stick',                name: 'Patyk (np. Knockback)', cat: 'utility', slotTag: 'all', icon: '🪵', tint: '#a16207', essName: 'stick' },
    { id: 'blaze_rod',            name: 'Płomienna różdżka',    cat: 'utility', slotTag: 'all', icon: '✨', tint: '#f97316', essName: 'blaze_rod' },
    { id: 'tripwire_hook',        name: 'Klucz do skrzyni (Haczyk)', cat: 'utility', slotTag: 'all', icon: '🔑', tint: '#94a3b8', essName: 'tripwire_hook' },
    { id: 'emerald',              name: 'Szmaragd',             cat: 'utility', slotTag: 'all', icon: '💚', tint: '#10b981', essName: 'emerald' },
    { id: 'diamond',              name: 'Diament',              cat: 'utility', slotTag: 'all', icon: '💎', tint: '#38bdf8', essName: 'diamond' },
    { id: 'netherite_ingot',      name: 'Sztabka netherytu',    cat: 'utility', slotTag: 'all', icon: '⬛', tint: '#574d56', essName: 'netherite_ingot' },
    { id: 'gold_ingot',           name: 'Sztabka złota',        cat: 'utility', slotTag: 'all', icon: '🟨', tint: '#facc15', essName: 'gold_ingot' },

    // BLOKI I ADMIN
    { id: 'command_block',           name: 'Blok poleceń',              cat: 'blocks', slotTag: 'all', icon: '🟧', tint: '#d97706', essName: 'command_block' },
    { id: 'repeating_command_block', name: 'Powtarzający blok poleceń', cat: 'blocks', slotTag: 'all', icon: '🟪', tint: '#7c3aed', essName: 'repeating_command_block' },
    { id: 'chain_command_block',     name: 'Łańcuchowy blok poleceń',   cat: 'blocks', slotTag: 'all', icon: '🟩', tint: '#059669', essName: 'chain_command_block' },
    { id: 'barrier',                 name: 'Bariera (niewidzialny blok)', cat: 'blocks', slotTag: 'all', icon: '🚫', tint: '#ef4444', essName: 'barrier' },
    { id: 'light',                   name: 'Blok światła (1.17+)',      cat: 'blocks', slotTag: 'all', icon: '💡', tint: '#fde047', essName: 'light' },
    { id: 'debug_stick',             name: 'Patyk debugowania',         cat: 'blocks', slotTag: 'all', icon: '🪄', tint: '#c084fc', essName: 'debug_stick' },
    { id: 'structure_block',         name: 'Blok struktur',             cat: 'blocks', slotTag: 'all', icon: '🔲', tint: '#6366f1', essName: 'structure_block' },
    { id: 'spawner',                 name: 'Spawner mobów',             cat: 'blocks', slotTag: 'all', icon: '🕸️', tint: '#334155', essName: 'spawner' },
    { id: 'beacon',                  name: 'Magiczna latarnia (Beacon)', cat: 'blocks', slotTag: 'all', icon: '💠', tint: '#38bdf8', essName: 'beacon' },
    { id: 'shulker_box',             name: 'Shulkerowa skrzynia',       cat: 'blocks', slotTag: 'all', icon: '📦', tint: '#a855f7', essName: 'shulker_box' },
    { id: 'ender_chest',             name: 'Skrzynia Endu',             cat: 'blocks', slotTag: 'all', icon: '🧰', tint: '#0f766e', essName: 'ender_chest' },
    { id: 'anvil',                   name: 'Kowadło',                   cat: 'blocks', slotTag: 'all', icon: '⚒️', tint: '#64748b', essName: 'anvil' },
    { id: 'tnt',                     name: 'TNT',                       cat: 'blocks', slotTag: 'all', icon: '🧨', tint: '#dc2626', essName: 'tnt' },
    { id: 'obsidian',                name: 'Obsydian',                  cat: 'blocks', slotTag: 'all', icon: '🪨', tint: '#312e81', essName: 'obsidian' },
    { id: 'bedrock',                 name: 'Skała macierzysta',         cat: 'blocks', slotTag: 'all', icon: '🧱', tint: '#475569', essName: 'bedrock' },
    { id: 'grass_block',             name: 'Blok trawy',                cat: 'blocks', slotTag: 'all', icon: '🟩', tint: '#22c55e', essName: 'grass_block' },

    // JEDZENIE I MIKSTURY
    { id: 'enchanted_golden_apple', name: 'Zaklęte złote jabłko (Kox)', cat: 'food', slotTag: 'all', icon: '🍎', tint: '#f59e0b', essName: 'enchanted_golden_apple' },
    { id: 'golden_apple',           name: 'Złote jabłko (Refil)',       cat: 'food', slotTag: 'all', icon: '🍏', tint: '#facc15', essName: 'golden_apple' },
    { id: 'golden_carrot',          name: 'Złota marchewka',            cat: 'food', slotTag: 'all', icon: '🥕', tint: '#fbbf24', essName: 'golden_carrot' },
    { id: 'cooked_beef',            name: 'Befsztyk (Stek)',            cat: 'food', slotTag: 'all', icon: '🥩', tint: '#b45309', essName: 'cooked_beef' },
    { id: 'chorus_fruit',           name: 'Owoc refrenusu',             cat: 'food', slotTag: 'all', icon: '🍇', tint: '#a855f7', essName: 'chorus_fruit' },
    { id: 'potion',                 name: 'Mikstura',                   cat: 'food', slotTag: 'all', icon: '🧪', tint: '#ec4899', essName: 'potion' },
    { id: 'splash_potion',          name: 'Mikstura miotana',           cat: 'food', slotTag: 'all', icon: '⚗️', tint: '#f472b6', essName: 'splash_potion' },
    { id: 'lingering_potion',       name: 'Mikstura trwała',            cat: 'food', slotTag: 'all', icon: '🧴', tint: '#c084fc', essName: 'lingering_potion' },
    { id: 'experience_bottle',      name: 'Zaklęta butelka (EXP)',      cat: 'food', slotTag: 'all', icon: '✨', tint: '#84cc16', essName: 'experience_bottle' }
  ];

  /* ------------------------------------------------------------------------
     5. PEŁNA LISTA ZAKLĘĆ (42 oficjalne — z ID pod 1.12.2 i EssentialsX)
     ------------------------------------------------------------------------ */
  const ENCHANTS = [
    // Walka wręcz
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

    // Narzędzia
    { id: 'efficiency',            name: 'Wydajność',                maxVanilla: 5, legacyId: 32, essName: 'efficiency',            targets: ['pickaxe', 'axe', 'tool'] },
    { id: 'silk_touch',            name: 'Jedwabny dotyk',           maxVanilla: 1, legacyId: 33, essName: 'silktouch',             targets: ['pickaxe', 'axe', 'tool'] },
    { id: 'fortune',               name: 'Szczęście',                maxVanilla: 3, legacyId: 35, essName: 'fortune',               targets: ['pickaxe', 'axe', 'tool'] },

    // Dystansowe i trójząb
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

    // Wędka
    { id: 'luck_of_the_sea',       name: 'Morska fortuna',           maxVanilla: 3, legacyId: 61, essName: 'luckofthesea',          targets: ['rod'] },
    { id: 'lure',                  name: 'Przynęta',                 maxVanilla: 3, legacyId: 62, essName: 'lure',                  targets: ['rod'] },

    // Zbroja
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

    // Uniwersalne i klątwy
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
     7. FLAGI UKRYWANIA TOOLTIPU (HideFlags vs tooltip_display)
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

  /* ------------------------------------------------------------------------
     8. TABLICZKI (DREWNO, KOLORY PODGLĄDU, TYPY)
     ------------------------------------------------------------------------ */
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

  /* ------------------------------------------------------------------------
     9. ZAAWANSOWANE KOMPONENTY TEKSTU (CLICK, HOVER, SEGMENTY, BYTY)
     ------------------------------------------------------------------------ */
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
    { id: 'key.jump',      label: 'Skok (Spacja)' },
    { id: 'key.inventory', label: 'Ekwipunek (E)' },
    { id: 'key.sneak',     label: 'Skradanie (Shift)' },
    { id: 'key.sprint',    label: 'Sprint (Ctrl)' },
    { id: 'key.drop',      label: 'Wyrzuć przedmiot (Q)' },
    { id: 'key.swapOffhand', label: 'Zamiana ręki (F)' },
    { id: 'key.attack',    label: 'Atak / Niszczenie (LPM)' },
    { id: 'key.use',       label: 'Użyj / Postaw (PPM)' },
    { id: 'key.chat',      label: 'Czat (T)' },
    { id: 'key.playerlist', label: 'Lista graczy (Tab)' }
  ];

  const ENTITIES = [
    { id: 'minecraft:player',          label: 'Gracz' },
    { id: 'minecraft:zombie',          label: 'Zombie' },
    { id: 'minecraft:skeleton',        label: 'Szkielet' },
    { id: 'minecraft:creeper',         label: 'Creeper' },
    { id: 'minecraft:enderman',        label: 'Enderman' },
    { id: 'minecraft:villager',        label: 'Osadnik' },
    { id: 'minecraft:iron_golem',      label: 'Żelazny Golem' },
    { id: 'minecraft:warden',          label: 'Nadzorca (Warden)' },
    { id: 'minecraft:ender_dragon',    label: 'Smok Endu' },
    { id: 'minecraft:wither',          label: 'Wither' },
    { id: 'minecraft:armor_stand',     label: 'Stojak na zbroję' }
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
    if (n <= 0 || n > 3999) return String(n);
    if (n > 10) return String(n); // Minecraft powyżej X wyświetla liczby arabskie (lub enchantment.level.X)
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
    getVersion,
    getServerMode,
    getItem,
    getEnchant,
    getColor
  };
})(window);
