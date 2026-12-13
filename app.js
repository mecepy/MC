/* ==========================================================================
   MECEPY — Studio Komend Minecraft (Logika UI, Lista tekstowa bez emotek, i18n)
   Plik: app.js
   Wymaga: mc-data.js, mc-engine.js
   ========================================================================== */
(function (global) {
  'use strict';

  const Data = global.MecepyMCData;
  const Engine = global.MecepyMCEngine;

  if (!Data || !Engine) {
    console.error('[MecepyMC] Brak mc-data.js lub mc-engine.js.');
    return;
  }

  const STORAGE_STATE_KEY = 'mcgen_state_v1';
  const STORAGE_PRESETS_KEY = 'mcgen_presets_v1';
  const STORAGE_LANG_KEY = 'mcgen_lang_v1';

  /* ------------------------------------------------------------------------
     1. SŁOWNIK TŁUMACZEŃ DYNAMICZNYCH (PL / EN / ES)
     ------------------------------------------------------------------------ */
  const I18N = {
    pl: {
      copiedCmd: 'Skopiowano komendę do schowka.',
      copiedAll: 'Skopiowano wszystkie komendy.',
      copiedCmdBlock: 'Skopiowano komendę na Blok Poleceń!',
      copyFailed: 'Nie udało się skopiować — zaznacz tekst ręcznie.',
      presetSaved: 'Zapisano projekt lokalnie.',
      presetLoaded: 'Wczytano zapisany projekt.',
      presetDeleted: 'Usunięto projekt.',
      presetEmpty: 'Brak zapisanych projektów. Wpisz nazwę powyżej i kliknij „Zapisz bieżący”.',
      presetDefaultName: 'Projekt',
      moduleReset: 'Zresetowano bieżący generator.',
      loadBtn: 'Wczytaj',
      deleteBtn: 'Usuń',
      copyBtn: 'Kopiuj',
      cmdLabel: 'Komenda',
      chatLimitWarn: 'Komenda przekracza limit czatu (256 znaków) — wklej ją do Bloku Poleceń (Command Block).',
      chatOkBadge: 'Czat OK',
      cmdBlockBadge: 'Wymaga Command Blocka',
      noLore: 'Brak linii opisu. Kliknij „+ Dodaj linię opisu”.',
      noAttrs: 'Brak własnych atrybutów. Kliknij „+ Dodaj atrybut”.',
      itemsCount: (shown, total) => `Pozycji: ${shown} / ${total}`,
      noItemsFound: 'Brak pozycji na liście dla tej frazy.',
      useCustomIdBtn: (id) => `Użyj jako własne ID: minecraft:${id}`,
      customIdApplied: (id) => `Ustawiono własne ID: minecraft:${id}`,
      lineLabel: 'Linia',
      pageLabel: 'Strona',
      pageOf: (cur, tot) => `Strona ${cur} z ${tot}`,
      pagesShort: (n) => `${n} str.`,
      frontSide: 'Przód',
      backSide: 'Tył',
      waxedBadge: 'Woskowana',
      unwaxedBadge: 'Edytowalna',
      glowingBadge: 'Świecąca',
      clickReadyBadge: 'Klikalna',
      unbreakableText: 'Niezniszczalny',
      whenInSlot: {
        mainhand: 'Gdy w głównej ręce:',
        offhand: 'Gdy w drugiej ręce:',
        head: 'Gdy na głowie:',
        chest: 'Gdy na ciele:',
        legs: 'Gdy na nogach:',
        feet: 'Gdy na stopach:',
        any: 'Gdy wyposażono:'
      },
      bookClickSim: (act, val) => `Kliknięcie wykonałoby [${act}]: ${val}`,
      bookPageJump: (p) => `Przejście do strony ${p}`,
      hoverItemLabel: 'Przedmiot',
      hoverEntityLabel: 'Byt',
      rte: {
        segments: 'Segmenty tekstu',
        addSeg: '+ Segment',
        dupSeg: 'Duplikuj',
        delSeg: 'Usuń',
        moveLeft: '◀',
        moveRight: '▶',
        segType: 'Typ segmentu',
        content: 'Treść',
        contentPh: 'Wpisz tekst segmentu...',
        selector: 'Selektor (@p, @s, @a, @r)',
        scoreTarget: 'Cel wyniku (@p / nick)',
        scoreObj: 'Nazwa celu (objective)',
        keybind: 'Klawisz gry',
        translateKey: 'Klucz tłumaczenia',
        colorMode: 'Kolor',
        modeNone: 'Domyślny',
        modeMc: '16 MC',
        modeHex: 'HEX',
        modeGrad: 'Gradient',
        gradFrom: 'Od:',
        gradTo: 'Do:',
        styles: 'Style',
        bold: 'B',
        italic: 'I',
        underlined: 'U',
        strikethrough: 'S',
        obfuscated: 'Obf',
        clickEvent: 'Akcja po kliknięciu (Click Event)',
        clickValue: 'Wartość / Komenda / Link',
        hoverEvent: 'Dymek po najechaniu (Hover Event)',
        hoverText: 'Tekst podpowiedzi',
        hoverTextPh: 'Tekst widoczny po najechaniu kursorem...',
        hoverColor: 'Kolor dymku',
        hoverItem: 'ID przedmiotu (np. diamond_sword)',
        hoverEntityType: 'Typ bytu',
        hoverEntityName: 'Nazwa bytu',
        emptySeg: '(pusty)',
        newLineTag: '↵ Nowa linia'
      },
      previewBadges: {
        item: 'Tooltip',
        book: 'Książka',
        sign: 'Tabliczka',
        tellraw: 'Czat /tellraw',
        title: 'Ekran /title',
        actionbar: 'Actionbar'
      },
      moduleNames: {
        item: 'Przedmiot',
        book: 'Książka',
        sign: 'Tabliczka',
        chat: 'Czat/Napis'
      },
      verInfoFormat: 'Format:',
      verInfoServer: 'Tryb serwera:',
      btnInsertSampleText: '[Kliknij tutaj]',
      btnInsertSampleHover: 'Kliknij, aby uruchomić komendę'
    },
    en: {
      copiedCmd: 'Command copied to clipboard.',
      copiedAll: 'All commands copied.',
      copiedCmdBlock: 'Command Block command copied!',
      copyFailed: 'Copy failed — please select the text manually.',
      presetSaved: 'Preset saved locally.',
      presetLoaded: 'Preset loaded.',
      presetDeleted: 'Preset deleted.',
      presetEmpty: 'No saved presets yet. Enter a name above and click "Save current".',
      presetDefaultName: 'Preset',
      moduleReset: 'Current generator reset.',
      loadBtn: 'Load',
      deleteBtn: 'Delete',
      copyBtn: 'Copy',
      cmdLabel: 'Command',
      chatLimitWarn: 'Command exceeds the 256-character chat limit — paste it into a Command Block.',
      chatOkBadge: 'Chat OK',
      cmdBlockBadge: 'Command Block required',
      noLore: 'No lore lines yet. Click "+ Add lore line".',
      noAttrs: 'No custom attributes yet. Click "+ Add attribute".',
      itemsCount: (shown, total) => `Items: ${shown} / ${total}`,
      noItemsFound: 'No matching items in the catalog.',
      useCustomIdBtn: (id) => `Use custom ID: minecraft:${id}`,
      customIdApplied: (id) => `Custom ID applied: minecraft:${id}`,
      lineLabel: 'Line',
      pageLabel: 'Page',
      pageOf: (cur, tot) => `Page ${cur} of ${tot}`,
      pagesShort: (n) => `${n} pg.`,
      frontSide: 'Front',
      backSide: 'Back',
      waxedBadge: 'Waxed',
      unwaxedBadge: 'Editable',
      glowingBadge: 'Glowing',
      clickReadyBadge: 'Clickable',
      unbreakableText: 'Unbreakable',
      whenInSlot: {
        mainhand: 'When in Main Hand:',
        offhand: 'When in Off Hand:',
        head: 'When on Head:',
        chest: 'When on Body:',
        legs: 'When on Legs:',
        feet: 'When on Feet:',
        any: 'When equipped:'
      },
      bookClickSim: (act, val) => `Click would run [${act}]: ${val}`,
      bookPageJump: (p) => `Jumped to page ${p}`,
      hoverItemLabel: 'Item',
      hoverEntityLabel: 'Entity',
      rte: {
        segments: 'Text segments',
        addSeg: '+ Segment',
        dupSeg: 'Duplicate',
        delSeg: 'Delete',
        moveLeft: '◀',
        moveRight: '▶',
        segType: 'Segment type',
        content: 'Content',
        contentPh: 'Enter segment text...',
        selector: 'Selector (@p, @s, @a, @r)',
        scoreTarget: 'Score target (@p / player)',
        scoreObj: 'Scoreboard objective',
        keybind: 'Keybind',
        translateKey: 'Translation key',
        colorMode: 'Color',
        modeNone: 'Default',
        modeMc: '16 MC',
        modeHex: 'HEX',
        modeGrad: 'Gradient',
        gradFrom: 'From:',
        gradTo: 'To:',
        styles: 'Styles',
        bold: 'B',
        italic: 'I',
        underlined: 'U',
        strikethrough: 'S',
        obfuscated: 'Obf',
        clickEvent: 'Click Event',
        clickValue: 'Value / Command / URL',
        hoverEvent: 'Hover Event',
        hoverText: 'Tooltip text',
        hoverTextPh: 'Text displayed on hover...',
        hoverColor: 'Tooltip color',
        hoverItem: 'Item ID (e.g. diamond_sword)',
        hoverEntityType: 'Entity type',
        hoverEntityName: 'Entity name',
        emptySeg: '(empty)',
        newLineTag: '↵ Newline'
      },
      previewBadges: {
        item: 'Tooltip',
        book: 'Book',
        sign: 'Sign',
        tellraw: 'Chat /tellraw',
        title: 'Screen /title',
        actionbar: 'Actionbar'
      },
      moduleNames: {
        item: 'Item',
        book: 'Book',
        sign: 'Sign',
        chat: 'Chat/Title'
      },
      verInfoFormat: 'Format:',
      verInfoServer: 'Server mode:',
      btnInsertSampleText: '[Click here]',
      btnInsertSampleHover: 'Click to execute command'
    },
    es: {
      copiedCmd: 'Comando copiado al portapapeles.',
      copiedAll: 'Todos los comandos copiados.',
      copiedCmdBlock: '¡Comando del Bloque de Comandos copiado!',
      copyFailed: 'Error al copiar — selecciona el texto manualmente.',
      presetSaved: 'Proyecto guardado localmente.',
      presetLoaded: 'Proyecto cargado.',
      presetDeleted: 'Proyecto eliminado.',
      presetEmpty: 'No hay proyectos guardados. Escribe un nombre arriba y pulsa "Guardar actual".',
      presetDefaultName: 'Proyecto',
      moduleReset: 'Generador actual reiniciado.',
      loadBtn: 'Cargar',
      deleteBtn: 'Eliminar',
      copyBtn: 'Copiar',
      cmdLabel: 'Comando',
      chatLimitWarn: 'El comando supera el límite del chat (256 caracteres) — pégalo en un Bloque de Comandos.',
      chatOkBadge: 'Chat OK',
      cmdBlockBadge: 'Requiere Bloque de Comandos',
      noLore: 'Sin líneas de Lore. Pulsa "+ Añadir línea".',
      noAttrs: 'Sin atributos personalizados. Pulsa "+ Añadir atributo".',
      itemsCount: (shown, total) => `Objetos: ${shown} / ${total}`,
      noItemsFound: 'No se encontraron objetos en la lista.',
      useCustomIdBtn: (id) => `Usar ID personalizado: minecraft:${id}`,
      customIdApplied: (id) => `ID aplicado: minecraft:${id}`,
      lineLabel: 'Línea',
      pageLabel: 'Página',
      pageOf: (cur, tot) => `Página ${cur} de ${tot}`,
      pagesShort: (n) => `${n} pág.`,
      frontSide: 'Frente',
      backSide: 'Dorso',
      waxedBadge: 'Encerado',
      unwaxedBadge: 'Editable',
      glowingBadge: 'Brillante',
      clickReadyBadge: 'Clicable',
      unbreakableText: 'Irrompible',
      whenInSlot: {
        mainhand: 'En mano principal:',
        offhand: 'En mano secundaria:',
        head: 'En la cabeza:',
        chest: 'En el cuerpo:',
        legs: 'En las piernas:',
        feet: 'En los pies:',
        any: 'Cuando está equipado:'
      },
      bookClickSim: (act, val) => `El clic ejecutaría [${act}]: ${val}`,
      bookPageJump: (p) => `Ir a la página ${p}`,
      hoverItemLabel: 'Objeto',
      hoverEntityLabel: 'Entidad',
      rte: {
        segments: 'Segmentos de texto',
        addSeg: '+ Segmento',
        dupSeg: 'Duplicar',
        delSeg: 'Eliminar',
        moveLeft: '◀',
        moveRight: '▶',
        segType: 'Tipo de segmento',
        content: 'Contenido',
        contentPh: 'Escribe el texto...',
        selector: 'Selector (@p, @s, @a, @r)',
        scoreTarget: 'Objetivo (@p / jugador)',
        scoreObj: 'Objetivo (scoreboard)',
        keybind: 'Tecla del juego',
        translateKey: 'Clave de traducción',
        colorMode: 'Color',
        modeNone: 'Por defecto',
        modeMc: '16 MC',
        modeHex: 'HEX',
        modeGrad: 'Degradado',
        gradFrom: 'De:',
        gradTo: 'A:',
        styles: 'Estilos',
        bold: 'N',
        italic: 'C',
        underlined: 'S',
        strikethrough: 'T',
        obfuscated: 'Obf',
        clickEvent: 'Acción al hacer clic (Click Event)',
        clickValue: 'Valor / Comando / Enlace',
        hoverEvent: 'Texto flotante (Hover Event)',
        hoverText: 'Texto del tooltip',
        hoverTextPh: 'Texto visible al pasar el cursor...',
        hoverColor: 'Color del tooltip',
        hoverItem: 'ID del objeto (ej. diamond_sword)',
        hoverEntityType: 'Tipo de entidad',
        hoverEntityName: 'Nombre de entidad',
        emptySeg: '(vacío)',
        newLineTag: '↵ Salto'
      },
      previewBadges: {
        item: 'Tooltip',
        book: 'Libro',
        sign: 'Cartel',
        tellraw: 'Chat /tellraw',
        title: 'Pantalla /title',
        actionbar: 'Actionbar'
      },
      moduleNames: {
        item: 'Objeto',
        book: 'Libro',
        sign: 'Cartel',
        chat: 'Chat/Título'
      },
      verInfoFormat: 'Formato:',
      verInfoServer: 'Servidor:',
      btnInsertSampleText: '[Haz clic aquí]',
      btnInsertSampleHover: 'Haz clic para ejecutar el comando'
    }
  };

  /* ------------------------------------------------------------------------
     2. WSTRZYKNIĘCIE STYLÓW CZYSTEJ LISTY PRZEDMIOTÓW (ZERO EMOTEK)
     ------------------------------------------------------------------------ */
  function injectItemListStyles() {
    if (document.getElementById('mcgenCleanItemListCSS')) return;
    const style = document.createElement('style');
    style.id = 'mcgenCleanItemListCSS';
    style.textContent = `
      #itemInvGrid.mc-inv-grid {
        display: grid !important;
        grid-template-columns: repeat(auto-fill, minmax(205px, 1fr)) !important;
        gap: 6px !important;
        max-height: 320px !important;
        overflow-y: auto !important;
        padding: 8px !important;
        align-content: start !important;
      }
      .mc-item-list-meta {
        grid-column: 1 / -1;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        flex-wrap: wrap;
        padding: 2px 4px 4px;
        font-size: 0.72rem;
        color: var(--text-muted, #686e7e);
      }
      .mc-item-row {
        display: flex;
        align-items: center;
        gap: 9px;
        width: 100%;
        padding: 7px 9px;
        background: rgba(255, 255, 255, 0.03);
        border: 1px solid rgba(255, 255, 255, 0.09);
        border-radius: 6px;
        color: #f3f4f6;
        font-family: inherit;
        text-align: left;
        cursor: pointer;
        min-width: 0;
        transition: background 0.14s ease, border-color 0.14s ease;
      }
      .mc-item-row:hover {
        background: #232838;
        border-color: rgba(255, 255, 255, 0.25);
      }
      .mc-item-row.active {
        background: rgba(56, 189, 248, 0.16);
        border-color: #38bdf8;
        box-shadow: inset 0 0 0 1px rgba(56, 189, 248, 0.45);
      }
      .mc-item-bar {
        width: 5px;
        align-self: stretch;
        min-height: 28px;
        border-radius: 3px;
        flex-shrink: 0;
        opacity: 0.92;
      }
      .mc-item-row-main {
        display: flex;
        flex-direction: column;
        min-width: 0;
        flex: 1;
      }
      .mc-item-row-name {
        font-size: 0.79rem;
        font-weight: 600;
        color: #f3f4f6;
        line-height: 1.25;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .mc-item-row-id {
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 0.67rem;
        color: #7c8497;
        line-height: 1.25;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .mc-item-row.active .mc-item-row-id {
        color: #bae6fd;
      }
      .mc-item-custom-bar {
        grid-column: 1 / -1;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        flex-wrap: wrap;
        padding: 9px 11px;
        border-radius: 6px;
        background: rgba(56, 189, 248, 0.1);
        border: 1px dashed rgba(56, 189, 248, 0.5);
        font-size: 0.78rem;
        color: #cbd5e1;
      }
      .mc-item-showcase-tag {
        position: relative;
        z-index: 1;
        font-family: 'Pixelify Sans', 'JetBrains Mono', monospace;
        font-size: 0.88rem;
        font-weight: 700;
        letter-spacing: 0.05em;
        color: #f8fafc;
        text-shadow: 2px 2px 0 rgba(0, 0, 0, 0.85);
        text-transform: uppercase;
      }
      @media (max-width: 560px) {
        #itemInvGrid.mc-inv-grid {
          grid-template-columns: 1fr !important;
          max-height: 280px !important;
        }
      }
    `;
    document.head.appendChild(style);
  }

  /* ------------------------------------------------------------------------
     3. STAN DOMYŚLNY APLIKACJI
     ------------------------------------------------------------------------ */
  function createDefaultItemState() {
    return {
      target: '@p',
      itemId: 'netherite_sword',
      customItemId: '',
      count: 1,
      headOwner: '',
      nameSegments: [
        Engine.createDefaultSegment({
          text: 'Ostrze Kosmosu',
          colorMode: 'gradient',
          gradientFrom: '#38bdf8',
          gradientTo: '#c084fc',
          bold: true
        })
      ],
      loreLines: [
        [
          Engine.createDefaultSegment({ text: 'Wykuto w ', colorMode: 'mc', color: 'gray' }),
          Engine.createDefaultSegment({ text: 'Mecepy Studio', colorMode: 'mc', color: 'aqua', bold: true })
        ],
        [
          Engine.createDefaultSegment({ text: 'Rzadki przedmiot serwerowy', colorMode: 'mc', color: 'gold' })
        ]
      ],
      enchants: [
        { id: 'sharpness', level: 5 },
        { id: 'unbreaking', level: 3 },
        { id: 'mending', level: 1 }
      ],
      unbreakable: true,
      customModelData: '',
      hideFlags: [],
      attributes: []
    };
  }

  function createDefaultBookState() {
    return {
      target: '@p',
      title: 'Menu Serwera',
      author: 'Mecepy',
      generation: 0,
      pages: [
        [
          Engine.createDefaultSegment({ text: '=== MENU SERWERA ===\n\n', colorMode: 'mc', color: 'dark_purple', bold: true }),
          Engine.createDefaultSegment({ text: 'Kliknij akcję poniżej:\n\n', colorMode: 'mc', color: 'dark_gray' }),
          Engine.createDefaultSegment({
            text: '[Teleport na Spawn]\n',
            colorMode: 'mc',
            color: 'dark_green',
            bold: true,
            clickAction: 'run_command',
            clickValue: '/spawn',
            hoverAction: 'show_text',
            hoverText: 'Przenosi na główny spawn serwera',
            hoverColor: 'green'
          }),
          Engine.createDefaultSegment({
            text: '[Strona 2: Zasady]\n',
            colorMode: 'mc',
            color: 'dark_blue',
            underlined: true,
            clickAction: 'change_page',
            clickValue: '2',
            hoverAction: 'show_text',
            hoverText: 'Otwórz drugą stronę książki',
            hoverColor: 'aqua'
          })
        ],
        [
          Engine.createDefaultSegment({ text: 'Zasady gry:\n\n', colorMode: 'mc', color: 'dark_red', bold: true }),
          Engine.createDefaultSegment({ text: '1. Szanuj innych graczy.\n2. Bez griefowania.\n\n', colorMode: 'mc', color: 'black' }),
          Engine.createDefaultSegment({
            text: '[← Wróć na stronę 1]',
            colorMode: 'mc',
            color: 'dark_aqua',
            bold: true,
            clickAction: 'change_page',
            clickValue: '1'
          })
        ]
      ]
    };
  }

  function createDefaultSignState() {
    return {
      signMode: 'give_sign',
      target: '@p',
      coords: '~ ~1 ~',
      wood: 'dark_oak',
      waxed: true,
      glowingFront: true,
      glowingBack: false,
      frontLines: [
        [Engine.createDefaultSegment({ text: '[WARP]', colorMode: 'mc', color: 'gold', bold: true })],
        [Engine.createDefaultSegment({ text: 'Główny Spawn', colorMode: 'mc', color: 'white', clickAction: 'run_command', clickValue: '/tp @s 0 100 0' })],
        [Engine.createDefaultSegment({ text: 'Kliknij PPM', colorMode: 'mc', color: 'aqua', italic: true, clickAction: 'run_command', clickValue: '/tp @s 0 100 0' })],
        []
      ],
      backLines: [[], [], [], []]
    };
  }

  function createDefaultChatState() {
    return {
      chatMode: 'tellraw',
      target: '@a',
      includeTimes: true,
      fadeIn: 10,
      stay: 70,
      fadeOut: 20,
      segments: [
        Engine.createDefaultSegment({ text: '[SERWER] ', colorMode: 'gradient', gradientFrom: '#38bdf8', gradientTo: '#10b981', bold: true }),
        Engine.createDefaultSegment({ text: 'Witaj, ', colorMode: 'mc', color: 'white' }),
        Engine.createDefaultSegment({ type: 'selector', selector: '@p', colorMode: 'mc', color: 'yellow', bold: true }),
        Engine.createDefaultSegment({ text: '! ', colorMode: 'mc', color: 'white' }),
        Engine.createDefaultSegment({
          text: '[Otwórz stronę]',
          colorMode: 'mc',
          color: 'aqua',
          bold: true,
          underlined: true,
          clickAction: 'open_url',
          clickValue: 'https://mecepy.github.io/',
          hoverAction: 'show_text',
          hoverText: 'Kliknij, aby otworzyć stronę Mecepy',
          hoverColor: 'aqua'
        })
      ],
      subtitleSegments: [
        Engine.createDefaultSegment({ text: 'Powodzenia na serwerze!', colorMode: 'mc', color: 'gray' })
      ]
    };
  }

  function createFreshAppState() {
    return {
      versionId: Data.VERSIONS[0].id,
      serverModeId: Data.SERVER_MODES[0].id,
      activeModule: 'item',
      item: createDefaultItemState(),
      book: createDefaultBookState(),
      sign: createDefaultSignState(),
      chat: createDefaultChatState()
    };
  }

  /* ------------------------------------------------------------------------
     4. STAN RUNTIME I LOCALSTORAGE
     ------------------------------------------------------------------------ */
  let state = loadState();
  let currentLang = loadLang();

  const ui = {
    itemCat: 'all',
    itemSearch: '',
    enchantFilter: 'matching',
    enchantSearch: '',
    activeLoreIdx: 0,
    activeBookPage: 0,
    activeSignSide: 'front',
    activeSignLine: 0,
    rteSegIdx: {
      itemName: 0,
      itemLore: 0,
      bookPage: 0,
      signLine: 0,
      chatMain: 0,
      chatSubtitle: 0
    },
    lastCompiled: { commands: [], warnings: [], notes: [] }
  };

  function loadState() {
    const def = createFreshAppState();
    try {
      const raw = global.localStorage.getItem(STORAGE_STATE_KEY);
      if (!raw) return def;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return def;
      return {
        versionId: Data.VERSIONS.some((v) => v.id === parsed.versionId) ? parsed.versionId : def.versionId,
        serverModeId: Data.SERVER_MODES.some((m) => m.id === parsed.serverModeId) ? parsed.serverModeId : def.serverModeId,
        activeModule: ['item', 'book', 'sign', 'chat'].includes(parsed.activeModule) ? parsed.activeModule : 'item',
        item: Object.assign(createDefaultItemState(), parsed.item || {}),
        book: Object.assign(createDefaultBookState(), parsed.book || {}),
        sign: Object.assign(createDefaultSignState(), parsed.sign || {}),
        chat: Object.assign(createDefaultChatState(), parsed.chat || {})
      };
    } catch (e) {
      return def;
    }
  }

  let saveTimer = null;
  function scheduleSaveState() {
    if (saveTimer) clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      try { global.localStorage.setItem(STORAGE_STATE_KEY, JSON.stringify(state)); } catch (e) {}
    }, 220);
  }

  function loadLang() {
    try {
      const saved = global.localStorage.getItem(STORAGE_LANG_KEY);
      if (saved === 'pl' || saved === 'en' || saved === 'es') return saved;
    } catch (e) {}
    return 'pl';
  }

  function t() {
    return I18N[currentLang] || I18N.pl;
  }

  function loadPresets() {
    try {
      const raw = global.localStorage.getItem(STORAGE_PRESETS_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function savePresets(list) {
    try { global.localStorage.setItem(STORAGE_PRESETS_KEY, JSON.stringify(list)); } catch (e) {}
  }

  /* ------------------------------------------------------------------------
     5. POMOCNIKI DOM, ESCAPING, KOPIOWANIE I TOAST
     ------------------------------------------------------------------------ */
  const $ = (id) => document.getElementById(id);

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = $('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2400);
  }

  function copyText(text, okMsg) {
    const val = String(text || '');
    if (!val) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(val).then(
        () => showToast(okMsg || t().copiedCmd),
        () => fallbackCopy(val, okMsg)
      );
    } else {
      fallbackCopy(val, okMsg);
    }
  }

  function fallbackCopy(val, okMsg) {
    try {
      const ta = document.createElement('textarea');
      ta.value = val;
      ta.style.cssText = 'position:fixed;left:-9999px;top:-9999px;';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      showToast(ok ? (okMsg || t().copiedCmd) : t().copyFailed);
    } catch (e) {
      showToast(t().copyFailed);
    }
  }

  /* ------------------------------------------------------------------------
     6. JĘZYKI (PL / EN / ES)
     ------------------------------------------------------------------------ */
  function applyLanguage(lang, rerenderAll) {
    currentLang = (lang === 'en' || lang === 'es') ? lang : 'pl';
    document.documentElement.lang = currentLang;
    try { global.localStorage.setItem(STORAGE_LANG_KEY, currentLang); } catch (e) {}

    document.querySelectorAll('.lang-btn[data-lang]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === currentLang);
    });

    const attrKey = `data-${currentLang}`;
    document.querySelectorAll(`[${attrKey}]`).forEach((el) => {
      const val = el.getAttribute(attrKey);
      if (val !== null) el.textContent = val;
    });

    const phKey = `data-ph-${currentLang}`;
    document.querySelectorAll(`[${phKey}]`).forEach((el) => {
      const val = el.getAttribute(phKey);
      if (val !== null) el.setAttribute('placeholder', val);
    });

    if (rerenderAll) {
      renderGlobalMeta();
      renderAllEditors();
      updateAll();
    }
  }

  /* ------------------------------------------------------------------------
     7. PODGLĄD SEGMENTÓW TEKSTU (HTML + HOVER/CLICK)
     ------------------------------------------------------------------------ */
  function renderSegmentsHtml(segments, options) {
    const opts = options || {};
    const ver = Data.getVersion(state.versionId);
    const expanded = Engine.expandSegments(segments, ver.supportsHex);
    const fallbackColor = opts.fallbackColor || '#ffffff';

    if (expanded.length === 0) return opts.emptyHtml || '';

    return expanded
      .map((seg, idx) => {
        let displayText = '';
        if (seg.type === 'selector') displayText = seg.selector || '@p';
        else if (seg.type === 'score') displayText = '42';
        else if (seg.type === 'keybind') {
          const kb = Data.KEYBINDS.find((k) => k.id === seg.keybind);
          displayText = kb ? `[${kb.label.split(' ')[0]}]` : `[${seg.keybind}]`;
        } else if (seg.type === 'translate') {
          displayText = seg.translate || '';
        } else {
          displayText = seg.text !== undefined ? String(seg.text) : '';
        }

        const styles = [`color:${seg.previewHex || fallbackColor}`];
        if (seg.bold) styles.push('font-weight:700');
        if (seg.italic) styles.push('font-style:italic');
        const decs = [];
        if (seg.underlined) decs.push('underline');
        if (seg.strikethrough) decs.push('line-through');
        if (decs.length) styles.push(`text-decoration:${decs.join(' ')}`);

        const classes = [];
        if (seg.obfuscated) classes.push('mc-obf');
        const hasClick = opts.interactive && seg.clickAction && seg.clickAction !== 'none' && String(seg.clickValue || '').trim();
        const hasHover = opts.interactive && seg.hoverAction && seg.hoverAction !== 'none';
        if (hasClick || hasHover) classes.push('mc-clickable-seg');

        let dataAttrs = '';
        if (hasClick) {
          dataAttrs += ` data-click-action="${escapeHtml(seg.clickAction)}" data-click-value="${escapeHtml(seg.clickValue)}"`;
        }
        if (hasHover) {
          dataAttrs += ` data-hover-tip="${escapeHtml(buildHoverPreviewSummary(seg))}"`;
        }

        const safeText = escapeHtml(displayText).replace(/\n/g, '<br>');
        return `<span class="${classes.join(' ')}" style="${styles.join(';')}"${dataAttrs} data-seg-i="${idx}">${safeText}</span>`;
      })
      .join('');
  }

  function buildHoverPreviewSummary(seg) {
    const tr = t();
    if (seg.hoverAction === 'show_text') return seg.hoverText || '';
    if (seg.hoverAction === 'show_item') {
      const id = String(seg.hoverItemId || 'diamond_sword').replace(/^minecraft:/, '');
      const item = Data.getItem(id);
      const label = item ? Data.getItemDisplayName(item, currentLang) : `minecraft:${id}`;
      return `${tr.hoverItemLabel}: ${label}`;
    }
    if (seg.hoverAction === 'show_entity') {
      return `${tr.hoverEntityLabel}: ${seg.hoverEntityName || 'Gracz'} (${seg.hoverEntityType || 'minecraft:player'})`;
    }
    return '';
  }

  function bindInteractivePreview(containerEl, tipEl) {
    if (!containerEl) return;
    containerEl.querySelectorAll('.mc-clickable-seg').forEach((span) => {
      span.addEventListener('mouseenter', () => {
        const tip = span.getAttribute('data-hover-tip');
        if (tip && tipEl) {
          tipEl.textContent = tip;
          tipEl.classList.add('visible');
        }
      });
      span.addEventListener('mouseleave', () => {
        if (tipEl) tipEl.classList.remove('visible');
      });
      span.addEventListener('click', (e) => {
        const act = span.getAttribute('data-click-action');
        const val = span.getAttribute('data-click-value');
        if (!act || !val) return;
        e.stopPropagation();
        if (act === 'change_page' && state.activeModule === 'book') {
          const targetIdx = Math.max(0, Math.min(state.book.pages.length - 1, (parseInt(val, 10) || 1) - 1));
          ui.activeBookPage = targetIdx;
          ui.rteSegIdx.bookPage = 0;
          renderBookModule();
          updateAll();
          showToast(t().bookPageJump(targetIdx + 1));
        } else {
          showToast(t().bookClickSim(act, val));
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     8. WSPÓLNY EDYTOR RICH TEXT
     ------------------------------------------------------------------------ */
  function renderRichTextEditor(cfg) {
    const container = $(cfg.containerId);
    if (!container) return;

    const tr = t().rte;
    const segments = cfg.getSegments();
    if (segments.length === 0) segments.push(Engine.createDefaultSegment({ text: '' }));

    let activeIdx = ui.rteSegIdx[cfg.key] || 0;
    if (activeIdx >= segments.length) activeIdx = segments.length - 1;
    if (activeIdx < 0) activeIdx = 0;
    ui.rteSegIdx[cfg.key] = activeIdx;

    const seg = Engine.createDefaultSegment(segments[activeIdx]);
    segments[activeIdx] = seg;

    const allowClick = Boolean(cfg.allowClick);
    const allowHover = Boolean(cfg.allowHover);
    const clickScope = cfg.clickScope || 'chat';
    const availableClicks = Data.CLICK_ACTIONS.filter((c) => c.scopes.includes(clickScope));

    const chipsHtml = segments
      .map((s, i) => {
        const dotBg =
          s.colorMode === 'gradient'
            ? `linear-gradient(135deg, ${s.gradientFrom || '#38bdf8'}, ${s.gradientTo || '#c084fc'})`
            : s.colorMode === 'hex'
            ? (s.hex || '#38bdf8')
            : s.colorMode === 'mc'
            ? (Data.getColor(s.color)?.hex || '#ffffff')
            : 'transparent';

        let rawLbl = Engine.segmentsToPlainText([s]);
        if (rawLbl === '\n') rawLbl = tr.newLineTag;
        else rawLbl = rawLbl.replace(/\n/g, '↵').trim() || tr.emptySeg;

        const hasAction = (allowClick && s.clickAction && s.clickAction !== 'none') || (allowHover && s.hoverAction && s.hoverAction !== 'none');

        return `
          <button type="button" class="rte-seg-chip ${i === activeIdx ? 'active' : ''}" data-rte-pick="${i}">
            <span class="rte-seg-dot" style="background:${dotBg};"></span>
            <span class="rte-seg-label">${escapeHtml(rawLbl)}</span>
            ${hasAction ? '<span class="rte-seg-badge">ACT</span>' : ''}
          </button>
        `;
      })
      .join('');

    let typeFieldsHtml = '';
    if (seg.type === 'text') {
      typeFieldsHtml = cfg.multiline
        ? `<div class="field"><label class="field-label">${tr.content}</label><textarea class="text-input" rows="2" data-rte-field="text" placeholder="${escapeHtml(tr.contentPh)}">${escapeHtml(seg.text)}</textarea></div>`
        : `<div class="field"><label class="field-label">${tr.content}</label><input class="text-input" type="text" data-rte-field="text" value="${escapeHtml(seg.text)}" placeholder="${escapeHtml(tr.contentPh)}" autocomplete="off" /></div>`;
    } else if (seg.type === 'selector') {
      typeFieldsHtml = `<div class="field"><label class="field-label">${tr.selector}</label><input class="text-input" type="text" data-rte-field="selector" value="${escapeHtml(seg.selector)}" list="mcTargetPresets" autocomplete="off" /></div>`;
    } else if (seg.type === 'score') {
      typeFieldsHtml = `
        <div class="field-grid-2">
          <div class="field"><label class="field-label">${tr.scoreTarget}</label><input class="text-input" type="text" data-rte-field="scoreName" value="${escapeHtml(seg.scoreName)}" list="mcTargetPresets" autocomplete="off" /></div>
          <div class="field"><label class="field-label">${tr.scoreObj}</label><input class="text-input" type="text" data-rte-field="scoreObjective" value="${escapeHtml(seg.scoreObjective)}" autocomplete="off" /></div>
        </div>`;
    } else if (seg.type === 'keybind') {
      const kbOpts = Data.KEYBINDS.map((k) => `<option value="${k.id}" ${seg.keybind === k.id ? 'selected' : ''}>${escapeHtml(k.label)} (${k.id})</option>`).join('');
      typeFieldsHtml = `<div class="field"><label class="field-label">${tr.keybind}</label><select class="select-input" data-rte-field="keybind">${kbOpts}</select></div>`;
    } else if (seg.type === 'translate') {
      typeFieldsHtml = `<div class="field"><label class="field-label">${tr.translateKey}</label><input class="text-input" type="text" data-rte-field="translate" value="${escapeHtml(seg.translate)}" placeholder="item.minecraft.diamond_sword" autocomplete="off" /></div>`;
    }

    let colorPickerHtml = '';
    if (seg.colorMode === 'mc') {
      colorPickerHtml = `<div class="rte-color-swatches">${Data.MC_COLORS.map((c) => `<button type="button" class="mc-swatch ${seg.color === c.id ? 'active' : ''}" data-rte-mc-color="${c.id}" style="background:${c.hex};" title="${escapeHtml(c.name)} (${c.id})"></button>`).join('')}</div>`;
    } else if (seg.colorMode === 'hex') {
      colorPickerHtml = `
        <div class="rte-hex-row">
          <label class="color-picker-pill"><span>HEX:</span><input type="color" data-rte-field="hex" value="${Engine.normalizeHex(seg.hex)}" /></label>
          <input class="text-input" style="max-width:120px;font-family:'JetBrains Mono',monospace;" type="text" data-rte-hex-text value="${Engine.normalizeHex(seg.hex)}" maxlength="7" />
        </div>`;
    } else if (seg.colorMode === 'gradient') {
      const fromHex = Engine.normalizeHex(seg.gradientFrom);
      const toHex = Engine.normalizeHex(seg.gradientTo);
      colorPickerHtml = `
        <div class="rte-hex-row">
          <label class="color-picker-pill"><span>${tr.gradFrom}</span><input type="color" data-rte-field="gradientFrom" value="${fromHex}" /></label>
          <label class="color-picker-pill"><span>${tr.gradTo}</span><input type="color" data-rte-field="gradientTo" value="${toHex}" /></label>
          <div class="rte-gradient-preview" data-rte-grad-preview style="background:linear-gradient(90deg, ${fromHex}, ${toHex});"></div>
        </div>`;
    }

    let clickHtml = '';
    if (allowClick) {
      const clickMeta = availableClicks.find((c) => c.id === seg.clickAction) || availableClicks[0];
      const clickOpts = availableClicks.map((c) => `<option value="${c.id}" ${seg.clickAction === c.id ? 'selected' : ''}>${escapeHtml(c.label)}</option>`).join('');
      clickHtml = `
        <div class="rte-subpanel">
          <div class="field-grid-2">
            <div class="field"><label class="field-label">${tr.clickEvent}</label><select class="select-input" data-rte-select-rerender="clickAction">${clickOpts}</select></div>
            ${seg.clickAction && seg.clickAction !== 'none' ? `<div class="field"><label class="field-label">${tr.clickValue}</label><input class="text-input" type="text" data-rte-field="clickValue" value="${escapeHtml(seg.clickValue)}" placeholder="${escapeHtml(clickMeta.placeholder || '')}" autocomplete="off" /></div>` : ''}
          </div>
        </div>`;
    }

    let hoverHtml = '';
    if (allowHover) {
      const hoverOpts = Data.HOVER_ACTIONS.map((h) => `<option value="${h.id}" ${seg.hoverAction === h.id ? 'selected' : ''}>${escapeHtml(h.label)}</option>`).join('');
      let hoverDetail = '';
      if (seg.hoverAction === 'show_text') {
        const colOpts = Data.MC_COLORS.map((c) => `<option value="${c.id}" ${seg.hoverColor === c.id ? 'selected' : ''}>${escapeHtml(c.name)}</option>`).join('');
        hoverDetail = `
          <div class="field-grid-2">
            <div class="field"><label class="field-label">${tr.hoverText}</label><input class="text-input" type="text" data-rte-field="hoverText" value="${escapeHtml(seg.hoverText)}" placeholder="${escapeHtml(tr.hoverTextPh)}" autocomplete="off" /></div>
            <div class="field"><label class="field-label">${tr.hoverColor}</label><select class="select-input" data-rte-field="hoverColor">${colOpts}</select></div>
          </div>`;
      } else if (seg.hoverAction === 'show_item') {
        hoverDetail = `<div class="field"><label class="field-label">${tr.hoverItem}</label><input class="text-input" type="text" data-rte-field="hoverItemId" value="${escapeHtml(seg.hoverItemId)}" placeholder="diamond_sword" autocomplete="off" /></div>`;
      } else if (seg.hoverAction === 'show_entity') {
        const entOpts = Data.ENTITIES.map((en) => `<option value="${en.id}" ${seg.hoverEntityType === en.id ? 'selected' : ''}>${escapeHtml(en.label)}</option>`).join('');
        hoverDetail = `
          <div class="field-grid-2">
            <div class="field"><label class="field-label">${tr.hoverEntityType}</label><select class="select-input" data-rte-field="hoverEntityType">${entOpts}</select></div>
            <div class="field"><label class="field-label">${tr.hoverEntityName}</label><input class="text-input" type="text" data-rte-field="hoverEntityName" value="${escapeHtml(seg.hoverEntityName)}" autocomplete="off" /></div>
          </div>`;
      }
      hoverHtml = `<div class="rte-subpanel"><div class="field"><label class="field-label">${tr.hoverEvent}</label><select class="select-input" data-rte-select-rerender="hoverAction">${hoverOpts}</select></div>${hoverDetail}</div>`;
    }

    const segTypeOpts = Data.SEGMENT_TYPES.map((st) => `<option value="${st.id}" ${seg.type === st.id ? 'selected' : ''}>${escapeHtml(st.label)}</option>`).join('');

    container.innerHTML = `
      <div class="rte-box">
        <div class="rte-head">
          <span class="rte-title">${tr.segments} (${segments.length})</span>
          <div style="display:flex;gap:4px;flex-wrap:wrap;">
            <button type="button" class="btn-link-subtle" data-rte-act="add">${tr.addSeg}</button>
            <button type="button" class="btn-link-subtle" data-rte-act="dup">${tr.dupSeg}</button>
            <button type="button" class="btn-link-subtle" data-rte-act="left" ${activeIdx === 0 ? 'disabled style="opacity:0.4;"' : ''}>${tr.moveLeft}</button>
            <button type="button" class="btn-link-subtle" data-rte-act="right" ${activeIdx >= segments.length - 1 ? 'disabled style="opacity:0.4;"' : ''}>${tr.moveRight}</button>
            <button type="button" class="btn-link-subtle" style="color:#fca5a5;" data-rte-act="del" ${segments.length <= 1 ? 'disabled style="opacity:0.4;"' : ''}>${tr.delSeg}</button>
          </div>
        </div>
        <div class="rte-seg-bar">${chipsHtml}</div>
        <div class="field-grid-2">
          <div class="field"><label class="field-label">${tr.segType}</label><select class="select-input" data-rte-select-rerender="type">${segTypeOpts}</select></div>
          <div class="field">
            <span class="field-label">${tr.styles}</span>
            <div class="rte-style-bar">
              <button type="button" class="rte-style-btn ${seg.bold ? 'active' : ''}" data-rte-toggle="bold" title="Bold"><b>${tr.bold}</b></button>
              <button type="button" class="rte-style-btn ${seg.italic ? 'active' : ''}" data-rte-toggle="italic" title="Italic"><i>${tr.italic}</i></button>
              <button type="button" class="rte-style-btn ${seg.underlined ? 'active' : ''}" data-rte-toggle="underlined" title="Underlined"><u>${tr.underlined}</u></button>
              <button type="button" class="rte-style-btn ${seg.strikethrough ? 'active' : ''}" data-rte-toggle="strikethrough" title="Strikethrough"><s>${tr.strikethrough}</s></button>
              <button type="button" class="rte-style-btn ${seg.obfuscated ? 'active' : ''}" data-rte-toggle="obfuscated" title="Obfuscated">${tr.obfuscated}</button>
            </div>
          </div>
        </div>
        ${typeFieldsHtml}
        <div class="field">
          <div class="field-label">
            <span>${tr.colorMode}</span>
            <div class="seg-control">
              <button type="button" class="seg-btn ${seg.colorMode === 'none' ? 'active' : ''}" data-rte-cmode="none">${tr.modeNone}</button>
              <button type="button" class="seg-btn ${seg.colorMode === 'mc' ? 'active' : ''}" data-rte-cmode="mc">${tr.modeMc}</button>
              <button type="button" class="seg-btn ${seg.colorMode === 'hex' ? 'active' : ''}" data-rte-cmode="hex">${tr.modeHex}</button>
              ${seg.type === 'text' ? `<button type="button" class="seg-btn ${seg.colorMode === 'gradient' ? 'active' : ''}" data-rte-cmode="gradient">${tr.modeGrad}</button>` : ''}
            </div>
          </div>
          ${colorPickerHtml}
        </div>
        ${clickHtml}
        ${hoverHtml}
      </div>
    `;

    container.querySelectorAll('[data-rte-pick]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ui.rteSegIdx[cfg.key] = parseInt(btn.dataset.rtePick, 10) || 0;
        renderRichTextEditor(cfg);
      });
    });

    container.querySelectorAll('[data-rte-act]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const act = btn.dataset.rteAct;
        if (act === 'add') {
          segments.push(Engine.createDefaultSegment({ text: ' ', colorMode: seg.colorMode, color: seg.color, hex: seg.hex }));
          ui.rteSegIdx[cfg.key] = segments.length - 1;
        } else if (act === 'dup') {
          segments.splice(activeIdx + 1, 0, JSON.parse(JSON.stringify(seg)));
          ui.rteSegIdx[cfg.key] = activeIdx + 1;
        } else if (act === 'del' && segments.length > 1) {
          segments.splice(activeIdx, 1);
          ui.rteSegIdx[cfg.key] = Math.max(0, activeIdx - 1);
        } else if (act === 'left' && activeIdx > 0) {
          [segments[activeIdx - 1], segments[activeIdx]] = [segments[activeIdx], segments[activeIdx - 1]];
          ui.rteSegIdx[cfg.key] = activeIdx - 1;
        } else if (act === 'right' && activeIdx < segments.length - 1) {
          [segments[activeIdx + 1], segments[activeIdx]] = [segments[activeIdx], segments[activeIdx + 1]];
          ui.rteSegIdx[cfg.key] = activeIdx + 1;
        }
        renderRichTextEditor(cfg);
        if (cfg.onListChange) cfg.onListChange();
        updateAll();
      });
    });

    container.querySelectorAll('[data-rte-select-rerender]').forEach((sel) => {
      sel.addEventListener('change', () => {
        const field = sel.dataset.rteSelectRerender;
        seg[field] = sel.value;
        if (field === 'type' && seg.type !== 'text' && seg.colorMode === 'gradient') seg.colorMode = 'mc';
        renderRichTextEditor(cfg);
        if (cfg.onListChange) cfg.onListChange();
        updateAll();
      });
    });

    container.querySelectorAll('[data-rte-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const prop = btn.dataset.rteToggle;
        seg[prop] = !seg[prop];
        btn.classList.toggle('active', seg[prop]);
        if (cfg.onListChange) cfg.onListChange();
        updateAll();
      });
    });

    container.querySelectorAll('[data-rte-cmode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        seg.colorMode = btn.dataset.rteCmode;
        renderRichTextEditor(cfg);
        if (cfg.onListChange) cfg.onListChange();
        updateAll();
      });
    });

    container.querySelectorAll('[data-rte-mc-color]').forEach((btn) => {
      btn.addEventListener('click', () => {
        seg.color = btn.dataset.rteMcColor;
        renderRichTextEditor(cfg);
        if (cfg.onListChange) cfg.onListChange();
        updateAll();
      });
    });

    const hexTextEl = container.querySelector('[data-rte-hex-text]');
    const hexColorEl = container.querySelector('input[type="color"][data-rte-field="hex"]');
    if (hexTextEl) {
      hexTextEl.addEventListener('input', () => {
        if (/^#?[0-9a-fA-F]{6}$/.test(hexTextEl.value.trim())) {
          seg.hex = Engine.normalizeHex(hexTextEl.value);
          if (hexColorEl) hexColorEl.value = seg.hex;
          updateChipPreviewInPlace(container, activeIdx, seg);
          if (cfg.onListChange) cfg.onListChange();
          updateAll();
        }
      });
    }

    container.querySelectorAll('[data-rte-field]').forEach((input) => {
      const evName = input.tagName === 'SELECT' ? 'change' : 'input';
      input.addEventListener(evName, () => {
        const field = input.dataset.rteField;
        seg[field] = input.value;
        if (field === 'hex' && hexTextEl) hexTextEl.value = Engine.normalizeHex(input.value);
        if (field === 'gradientFrom' || field === 'gradientTo') {
          const gradPrev = container.querySelector('[data-rte-grad-preview]');
          if (gradPrev) {
            gradPrev.style.background = `linear-gradient(90deg, ${Engine.normalizeHex(seg.gradientFrom)}, ${Engine.normalizeHex(seg.gradientTo)})`;
          }
        }
        updateChipPreviewInPlace(container, activeIdx, seg);
        if (cfg.onListChange) cfg.onListChange();
        updateAll();
      });
    });
  }

  function updateChipPreviewInPlace(container, idx, seg) {
    const chip = container.querySelector(`[data-rte-pick="${idx}"]`);
    if (!chip) return;
    const lbl = chip.querySelector('.rte-seg-label');
    const dot = chip.querySelector('.rte-seg-dot');
    if (lbl) {
      let raw = Engine.segmentsToPlainText([seg]);
      if (raw === '\n') raw = t().rte.newLineTag;
      else raw = raw.replace(/\n/g, '↵').trim() || t().rte.emptySeg;
      lbl.textContent = raw;
    }
    if (dot) {
      dot.style.background =
        seg.colorMode === 'gradient'
          ? `linear-gradient(135deg, ${seg.gradientFrom || '#38bdf8'}, ${seg.gradientTo || '#c084fc'})`
          : seg.colorMode === 'hex'
          ? (seg.hex || '#38bdf8')
          : seg.colorMode === 'mc'
          ? (Data.getColor(seg.color)?.hex || '#ffffff')
          : 'transparent';
    }
  }

  /* ------------------------------------------------------------------------
     9. MODUŁ 1: PRZEDMIOTY (/give) — CZYSTA LISTA TEKSTOWA BEZ EMOTEK
     ------------------------------------------------------------------------ */
  function renderItemModule() {
    const it = state.item;
    $('itemTarget').value = it.target || '@p';
    $('itemCount').value = it.count || 1;
    $('itemCustomId').value = it.customItemId || '';
    $('itemHeadOwner').value = it.headOwner || '';
    $('itemUnbreakable').checked = Boolean(it.unbreakable);
    $('itemCustomModelData').value = it.customModelData || '';

    const activeId = (it.customItemId || it.itemId || 'diamond_sword').replace(/^minecraft:/, '');
    $('itemSelectedBadge').textContent = activeId;
    $('itemHeadWrap').style.display = activeId === 'player_head' ? 'flex' : 'none';

    renderItemCategories();
    renderItemGrid();
    renderItemNameRTE();
    renderItemLoreSection();
    renderEnchantList();
    renderHideFlagsGrid();
    renderAttributesList();
  }

  function renderItemCategories() {
    const wrap = $('itemCatPills');
    wrap.innerHTML = Data.ITEM_CATEGORIES.map((c) => {
      const label = Data.getCategoryLabel ? Data.getCategoryLabel(c, currentLang) : c.label;
      return `<button type="button" class="cat-pill ${ui.itemCat === c.id ? 'active' : ''}" data-item-cat="${c.id}">${escapeHtml(label)}</button>`;
    }).join('');

    wrap.querySelectorAll('[data-item-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ui.itemCat = btn.dataset.itemCat;
        renderItemCategories();
        renderItemGrid();
      });
    });
  }

  function renderItemGrid() {
    const grid = $('itemInvGrid');
    const qRaw = ui.itemSearch.trim();
    const q = qRaw.toLowerCase();
    const qIdCandidate = q.replace(/^minecraft:/, '').replace(/\s+/g, '_').replace(/[^a-z0-9_]/g, '');

    const filtered = Data.ITEMS.filter((item) => {
      if (ui.itemCat !== 'all' && item.cat !== ui.itemCat) return false;
      if (!q) return true;
      const enName = Data.formatIdToEnglish ? Data.formatIdToEnglish(item.id).toLowerCase() : item.id;
      return (
        item.name.toLowerCase().includes(q) ||
        item.id.toLowerCase().includes(q) ||
        enName.includes(q)
      );
    });

    const parts = [];
    parts.push(`<div class="mc-item-list-meta"><span>${escapeHtml(t().itemsCount(filtered.length, Data.ITEMS.length))}</span></div>`);

    // Jeśli użytkownik wpisał ID, którego dokładnie nie ma w katalogu — szybki przycisk użycia własnego ID
    if (qIdCandidate.length >= 2 && !Data.getItem(qIdCandidate)) {
      parts.push(`
        <div class="mc-item-custom-bar">
          <span>${filtered.length === 0 ? escapeHtml(t().noItemsFound) : 'Nie ma na liście?'}</span>
          <button type="button" class="mc-btn mc-btn-sm mc-btn-green" data-use-custom-id="${escapeHtml(qIdCandidate)}">
            ${escapeHtml(t().useCustomIdBtn(qIdCandidate))}
          </button>
        </div>
      `);
    }

    const activeCustom = Boolean(state.item.customItemId);
    for (let i = 0; i < filtered.length; i++) {
      const item = filtered[i];
      const isActive = !activeCustom && state.item.itemId === item.id;
      const displayName = Data.getItemDisplayName ? Data.getItemDisplayName(item, currentLang) : item.name;
      parts.push(`
        <button type="button" class="mc-item-row ${isActive ? 'active' : ''}" data-pick-item="${item.id}" title="${escapeHtml(displayName)} (minecraft:${item.id})">
          <span class="mc-item-bar" style="background:${item.tint || '#64748b'};"></span>
          <span class="mc-item-row-main">
            <span class="mc-item-row-name">${escapeHtml(displayName)}</span>
            <span class="mc-item-row-id">minecraft:${item.id}</span>
          </span>
        </button>
      `);
    }

    grid.innerHTML = parts.join('');
  }

  function renderItemNameRTE() {
    renderRichTextEditor({
      key: 'itemName',
      containerId: 'rteItemName',
      getSegments: () => state.item.nameSegments,
      allowClick: false,
      allowHover: false,
      multiline: false
    });
  }

  function renderItemLoreSection() {
    const listEl = $('itemLoreList');
    const lines = state.item.loreLines;

    if (!lines.length) {
      listEl.innerHTML = `<div style="font-size:0.76rem;color:var(--text-muted);padding:4px 2px;">${escapeHtml(t().noLore)}</div>`;
      $('rteItemLore').innerHTML = '';
      return;
    }

    if (ui.activeLoreIdx >= lines.length) ui.activeLoreIdx = lines.length - 1;
    if (ui.activeLoreIdx < 0) ui.activeLoreIdx = 0;

    listEl.innerHTML = lines
      .map((line, i) => {
        const prevHtml = renderSegmentsHtml(line, {
          fallbackColor: '#aa00aa',
          emptyHtml: `<span style="color:var(--text-muted);">${escapeHtml(t().rte.emptySeg)}</span>`
        });
        return `
          <div class="lore-row ${i === ui.activeLoreIdx ? 'active' : ''}" data-lore-pick="${i}">
            <span class="lore-line-num">#${i + 1}</span>
            <span class="lore-line-preview mc-font">${prevHtml}</span>
            <button type="button" class="btn-link-subtle" style="color:#fca5a5;" data-lore-del="${i}" aria-label="Usuń linię">✕</button>
          </div>
        `;
      })
      .join('');

    listEl.querySelectorAll('[data-lore-pick]').forEach((row) => {
      row.addEventListener('click', (e) => {
        if (e.target.closest('[data-lore-del]')) return;
        ui.activeLoreIdx = parseInt(row.dataset.lorePick, 10) || 0;
        ui.rteSegIdx.itemLore = 0;
        renderItemLoreSection();
      });
    });

    listEl.querySelectorAll('[data-lore-del]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        state.item.loreLines.splice(parseInt(btn.dataset.loreDel, 10), 1);
        ui.activeLoreIdx = Math.max(0, ui.activeLoreIdx - 1);
        ui.rteSegIdx.itemLore = 0;
        renderItemLoreSection();
        updateAll();
      });
    });

    renderRichTextEditor({
      key: 'itemLore',
      containerId: 'rteItemLore',
      getSegments: () => state.item.loreLines[ui.activeLoreIdx],
      allowClick: false,
      allowHover: false,
      multiline: false,
      onListChange: () => {
        const activeRowPrev = listEl.querySelector(`[data-lore-pick="${ui.activeLoreIdx}"] .lore-line-preview`);
        if (activeRowPrev && state.item.loreLines[ui.activeLoreIdx]) {
          activeRowPrev.innerHTML = renderSegmentsHtml(state.item.loreLines[ui.activeLoreIdx], {
            fallbackColor: '#aa00aa',
            emptyHtml: `<span style="color:var(--text-muted);">${escapeHtml(t().rte.emptySeg)}</span>`
          });
        }
      }
    });
  }

  function renderEnchantList() {
    const listEl = $('enchantList');
    const activeItem = Data.getItem(state.item.customItemId || state.item.itemId);
    const slotTag = activeItem ? activeItem.slotTag : 'all';
    const q = ui.enchantSearch.trim().toLowerCase();

    const activeMap = new Map();
    state.item.enchants.forEach((e) => activeMap.set(e.id, e.level));
    $('itemEnchantCountBadge').textContent = String(state.item.enchants.length);

    const visible = Data.ENCHANTS.filter((enc) => {
      if (ui.enchantFilter === 'matching' && !activeMap.has(enc.id)) {
        if (slotTag !== 'all' && !enc.targets.includes('all') && !enc.targets.includes(slotTag)) {
          return false;
        }
      }
      if (!q) return true;
      return enc.name.toLowerCase().includes(q) || enc.id.toLowerCase().includes(q);
    });

    listEl.innerHTML = visible
      .map((enc) => {
        const lvl = activeMap.get(enc.id) || 0;
        return `
          <div class="enchant-row ${lvl > 0 ? 'active' : ''} ${enc.curse ? 'is-curse' : ''}" data-ench-row="${enc.id}">
            <div class="enchant-info" data-ench-toggle="${enc.id}">
              <span class="enchant-name">${escapeHtml(enc.name)}</span>
              <span class="enchant-meta">${enc.id} • max ${enc.maxVanilla}</span>
            </div>
            <div class="enchant-lvl-wrap">
              <button type="button" class="enchant-lvl-btn" data-ench-step="${enc.id}" data-delta="-1">−</button>
              <input type="number" class="enchant-lvl-input" data-ench-input="${enc.id}" min="0" max="255" value="${lvl}" />
              <button type="button" class="enchant-lvl-btn" data-ench-step="${enc.id}" data-delta="1">+</button>
            </div>
          </div>
        `;
      })
      .join('');

    function setEnchantLevel(id, newLvl) {
      const clamped = Math.max(0, Math.min(255, parseInt(newLvl, 10) || 0));
      const idx = state.item.enchants.findIndex((e) => e.id === id);
      if (clamped === 0) {
        if (idx !== -1) state.item.enchants.splice(idx, 1);
      } else if (idx !== -1) {
        state.item.enchants[idx].level = clamped;
      } else {
        state.item.enchants.push({ id, level: clamped });
      }
      const row = listEl.querySelector(`[data-ench-row="${id}"]`);
      if (row) {
        row.classList.toggle('active', clamped > 0);
        const inp = row.querySelector(`[data-ench-input="${id}"]`);
        if (inp && document.activeElement !== inp) inp.value = String(clamped);
      }
      $('itemEnchantCountBadge').textContent = String(state.item.enchants.length);
      updateAll();
    }

    listEl.querySelectorAll('[data-ench-toggle]').forEach((el) => {
      el.addEventListener('click', () => {
        const id = el.dataset.enchToggle;
        const meta = Data.getEnchant(id);
        const cur = state.item.enchants.find((e) => e.id === id);
        setEnchantLevel(id, cur ? 0 : (meta ? meta.maxVanilla : 1));
      });
    });
    listEl.querySelectorAll('[data-ench-step]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.enchStep;
        const delta = parseInt(btn.dataset.delta, 10) || 0;
        const cur = state.item.enchants.find((e) => e.id === id);
        setEnchantLevel(id, (cur ? cur.level : 0) + delta);
      });
    });
    listEl.querySelectorAll('[data-ench-input]').forEach((inp) => {
      inp.addEventListener('input', () => setEnchantLevel(inp.dataset.enchInput, inp.value));
    });
  }

  function renderHideFlagsGrid() {
    const grid = $('itemHideFlagsGrid');
    grid.innerHTML = Data.HIDE_FLAGS.map(
      (f) => `<label class="check-pill"><input type="checkbox" data-hide-flag="${f.id}" ${state.item.hideFlags.includes(f.id) ? 'checked' : ''} /><span>${escapeHtml(f.label)}</span></label>`
    ).join('');

    grid.querySelectorAll('[data-hide-flag]').forEach((cb) => {
      cb.addEventListener('change', () => {
        const fid = cb.dataset.hideFlag;
        if (cb.checked) {
          if (!state.item.hideFlags.includes(fid)) state.item.hideFlags.push(fid);
        } else {
          state.item.hideFlags = state.item.hideFlags.filter((x) => x !== fid);
        }
        updateAll();
      });
    });
  }

  function renderAttributesList() {
    const list = $('itemAttrList');
    const attrs = state.item.attributes;
    if (!attrs.length) {
      list.innerHTML = `<div style="font-size:0.76rem;color:var(--text-muted);padding:4px 2px;">${escapeHtml(t().noAttrs)}</div>`;
      return;
    }

    list.innerHTML = attrs
      .map((a, idx) => {
        const attrOpts = Data.ATTRIBUTES.map((m) => `<option value="${m.id}" ${a.id === m.id ? 'selected' : ''}>${escapeHtml(m.name)}</option>`).join('');
        const opOpts = Data.ATTRIBUTE_OPS.map((o) => `<option value="${o.id}" ${a.operation === o.id ? 'selected' : ''}>${escapeHtml(o.label)}</option>`).join('');
        const slotOpts = Data.ATTRIBUTE_SLOTS.map((s) => `<option value="${s.id}" ${a.slot === s.id ? 'selected' : ''}>${escapeHtml(s.label)}</option>`).join('');
        return `
          <div class="attr-row" data-attr-idx="${idx}">
            <select class="select-input" data-attr-field="id">${attrOpts}</select>
            <input class="num-input" type="number" step="0.05" data-attr-field="amount" value="${escapeHtml(String(a.amount))}" />
            <select class="select-input" data-attr-field="operation">${opOpts}</select>
            <select class="select-input" data-attr-field="slot">${slotOpts}</select>
            <button type="button" class="btn-danger" style="padding:6px 9px;" data-attr-del="${idx}" aria-label="Usuń">✕</button>
          </div>
        `;
      })
      .join('');

    list.querySelectorAll('.attr-row').forEach((row) => {
      const idx = parseInt(row.dataset.attrIdx, 10);
      row.querySelectorAll('[data-attr-field]').forEach((el) => {
        el.addEventListener(el.tagName === 'SELECT' ? 'change' : 'input', () => {
          const f = el.dataset.attrField;
          state.item.attributes[idx][f] = f === 'amount' ? Number(el.value) : el.value;
          updateAll();
        });
      });
    });

    list.querySelectorAll('[data-attr-del]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.item.attributes.splice(parseInt(btn.dataset.attrDel, 10), 1);
        renderAttributesList();
        updateAll();
      });
    });
  }

  /* ------------------------------------------------------------------------
     10. MODUŁ 2: KSIĄŻKI, MODUŁ 3: TABLICZKI, MODUŁ 4: CZAT
     ------------------------------------------------------------------------ */
  function renderBookModule() {
    const bk = state.book;
    if (!bk.pages || !bk.pages.length) bk.pages = [[Engine.createDefaultSegment({ text: '' })]];
    if (ui.activeBookPage >= bk.pages.length) ui.activeBookPage = bk.pages.length - 1;
    if (ui.activeBookPage < 0) ui.activeBookPage = 0;

    $('bookTarget').value = bk.target || '@p';
    $('bookGeneration').value = String(bk.generation || 0);
    $('bookTitle').value = bk.title || '';
    $('bookAuthor').value = bk.author || '';
    $('bookPageCountBadge').textContent = t().pagesShort(bk.pages.length);

    const bar = $('bookPagesBar');
    bar.innerHTML = bk.pages
      .map((_, idx) => `<button type="button" class="book-page-tab ${idx === ui.activeBookPage ? 'active' : ''}" data-book-page="${idx}">${escapeHtml(t().pageLabel)} ${idx + 1}</button>`)
      .join('');

    bar.querySelectorAll('[data-book-page]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ui.activeBookPage = parseInt(btn.dataset.bookPage, 10) || 0;
        ui.rteSegIdx.bookPage = 0;
        renderBookModule();
        updateAll();
      });
    });

    $('btnBookDelPage').disabled = bk.pages.length <= 1;

    renderRichTextEditor({
      key: 'bookPage',
      containerId: 'rteBookPage',
      getSegments: () => state.book.pages[ui.activeBookPage],
      allowClick: true,
      allowHover: true,
      clickScope: 'book',
      multiline: true
    });
  }

  function renderSignModule() {
    const sg = state.sign;
    const ver = Data.getVersion(state.versionId);

    const modeSel = $('signMode');
    modeSel.innerHTML = Data.SIGN_MODES.map((m) => `<option value="${m.id}" ${sg.signMode === m.id ? 'selected' : ''}>${escapeHtml(m.label)}</option>`).join('');

    const modeMeta = Data.SIGN_MODES.find((m) => m.id === sg.signMode) || Data.SIGN_MODES[0];
    $('signTargetWrap').style.display = modeMeta.cmd === 'give' ? 'flex' : 'none';
    $('signCoordsWrap').style.display = modeMeta.cmd === 'setblock' ? 'flex' : 'none';
    $('signTarget').value = sg.target || '@p';
    $('signCoords').value = sg.coords || '~ ~1 ~';
    $('signWaxed').checked = Boolean(sg.waxed);
    $('signGlowingFront').checked = Boolean(sg.glowingFront);
    $('signGlowingBack').checked = Boolean(sg.glowingBack);
    $('signGlowingBackWrap').style.display = ver.doubleSidedSigns ? 'inline-flex' : 'none';

    const woodGrid = $('signWoodGrid');
    woodGrid.innerHTML = Data.SIGN_WOODS.map(
      (w) => `<button type="button" class="wood-chip ${sg.wood === w.id ? 'active' : ''}" data-sign-wood="${w.id}"><span class="wood-swatch" style="background:${w.board};border-color:${w.border};"></span><span>${escapeHtml(w.name)}</span></button>`
    ).join('');
    woodGrid.querySelectorAll('[data-sign-wood]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.sign.wood = btn.dataset.signWood;
        renderSignModule();
        updateAll();
      });
    });

    $('signSideSeg').querySelectorAll('[data-side]').forEach((btn) => btn.classList.toggle('active', btn.dataset.side === ui.activeSignSide));
    $('signLinesTabs').querySelectorAll('[data-line]').forEach((btn) => btn.classList.toggle('active', parseInt(btn.dataset.line, 10) === ui.activeSignLine));

    const sideText = ui.activeSignSide === 'back' ? t().backSide : t().frontSide;
    $('signSideBadge').textContent = `${sideText} • ${t().lineLabel} ${ui.activeSignLine + 1}`;

    renderRichTextEditor({
      key: 'signLine',
      containerId: 'rteSignLine',
      getSegments: () => {
        const arr = ui.activeSignSide === 'back' ? state.sign.backLines : state.sign.frontLines;
        if (!arr[ui.activeSignLine]) arr[ui.activeSignLine] = [];
        return arr[ui.activeSignLine];
      },
      allowClick: true,
      allowHover: false,
      clickScope: 'sign',
      multiline: false
    });
  }

  function renderChatModule() {
    const ch = state.chat;
    $('chatTarget').value = ch.target || '@a';
    $('chatIncludeTimes').checked = Boolean(ch.includeTimes);
    $('chatFadeIn').value = ch.fadeIn ?? 10;
    $('chatStay').value = ch.stay ?? 70;
    $('chatFadeOut').value = ch.fadeOut ?? 20;

    $('chatModeSeg').querySelectorAll('[data-chat-mode]').forEach((btn) => btn.classList.toggle('active', btn.dataset.chatMode === ch.chatMode));

    const isTellraw = ch.chatMode === 'tellraw';
    const isTitle = ch.chatMode === 'title';

    $('chatTimesWrap').style.display = isTitle ? 'flex' : 'none';
    $('chatSubtitleWindow').style.display = isTitle ? 'flex' : 'none';
    $('btnChatInsertButton').style.display = isTellraw ? 'inline-flex' : 'none';

    renderRichTextEditor({
      key: 'chatMain',
      containerId: 'rteChatMain',
      getSegments: () => state.chat.segments,
      allowClick: isTellraw,
      allowHover: isTellraw,
      clickScope: 'chat',
      multiline: false
    });

    if (isTitle) {
      renderRichTextEditor({
        key: 'chatSubtitle',
        containerId: 'rteChatSubtitle',
        getSegments: () => state.chat.subtitleSegments,
        allowClick: false,
        allowHover: false,
        multiline: false
      });
    }
  }

  /* ------------------------------------------------------------------------
     11. PODGLĄDY MINECRAFTA I KOMPILACJA KOMEND
     ------------------------------------------------------------------------ */
  function makeItemShortTag(id) {
    const clean = String(id || 'item').replace(/^minecraft:/, '');
    const words = clean.split('_').filter(Boolean);
    if (words.length === 1) return words[0].slice(0, 4).toUpperCase();
    return words.slice(0, 2).map((w) => w.slice(0, 2)).join('').toUpperCase();
  }

  function renderItemPreview() {
    const it = state.item;
    const activeId = (it.customItemId || it.itemId || 'diamond_sword').replace(/^minecraft:/, '');
    const meta = Data.getItem(activeId);

    const iconEl = $('prevItemIcon');
    iconEl.className = 'mc-item-showcase-tag';
    iconEl.textContent = makeItemShortTag(activeId);
    $('prevItemTint').style.background = meta ? meta.tint : '#38bdf8';
    $('prevItemTint').style.opacity = '0.32';
    $('prevItemGlint').style.display = it.enchants.length > 0 || activeId === 'enchanted_golden_apple' || activeId === 'nether_star' ? 'block' : 'none';
    $('prevItemCount').textContent = it.count > 1 ? String(it.count) : '';

    const hide = it.hideFlags || [];
    const lines = [];

    const hasCustomName = Engine.hasAnyContent(it.nameSegments);
    const defaultNameColor = it.enchants.length > 0 ? '#55ffff' : '#ffffff';
    if (hasCustomName) {
      lines.push(`<div class="mc-tooltip-name">${renderSegmentsHtml(it.nameSegments, { fallbackColor: defaultNameColor })}</div>`);
    } else {
      const displayName = meta ? Data.getItemDisplayName(meta, currentLang) : Data.formatIdToEnglish(activeId);
      lines.push(`<div class="mc-tooltip-name" style="color:${defaultNameColor};">${escapeHtml(displayName)}</div>`);
    }

    if (it.enchants.length > 0 && !hide.includes('enchantments')) {
      it.enchants.forEach((e) => {
        const em = Data.getEnchant(e.id);
        const name = em ? em.name : e.id;
        const lvlTxt = em && em.maxVanilla === 1 && Number(e.level) === 1 ? '' : ` ${Data.toRoman(e.level)}`;
        lines.push(`<div class="mc-tooltip-ench ${em && em.curse ? 'is-curse' : ''}">${escapeHtml(name + lvlTxt)}</div>`);
      });
    }

    (it.loreLines || []).forEach((line) => {
      if (!Engine.hasAnyContent(line)) return;
      lines.push(`<div class="mc-tooltip-lore">${renderSegmentsHtml(line, { fallbackColor: '#aa00aa' })}</div>`);
    });

    if (it.unbreakable && !hide.includes('unbreakable')) {
      lines.push(`<div class="mc-tooltip-unbreakable">${escapeHtml(t().unbreakableText)}</div>`);
    }

    if (it.attributes.length > 0 && !hide.includes('attributes')) {
      const grouped = {};
      it.attributes.forEach((a) => {
        const sl = a.slot || 'mainhand';
        if (!grouped[sl]) grouped[sl] = [];
        grouped[sl].push(a);
      });
      Object.keys(grouped).forEach((slot) => {
        const heading = t().whenInSlot[slot] || t().whenInSlot.any;
        lines.push(`<div class="mc-tooltip-attr-head">${escapeHtml(heading)}</div>`);
        grouped[slot].forEach((a) => {
          const am = Data.ATTRIBUTES.find((x) => x.id === a.id);
          const sign = Number(a.amount) >= 0 ? '+' : '';
          const suffix = a.operation === 'add_value' ? '' : '%';
          const valDisplay = a.operation === 'add_value' ? a.amount : Math.round(Number(a.amount) * 100);
          lines.push(`<div class="mc-tooltip-attr">${sign}${valDisplay}${suffix} ${escapeHtml(am ? am.name : a.id)}</div>`);
        });
      });
    }

    lines.push(`<div class="mc-tooltip-id">minecraft:${escapeHtml(activeId)}</div>`);
    $('prevItemTooltip').innerHTML = lines.join('');
  }

  function renderBookPreview() {
    const bk = state.book;
    const total = bk.pages.length;
    const idx = Math.max(0, Math.min(total - 1, ui.activeBookPage));

    $('prevBookPageNum').textContent = t().pageOf(idx + 1, total);
    const contentEl = $('prevBookContent');
    contentEl.innerHTML = renderSegmentsHtml(bk.pages[idx], {
      fallbackColor: '#1c1610',
      interactive: true,
      emptyHtml: `<span style="color:#8a7659;">(${escapeHtml(t().rte.emptySeg)})</span>`
    });
    $('btnPrevBookPage').disabled = idx <= 0;
    $('btnNextBookPage').disabled = idx >= total - 1;
    $('prevBookHoverTip').classList.remove('visible');
    bindInteractivePreview(contentEl, $('prevBookHoverTip'));
  }

  function renderSignPreview() {
    const sg = state.sign;
    const wood = Data.SIGN_WOODS.find((w) => w.id === sg.wood) || Data.SIGN_WOODS[0];
    const isHanging = sg.signMode.includes('hanging');
    const isWall = sg.signMode.includes('wall');
    const isBack = ui.activeSignSide === 'back';
    const isGlowing = isBack ? sg.glowingBack : sg.glowingFront;
    const linesArr = isBack ? sg.backLines : sg.frontLines;

    const board = $('prevSignBoard');
    board.style.setProperty('--sign-board', wood.board);
    board.style.setProperty('--sign-border', wood.border);
    board.style.setProperty('--sign-text', wood.text);
    board.classList.toggle('is-glowing', Boolean(isGlowing));

    $('prevSignChains').classList.toggle('visible', isHanging);
    $('prevSignPost').classList.toggle('hidden', isHanging || isWall);

    let hasClick = false;
    for (let i = 0; i < 4; i++) {
      const lineEl = $(`prevSignLine${i}`);
      const segs = linesArr[i] || [];
      if (segs.some((s) => s.clickAction === 'run_command' && String(s.clickValue || '').trim())) hasClick = true;
      lineEl.classList.toggle('is-active-line', i === ui.activeSignLine);
      lineEl.innerHTML = renderSegmentsHtml(segs, { fallbackColor: wood.text, interactive: true, emptyHtml: '&nbsp;' });
      bindInteractivePreview(lineEl, $('prevSignHoverTip'));
    }

    const pills = [`<span class="header-stat-pill">${escapeHtml(sg.waxed ? t().waxedBadge : t().unwaxedBadge)}</span>`];
    if (isGlowing) pills.push(`<span class="header-stat-pill">${escapeHtml(t().glowingBadge)}</span>`);
    if (hasClick) pills.push(`<span class="header-stat-pill" style="color:#fde68a;border-color:rgba(251,191,36,0.4);">${escapeHtml(t().clickReadyBadge)}</span>`);
    $('prevSignMetaBar').innerHTML = pills.join('');
  }

  function renderChatPreview() {
    const ch = state.chat;
    const isTellraw = ch.chatMode === 'tellraw';
    const isTitle = ch.chatMode === 'title';
    const isAction = ch.chatMode === 'actionbar';

    $('prevTitleOverlay').style.display = isTitle ? 'flex' : 'none';
    $('prevChatBox').style.display = isTellraw ? 'block' : 'none';
    $('prevActionbar').style.display = isAction ? 'block' : 'none';
    $('prevChatHoverTip').classList.remove('visible');

    if (isTellraw) {
      const box = $('prevChatBox');
      box.innerHTML = renderSegmentsHtml(ch.segments, {
        fallbackColor: '#ffffff',
        interactive: true,
        emptyHtml: `<span style="color:#6b7280;">(${escapeHtml(t().rte.emptySeg)})</span>`
      });
      bindInteractivePreview(box, $('prevChatHoverTip'));
    } else if (isTitle) {
      $('prevTitleMain').innerHTML = renderSegmentsHtml(ch.segments, { fallbackColor: '#ffffff', emptyHtml: '&nbsp;' });
      $('prevTitleSub').innerHTML = renderSegmentsHtml(ch.subtitleSegments, { fallbackColor: '#cccccc', emptyHtml: '' });
    } else if (isAction) {
      $('prevActionbar').innerHTML = renderSegmentsHtml(ch.segments, { fallbackColor: '#ffffff', emptyHtml: '&nbsp;' });
    }
  }

  function updateAll() {
    scheduleSaveState();

    ['item', 'book', 'sign', 'chat'].forEach((m) => {
      const el = $(`preview-${m}`);
      if (el) el.style.display = state.activeModule === m ? (m === 'chat' ? 'block' : 'flex') : 'none';
    });

    const badgeKey = state.activeModule === 'chat' ? state.chat.chatMode : state.activeModule;
    $('previewModeBadge').textContent = t().previewBadges[badgeKey] || badgeKey;

    let compiled;
    if (state.activeModule === 'item') {
      renderItemPreview();
      compiled = Engine.compileItem(state.item, state.versionId, state.serverModeId);
    } else if (state.activeModule === 'book') {
      renderBookPreview();
      compiled = Engine.compileBook(state.book, state.versionId, state.serverModeId);
    } else if (state.activeModule === 'sign') {
      renderSignPreview();
      compiled = Engine.compileSign(state.sign, state.versionId, state.serverModeId);
    } else {
      renderChatPreview();
      compiled = Engine.compileChat(state.chat, state.versionId, state.serverModeId);
    }

    ui.lastCompiled = compiled;
    renderCommandOutput(compiled);
  }

  function renderCommandOutput(compiled) {
    const stats = Engine.getCommandStats(compiled.commands);
    const charBadge = $('outputCharBadge');
    charBadge.textContent = `${stats.maxLength} / ${stats.chatLimit} • ${stats.needsCommandBlock ? t().cmdBlockBadge : t().chatOkBadge}`;
    charBadge.classList.toggle('is-over', stats.needsCommandBlock);

    const codeList = $('outputCodeList');
    codeList.innerHTML = compiled.commands
      .map((cmd, idx) => {
        const multiHeader =
          compiled.commands.length > 1
            ? `<div style="display:flex;align-items:center;justify-content:space-between;font-size:0.72rem;color:var(--text-muted);">
                 <span>${escapeHtml(t().cmdLabel)} #${idx + 1} (${cmd.length} zn.)</span>
                 <button type="button" class="btn-link-subtle" data-copy-single="${idx}">${escapeHtml(t().copyBtn)}</button>
               </div>`
            : '';
        return `<div class="output-code-item">${multiHeader}<div class="output-code" tabindex="0">${escapeHtml(cmd)}</div></div>`;
      })
      .join('');

    codeList.querySelectorAll('[data-copy-single]').forEach((btn) => {
      btn.addEventListener('click', () => copyText(compiled.commands[parseInt(btn.dataset.copySingle, 10)], t().copiedCmd));
    });

    const alerts = [];
    if (stats.needsCommandBlock) alerts.push(`<div class="alert-warn">⚠️ ${escapeHtml(t().chatLimitWarn)}</div>`);
    (compiled.warnings || []).forEach((w) => alerts.push(`<div class="alert-warn">⚠️ ${escapeHtml(w)}</div>`));
    (compiled.notes || []).forEach((n) => alerts.push(`<div class="alert-note">ℹ️ ${escapeHtml(n)}</div>`));
    $('outputAlerts').innerHTML = alerts.join('');
  }

  /* ------------------------------------------------------------------------
     12. GLOBALNY PASEK, PRESETY I TŁO KOSMOSU
     ------------------------------------------------------------------------ */
  function renderGlobalMeta() {
    const ver = Data.getVersion(state.versionId);
    const srv = Data.getServerMode(state.serverModeId);

    $('selectMcVersion').innerHTML = Data.VERSIONS.map((v) => `<option value="${v.id}" ${v.id === state.versionId ? 'selected' : ''}>${escapeHtml(v.label)}</option>`).join('');
    $('selectServerMode').innerHTML = Data.SERVER_MODES.map((m) => `<option value="${m.id}" ${m.id === state.serverModeId ? 'selected' : ''}>${escapeHtml(m.label)}</option>`).join('');

    $('headerVersionPill').textContent = ver.shortLabel;
    $('headerServerPill').textContent = srv.shortLabel;

    $('versionInfoBox').innerHTML = `
      <div><strong>${escapeHtml(t().verInfoFormat)}</strong> ${escapeHtml(ver.shortLabel)}</div>
      <div>${escapeHtml(ver.notes)}</div>
      <div style="padding-top:4px;border-top:1px solid var(--border);"><strong>${escapeHtml(t().verInfoServer)}</strong> ${escapeHtml(srv.shortLabel)}</div>
      <div>${escapeHtml(srv.desc)}</div>
    `;
  }

  function switchModule(modId) {
    if (!['item', 'book', 'sign', 'chat'].includes(modId)) return;
    state.activeModule = modId;
    document.querySelectorAll('.module-btn[data-module]').forEach((btn) => btn.classList.toggle('active', btn.dataset.module === modId));
    document.querySelectorAll('.gen-panel').forEach((p) => p.classList.toggle('active', p.id === `panel-${modId}`));
    renderActiveModuleEditor();
    updateAll();
  }

  function renderActiveModuleEditor() {
    if (state.activeModule === 'item') renderItemModule();
    else if (state.activeModule === 'book') renderBookModule();
    else if (state.activeModule === 'sign') renderSignModule();
    else renderChatModule();
  }

  function renderAllEditors() {
    renderItemModule();
    renderBookModule();
    renderSignModule();
    renderChatModule();
  }

  function renderPresetsModal() {
    const list = loadPresets();
    const wrap = $('presetsList');
    if (!list.length) {
      wrap.innerHTML = `<div style="font-size:0.8rem;color:var(--text-muted);text-align:center;padding:16px 8px;">${escapeHtml(t().presetEmpty)}</div>`;
      return;
    }

    wrap.innerHTML = list
      .map((p, idx) => {
        const modName = t().moduleNames[p.module] || p.module;
        return `
          <div class="preset-item">
            <div class="preset-meta">
              <span class="preset-name">${escapeHtml(p.name)}</span>
              <span class="preset-sub">${escapeHtml(modName)} • ${escapeHtml(p.versionId)} • ${escapeHtml(p.savedAt || '')}</span>
            </div>
            <div style="display:flex;gap:6px;flex-shrink:0;">
              <button type="button" class="btn-outline" data-preset-load="${idx}">${escapeHtml(t().loadBtn)}</button>
              <button type="button" class="btn-danger" data-preset-del="${idx}">${escapeHtml(t().deleteBtn)}</button>
            </div>
          </div>
        `;
      })
      .join('');

    wrap.querySelectorAll('[data-preset-load]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const p = loadPresets()[parseInt(btn.dataset.presetLoad, 10)];
        if (!p) return;
        if (p.versionId && Data.VERSIONS.some((v) => v.id === p.versionId)) state.versionId = p.versionId;
        if (p.serverModeId && Data.SERVER_MODES.some((m) => m.id === p.serverModeId)) state.serverModeId = p.serverModeId;
        state[p.module] = JSON.parse(JSON.stringify(p.data));
        renderGlobalMeta();
        switchModule(p.module);
        closePresetsModal();
        showToast(t().presetLoaded);
      });
    });

    wrap.querySelectorAll('[data-preset-del]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const arr = loadPresets();
        arr.splice(parseInt(btn.dataset.presetDel, 10), 1);
        savePresets(arr);
        renderPresetsModal();
        showToast(t().presetDeleted);
      });
    });
  }

  function openPresetsModal() {
    renderPresetsModal();
    $('modalPresets').classList.add('open');
    $('presetNameInput').focus();
  }

  function closePresetsModal() {
    $('modalPresets').classList.remove('open');
  }

  function saveCurrentAsPreset() {
    const rawName = $('presetNameInput').value.trim();
    const mod = state.activeModule;
    const now = new Date();
    const dateStr = `${String(now.getDate()).padStart(2, '0')}.${String(now.getMonth() + 1).padStart(2, '0')}.${now.getFullYear()}`;
    const name = rawName || `${t().presetDefaultName} (${t().moduleNames[mod]})`;

    const arr = loadPresets();
    arr.unshift({
      name,
      module: mod,
      versionId: state.versionId,
      serverModeId: state.serverModeId,
      savedAt: dateStr,
      data: JSON.parse(JSON.stringify(state[mod]))
    });
    if (arr.length > 40) arr.length = 40;
    savePresets(arr);
    $('presetNameInput').value = '';
    renderPresetsModal();
    showToast(t().presetSaved);
  }

  function initSpaceCanvas() {
    const canvas = $('spaceCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduceMotion =
      document.documentElement.classList.contains('anim-off') ||
      (global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches);

    let stars = [];
    let w = 0;
    let h = 0;
    let rafId = null;

    function resize() {
      const dpr = Math.min(global.devicePixelRatio || 1, 2);
      w = global.innerWidth;
      h = global.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(130, Math.max(45, Math.floor((w * h) / 15000)));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.35 + 0.35,
        a: Math.random() * 0.65 + 0.15,
        da: (Math.random() - 0.5) * 0.009,
        vy: Math.random() * 0.08 + 0.02
      }));
      drawFrame(false);
    }

    function drawFrame(animate) {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        if (animate) {
          s.a += s.da;
          if (s.a < 0.12 || s.a > 0.85) s.da *= -1;
          s.y -= s.vy;
          if (s.y < -2) { s.y = h + 2; s.x = Math.random() * w; }
        }
        ctx.fillStyle = `rgba(226, 232, 240, ${s.a.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      if (animate && !document.hidden && !document.documentElement.classList.contains('anim-off')) {
        rafId = global.requestAnimationFrame(() => drawFrame(true));
      }
    }

    resize();
    global.addEventListener('resize', resize);
    if (!reduceMotion) {
      rafId = global.requestAnimationFrame(() => drawFrame(true));
      document.addEventListener('visibilitychange', () => {
        if (document.hidden && rafId) { global.cancelAnimationFrame(rafId); rafId = null; }
        else if (!document.hidden && !rafId) { rafId = global.requestAnimationFrame(() => drawFrame(true)); }
      });
    }
  }

  /* ------------------------------------------------------------------------
     13. PODPIĘCIE ZDARZEŃ INTERFEJSU (w tym delegacja na liście 650+ itemów)
     ------------------------------------------------------------------------ */
  function bindEvents() {
    $('selectMcVersion').addEventListener('change', (e) => {
      state.versionId = e.target.value;
      renderGlobalMeta();
      if (state.activeModule === 'sign') renderSignModule();
      updateAll();
    });

    $('selectServerMode').addEventListener('change', (e) => {
      state.serverModeId = e.target.value;
      renderGlobalMeta();
      updateAll();
    });

    document.querySelectorAll('.lang-btn[data-lang]').forEach((btn) => {
      btn.addEventListener('click', () => applyLanguage(btn.dataset.lang, true));
    });

    document.querySelectorAll('.module-btn[data-module]').forEach((btn) => {
      btn.addEventListener('click', () => switchModule(btn.dataset.module));
    });

    // Delegacja kliknięć w liście przedmiotów (błyskawiczne działanie dla 650+ pozycji)
    $('itemInvGrid').addEventListener('click', (e) => {
      const customBtn = e.target.closest('[data-use-custom-id]');
      if (customBtn) {
        const cid = customBtn.dataset.useCustomId;
        state.item.customItemId = cid;
        $('itemCustomId').value = cid;
        $('itemSelectedBadge').textContent = cid;
        $('itemHeadWrap').style.display = cid === 'player_head' ? 'flex' : 'none';
        renderItemGrid();
        renderEnchantList();
        updateAll();
        showToast(t().customIdApplied(cid));
        return;
      }
      const row = e.target.closest('[data-pick-item]');
      if (!row) return;
      state.item.itemId = row.dataset.pickItem;
      state.item.customItemId = '';
      $('itemCustomId').value = '';
      $('itemSelectedBadge').textContent = state.item.itemId;
      $('itemHeadWrap').style.display = state.item.itemId === 'player_head' ? 'flex' : 'none';
      renderItemGrid();
      renderEnchantList();
      updateAll();
    });

    // --- ITEM ---
    $('itemTarget').addEventListener('input', (e) => { state.item.target = e.target.value; updateAll(); });
    $('itemCount').addEventListener('input', (e) => { state.item.count = Math.max(1, parseInt(e.target.value, 10) || 1); updateAll(); });
    $('itemCustomId').addEventListener('input', (e) => {
      state.item.customItemId = e.target.value.trim();
      const activeId = (state.item.customItemId || state.item.itemId).replace(/^minecraft:/, '');
      $('itemSelectedBadge').textContent = activeId;
      $('itemHeadWrap').style.display = activeId === 'player_head' ? 'flex' : 'none';
      renderItemGrid();
      renderEnchantList();
      updateAll();
    });
    $('itemHeadOwner').addEventListener('input', (e) => { state.item.headOwner = e.target.value; updateAll(); });
    $('itemSearch').addEventListener('input', (e) => { ui.itemSearch = e.target.value; renderItemGrid(); });
    $('itemUnbreakable').addEventListener('change', (e) => { state.item.unbreakable = e.target.checked; updateAll(); });
    $('itemCustomModelData').addEventListener('input', (e) => { state.item.customModelData = e.target.value; updateAll(); });

    $('btnAddLoreLine').addEventListener('click', () => {
      state.item.loreLines.push([Engine.createDefaultSegment({ text: '', colorMode: 'mc', color: 'gray' })]);
      ui.activeLoreIdx = state.item.loreLines.length - 1;
      ui.rteSegIdx.itemLore = 0;
      renderItemLoreSection();
      updateAll();
    });

    $('enchantSearch').addEventListener('input', (e) => { ui.enchantSearch = e.target.value; renderEnchantList(); });
    $('enchantFilterSeg').querySelectorAll('[data-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ui.enchantFilter = btn.dataset.filter;
        $('enchantFilterSeg').querySelectorAll('[data-filter]').forEach((b) => b.classList.toggle('active', b === btn));
        renderEnchantList();
      });
    });
    $('btnClearEnchants').addEventListener('click', () => {
      state.item.enchants = [];
      renderEnchantList();
      updateAll();
    });

    $('btnAddAttr').addEventListener('click', () => {
      state.item.attributes.push({ id: 'attack_damage', amount: 10, operation: 'add_value', slot: 'mainhand' });
      renderAttributesList();
      updateAll();
    });

    // --- BOOK ---
    $('bookTarget').addEventListener('input', (e) => { state.book.target = e.target.value; updateAll(); });
    $('bookGeneration').addEventListener('change', (e) => { state.book.generation = parseInt(e.target.value, 10) || 0; updateAll(); });
    $('bookTitle').addEventListener('input', (e) => { state.book.title = e.target.value; updateAll(); });
    $('bookAuthor').addEventListener('input', (e) => { state.book.author = e.target.value; updateAll(); });

    $('btnBookAddPage').addEventListener('click', () => {
      state.book.pages.push([Engine.createDefaultSegment({ text: '', colorMode: 'mc', color: 'black' })]);
      ui.activeBookPage = state.book.pages.length - 1;
      ui.rteSegIdx.bookPage = 0;
      renderBookModule();
      updateAll();
    });
    $('btnBookDupPage').addEventListener('click', () => {
      state.book.pages.splice(ui.activeBookPage + 1, 0, JSON.parse(JSON.stringify(state.book.pages[ui.activeBookPage])));
      ui.activeBookPage++;
      ui.rteSegIdx.bookPage = 0;
      renderBookModule();
      updateAll();
    });
    $('btnBookDelPage').addEventListener('click', () => {
      if (state.book.pages.length <= 1) return;
      state.book.pages.splice(ui.activeBookPage, 1);
      ui.activeBookPage = Math.max(0, ui.activeBookPage - 1);
      ui.rteSegIdx.bookPage = 0;
      renderBookModule();
      updateAll();
    });
    $('btnBookInsertNewline').addEventListener('click', () => {
      const page = state.book.pages[ui.activeBookPage];
      page.push(Engine.createDefaultSegment({ text: '\n', colorMode: 'none' }));
      ui.rteSegIdx.bookPage = page.length - 1;
      renderBookModule();
      updateAll();
    });
    $('btnBookInsertButton').addEventListener('click', () => {
      const page = state.book.pages[ui.activeBookPage];
      page.push(
        Engine.createDefaultSegment({
          text: `${t().btnInsertSampleText}\n`,
          colorMode: 'mc',
          color: 'dark_green',
          bold: true,
          underlined: true,
          clickAction: 'run_command',
          clickValue: '/say Kliknięto guzik w książce!',
          hoverAction: 'show_text',
          hoverText: t().btnInsertSampleHover,
          hoverColor: 'green'
        })
      );
      ui.rteSegIdx.bookPage = page.length - 1;
      renderBookModule();
      updateAll();
    });
    $('btnPrevBookPage').addEventListener('click', () => {
      if (ui.activeBookPage <= 0) return;
      ui.activeBookPage--;
      ui.rteSegIdx.bookPage = 0;
      renderBookModule();
      updateAll();
    });
    $('btnNextBookPage').addEventListener('click', () => {
      if (ui.activeBookPage >= state.book.pages.length - 1) return;
      ui.activeBookPage++;
      ui.rteSegIdx.bookPage = 0;
      renderBookModule();
      updateAll();
    });

    // --- SIGN ---
    $('signMode').addEventListener('change', (e) => { state.sign.signMode = e.target.value; renderSignModule(); updateAll(); });
    $('signTarget').addEventListener('input', (e) => { state.sign.target = e.target.value; updateAll(); });
    $('signCoords').addEventListener('input', (e) => { state.sign.coords = e.target.value; updateAll(); });
    $('signWaxed').addEventListener('change', (e) => { state.sign.waxed = e.target.checked; updateAll(); });
    $('signGlowingFront').addEventListener('change', (e) => { state.sign.glowingFront = e.target.checked; updateAll(); });
    $('signGlowingBack').addEventListener('change', (e) => { state.sign.glowingBack = e.target.checked; updateAll(); });

    $('signSideSeg').querySelectorAll('[data-side]').forEach((btn) => {
      btn.addEventListener('click', () => { ui.activeSignSide = btn.dataset.side; ui.rteSegIdx.signLine = 0; renderSignModule(); updateAll(); });
    });
    $('signLinesTabs').querySelectorAll('[data-line]').forEach((btn) => {
      btn.addEventListener('click', () => { ui.activeSignLine = parseInt(btn.dataset.line, 10) || 0; ui.rteSegIdx.signLine = 0; renderSignModule(); updateAll(); });
    });
    for (let i = 0; i < 4; i++) {
      const lineEl = $(`prevSignLine${i}`);
      if (lineEl) lineEl.addEventListener('click', () => { ui.activeSignLine = i; ui.rteSegIdx.signLine = 0; renderSignModule(); updateAll(); });
    }

    // --- CHAT / TITLE ---
    $('chatTarget').addEventListener('input', (e) => { state.chat.target = e.target.value; updateAll(); });
    $('chatIncludeTimes').addEventListener('change', (e) => { state.chat.includeTimes = e.target.checked; updateAll(); });
    $('chatFadeIn').addEventListener('input', (e) => { state.chat.fadeIn = Math.max(0, parseInt(e.target.value, 10) || 0); updateAll(); });
    $('chatStay').addEventListener('input', (e) => { state.chat.stay = Math.max(0, parseInt(e.target.value, 10) || 0); updateAll(); });
    $('chatFadeOut').addEventListener('input', (e) => { state.chat.fadeOut = Math.max(0, parseInt(e.target.value, 10) || 0); updateAll(); });

    $('chatModeSeg').querySelectorAll('[data-chat-mode]').forEach((btn) => {
      btn.addEventListener('click', () => { state.chat.chatMode = btn.dataset.chatMode; ui.rteSegIdx.chatMain = 0; renderChatModule(); updateAll(); });
    });

    $('btnChatInsertButton').addEventListener('click', () => {
      state.chat.segments.push(
        Engine.createDefaultSegment({
          text: ` ${t().btnInsertSampleText}`,
          colorMode: 'mc',
          color: 'green',
          bold: true,
          underlined: true,
          clickAction: 'run_command',
          clickValue: '/spawn',
          hoverAction: 'show_text',
          hoverText: t().btnInsertSampleHover,
          hoverColor: 'green'
        })
      );
      ui.rteSegIdx.chatMain = state.chat.segments.length - 1;
      renderChatModule();
      updateAll();
    });

    // --- KOMENDY I PRESETY ---
    $('btnCopyAllCommands').addEventListener('click', () => {
      const cmds = ui.lastCompiled.commands || [];
      if (!cmds.length) return;
      copyText(cmds.join('\n'), cmds.length > 1 ? t().copiedAll : t().copiedCmd);
    });
    $('btnCopyCmdBlock').addEventListener('click', () => copyText(Engine.getCommandBlockGive(state.serverModeId), t().copiedCmdBlock));
    $('btnOpenPresets').addEventListener('click', openPresetsModal);
    $('btnQuickSavePreset').addEventListener('click', openPresetsModal);
    $('btnClosePresets').addEventListener('click', closePresetsModal);
    $('btnSavePresetConfirm').addEventListener('click', saveCurrentAsPreset);
    $('presetNameInput').addEventListener('keydown', (e) => { if (e.key === 'Enter') saveCurrentAsPreset(); });
    $('modalPresets').addEventListener('click', (e) => { if (e.target === $('modalPresets')) closePresetsModal(); });

    $('btnResetModule').addEventListener('click', () => {
      if (state.activeModule === 'item') { state.item = createDefaultItemState(); ui.activeLoreIdx = 0; }
      else if (state.activeModule === 'book') { state.book = createDefaultBookState(); ui.activeBookPage = 0; }
      else if (state.activeModule === 'sign') { state.sign = createDefaultSignState(); ui.activeSignSide = 'front'; ui.activeSignLine = 0; }
      else { state.chat = createDefaultChatState(); }
      Object.keys(ui.rteSegIdx).forEach((k) => { ui.rteSegIdx[k] = 0; });
      renderActiveModuleEditor();
      updateAll();
      showToast(t().moduleReset);
    });

    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closePresetsModal(); });
  }

  /* ------------------------------------------------------------------------
     14. START APLIKACJI
     ------------------------------------------------------------------------ */
  function init() {
    injectItemListStyles();
    initSpaceCanvas();
    bindEvents();
    applyLanguage(currentLang, false);
    renderGlobalMeta();
    switchModule(state.activeModule);
    global.__MECEPY_MC_READY__ = true;
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window);
