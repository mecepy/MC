/* ==========================================================================
   MECEPY — Studio Komend Minecraft (Etap 2: Silnik kompilacji komend)
   Plik: mc-engine.js
   Wymaga: mc-data.js (window.MecepyMCData)
   Eksport globalny: window.MecepyMCEngine
   ========================================================================== */
(function (global) {
  'use strict';

  const CHAT_CHAR_LIMIT = 256;

  // Mapowanie nazw atrybutów z 1.13+ na camelCase używane w 1.8–1.12.2
  const LEGACY_112_ATTR_MAP = {
    attack_damage: 'generic.attackDamage',
    attack_speed: 'generic.attackSpeed',
    max_health: 'generic.maxHealth',
    armor: 'generic.armor',
    armor_toughness: 'generic.armorToughness',
    knockback_resistance: 'generic.knockbackResistance',
    movement_speed: 'generic.movementSpeed',
    luck: 'generic.luck'
  };

  function getData() {
    return global.MecepyMCData;
  }

  /* ------------------------------------------------------------------------
     1. TYPY POMOCNICZE SNBT (Byte, Short, Float, IntArray, Raw)
     ------------------------------------------------------------------------ */
  function nbtByte(val) {
    return { __nbtType: 'byte', value: val ? 1 : 0 };
  }
  function nbtShort(val) {
    return { __nbtType: 'short', value: Math.max(-32768, Math.min(32767, Math.trunc(Number(val) || 0))) };
  }
  function nbtFloat(val) {
    const num = Number(val);
    return { __nbtType: 'float', value: Number.isFinite(num) ? num : 0 };
  }
  function nbtIntArray(arr) {
    return { __nbtType: 'intArray', value: arr.map((n) => Math.trunc(Number(n) || 0)) };
  }

  function escapeDoubleQuoted(str) {
    return String(str)
      .replace(/\\/g, '\\\\')
      .replace(/"/g, '\\"')
      .replace(/\n/g, '\\n')
      .replace(/\r/g, '')
      .replace(/\t/g, '\\t');
  }

  function escapeSingleQuoted(str) {
    return String(str)
      .replace(/\\/g, '\\\\')
      .replace(/'/g, "\\'")
      .replace(/\n/g, '\\n')
      .replace(/\r/g, '');
  }

  function formatSnbtKey(key) {
    if (/^[a-zA-Z0-9_.\-+]+$/.test(key)) return key;
    return `"${escapeDoubleQuoted(key)}"`;
  }

  function serializeSNBT(val) {
    if (val === null || val === undefined) return '""';
    if (typeof val === 'boolean') return val ? 'true' : 'false';
    if (typeof val === 'number') {
      if (!Number.isFinite(val)) return '0';
      return String(val);
    }
    if (typeof val === 'string') {
      return `"${escapeDoubleQuoted(val)}"`;
    }
    if (Array.isArray(val)) {
      return '[' + val.map((item) => serializeSNBT(item)).join(',') + ']';
    }
    if (typeof val === 'object') {
      if (val.__nbtType === 'byte') return `${val.value}b`;
      if (val.__nbtType === 'short') return `${val.value}s`;
      if (val.__nbtType === 'float') {
        const s = String(val.value);
        return s.includes('.') ? `${s}f` : `${s}.0f`;
      }
      if (val.__nbtType === 'intArray') {
        return `[I;${val.value.join(',')}]`;
      }
      const entries = Object.keys(val)
        .filter((k) => val[k] !== undefined)
        .map((k) => `${formatSnbtKey(k)}:${serializeSNBT(val[k])}`);
      return `{${entries.join(',')}}`;
    }
    return '""';
  }

  /* ------------------------------------------------------------------------
     2. NARZĘDZIA KOLORÓW (HEX, GRADIENTY, MAPOWANIE NA 16 KOLORÓW MC)
     ------------------------------------------------------------------------ */
  function normalizeHex(hex) {
    const clean = String(hex || '').trim().replace(/^#/, '');
    if (/^[0-9a-fA-F]{6}$/.test(clean)) return '#' + clean.toLowerCase();
    if (/^[0-9a-fA-F]{3}$/.test(clean)) {
      return '#' + clean.split('').map((c) => c + c).join('').toLowerCase();
    }
    return '#ffffff';
  }

  function hexToRgb(hex) {
    const h = normalizeHex(hex).slice(1);
    return {
      r: parseInt(h.slice(0, 2), 16),
      g: parseInt(h.slice(2, 4), 16),
      b: parseInt(h.slice(4, 6), 16)
    };
  }

  function rgbToHex(r, g, b) {
    const clamp = (n) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, '0');
    return `#${clamp(r)}${clamp(g)}${clamp(b)}`;
  }

  function interpolateHex(hex1, hex2, t) {
    const a = hexToRgb(hex1);
    const b = hexToRgb(hex2);
    const k = Math.max(0, Math.min(1, t));
    return rgbToHex(
      a.r + (b.r - a.r) * k,
      a.g + (b.g - a.g) * k,
      a.b + (b.b - a.b) * k
    );
  }

  function hexToNearestMcColor(hex) {
    const data = getData();
    const target = hexToRgb(hex);
    let best = data.MC_COLORS[15]; // white
    let bestDist = Infinity;
    for (let i = 0; i < data.MC_COLORS.length; i++) {
      const c = data.MC_COLORS[i];
      const rgb = hexToRgb(c.hex);
      const dist =
        (target.r - rgb.r) * (target.r - rgb.r) * 0.299 +
        (target.g - rgb.g) * (target.g - rgb.g) * 0.587 +
        (target.b - rgb.b) * (target.b - rgb.b) * 0.114;
      if (dist < bestDist) {
        bestDist = dist;
        best = c;
      }
    }
    return best;
  }

  function resolveColorForVersion(colorMode, colorValue, supportsHex) {
    const data = getData();
    if (colorMode === 'none' || !colorValue) return null;
    if (colorMode === 'mc') {
      const found = data.getColor(colorValue);
      return found ? found.id : 'white';
    }
    if (colorMode === 'hex') {
      const hex = normalizeHex(colorValue);
      if (supportsHex) return hex;
      return hexToNearestMcColor(hex).id;
    }
    return null;
  }

  function colorToCssHex(colorMode, colorValue) {
    const data = getData();
    if (colorMode === 'mc') {
      const found = data.getColor(colorValue);
      return found ? found.hex : '#ffffff';
    }
    if (colorMode === 'hex') return normalizeHex(colorValue);
    return null;
  }

  /* ------------------------------------------------------------------------
     3. NORMALIZACJA I ROZWIJANIE SEGMENTÓW TEKSTU (WSPÓLNE DLA SILNIKA I PODGLĄDU)
     ------------------------------------------------------------------------ */
  function createDefaultSegment(overrides) {
    return Object.assign(
      {
        type: 'text',           // 'text' | 'selector' | 'score' | 'keybind' | 'translate'
        text: '',
        selector: '@p',
        scoreName: '@p',
        scoreObjective: 'punkty',
        keybind: 'key.jump',
        translate: 'item.minecraft.diamond_sword',
        colorMode: 'mc',        // 'none' | 'mc' | 'hex' | 'gradient'
        color: 'white',
        hex: '#38bdf8',
        gradientFrom: '#38bdf8',
        gradientTo: '#c084fc',
        bold: false,
        italic: false,
        underlined: false,
        strikethrough: false,
        obfuscated: false,
        clickAction: 'none',    // 'none' | 'run_command' | 'suggest_command' | 'open_url' | 'copy_to_clipboard' | 'change_page'
        clickValue: '',
        hoverAction: 'none',    // 'none' | 'show_text' | 'show_item' | 'show_entity'
        hoverText: '',
        hoverColor: 'gray',
        hoverItemId: 'diamond_sword',
        hoverEntityType: 'minecraft:player',
        hoverEntityName: 'Gracz'
      },
      overrides || {}
    );
  }

  /**
   * Rozwija segmenty z gradientem na pojedyncze znaki, zwracając płaską listę
   * z obliczonym kolorem pod wybraną wersję oraz kolorem CSS do podglądu na żywo.
   */
  function expandSegments(segments, supportsHex) {
    const result = [];
    const list = Array.isArray(segments) ? segments : [];

    for (let i = 0; i < list.length; i++) {
      const seg = createDefaultSegment(list[i]);

      if (seg.type === 'text' && seg.colorMode === 'gradient') {
        const chars = Array.from(seg.text || '');
        if (chars.length === 0) continue;

        const nonSpaceIndices = [];
        for (let c = 0; c < chars.length; c++) {
          if (chars[c] !== ' ' && chars[c] !== '\n') nonSpaceIndices.push(c);
        }
        const denom = Math.max(1, nonSpaceIndices.length - 1);
        let stepCounter = 0;

        for (let c = 0; c < chars.length; c++) {
          const ch = chars[c];
          const t = (ch === ' ' || ch === '\n')
            ? (stepCounter / denom)
            : (stepCounter++ / denom);
          const hex = interpolateHex(seg.gradientFrom, seg.gradientTo, t);
          const mcCol = supportsHex ? hex : hexToNearestMcColor(hex).id;
          const previewHex = supportsHex ? hex : hexToNearestMcColor(hex).hex;

          result.push(
            Object.assign({}, seg, {
              text: ch,
              colorMode: supportsHex ? 'hex' : 'mc',
              resolvedColor: mcCol,
              previewHex
            })
          );
        }
      } else {
        const resolvedColor = resolveColorForVersion(
          seg.colorMode,
          seg.colorMode === 'hex' ? seg.hex : seg.color,
          supportsHex
        );
        let previewHex = null;
        if (seg.colorMode === 'mc') previewHex = colorToCssHex('mc', seg.color);
        else if (seg.colorMode === 'hex') {
          previewHex = supportsHex ? normalizeHex(seg.hex) : hexToNearestMcColor(seg.hex).hex;
        }
        result.push(
          Object.assign({}, seg, {
            resolvedColor,
            previewHex
          })
        );
      }
    }

    return result;
  }

  function segmentsToPlainText(segments) {
    return (Array.isArray(segments) ? segments : [])
      .map((s) => {
        if (!s) return '';
        if (s.type === 'selector') return s.selector || '@p';
        if (s.type === 'score') return `[${s.scoreObjective || 'wynik'}]`;
        if (s.type === 'keybind') return `[${s.keybind || 'key.jump'}]`;
        if (s.type === 'translate') return s.translate || '';
        return s.text || '';
      })
      .join('');
  }

  function hasAnyContent(segments) {
    return (Array.isArray(segments) ? segments : []).some((s) => {
      if (!s) return false;
      if (s.type === 'text') return String(s.text || '').length > 0;
      return true;
    });
  }

  /* ------------------------------------------------------------------------
     4. KONWERSJA NA KODY LEGACY (§ DLA 1.12 ORAZ & / &#HEX DLA ESSENTIALSX)
     ------------------------------------------------------------------------ */
  function segmentsToLegacyString(segments, prefixChar, supportsHex) {
    const data = getData();
    const p = prefixChar || '§';
    const expanded = expandSegments(segments, supportsHex);
    let out = '';

    for (let i = 0; i < expanded.length; i++) {
      const seg = expanded[i];
      const textVal = seg.type === 'text' ? seg.text : segmentsToPlainText([seg]);
      if (!textVal) continue;

      if (seg.resolvedColor) {
        if (seg.resolvedColor.startsWith('#')) {
          if (p === '&') {
            out += `&${seg.resolvedColor}`;
          } else {
            // 1.16+ §x§R§R§G§G§B§B
            const hexChars = seg.resolvedColor.slice(1).split('');
            out += `${p}x` + hexChars.map((ch) => `${p}${ch}`).join('');
          }
        } else {
          const colObj = data.getColor(seg.resolvedColor);
          if (colObj) out += `${p}${colObj.code}`;
        }
      }
      if (seg.bold) out += `${p}l`;
      if (seg.italic) out += `${p}o`;
      if (seg.underlined) out += `${p}n`;
      if (seg.strikethrough) out += `${p}m`;
      if (seg.obfuscated) out += `${p}k`;

      out += textVal;
    }

    return out;
  }

  /* ------------------------------------------------------------------------
     5. BUDOWANIE AST KOMPONENTU TEKSTOWEGO POD KONKRETNĄ WERSJĘ GRY
     ------------------------------------------------------------------------ */
  function buildClickEventObj(seg, ver, allowedScope, warnings) {
    if (!seg.clickAction || seg.clickAction === 'none') return null;
    const val = String(seg.clickValue || '').trim();
    if (!val) return null;

    if (allowedScope === 'sign' && seg.clickAction !== 'run_command') {
      warnings.push('Tabliczki w Minecraft Java obsługują po kliknięciu wyłącznie akcję „Uruchom komendę” (run_command).');
      return null;
    }
    if (seg.clickAction === 'copy_to_clipboard' && (ver.id === '1.12' || ver.id === '1.13')) {
      warnings.push('Akcja „Kopiuj do schowka” (copy_to_clipboard) została dodana dopiero w Minecraft 1.15+.');
    }

    if (ver.snakeCaseEvents) {
      // 1.21.5+ (snake_case, pola: command / url / page / value)
      if (seg.clickAction === 'run_command') {
        return { action: 'run_command', command: val };
      }
      if (seg.clickAction === 'suggest_command') {
        return { action: 'suggest_command', command: val };
      }
      if (seg.clickAction === 'open_url') {
        const safeUrl = /^https?:\/\//i.test(val) ? val : `https://${val}`;
        return { action: 'open_url', url: safeUrl };
      }
      if (seg.clickAction === 'change_page') {
        const pageNum = Math.max(1, parseInt(val, 10) || 1);
        return { action: 'change_page', page: pageNum };
      }
      if (seg.clickAction === 'copy_to_clipboard') {
        return { action: 'copy_to_clipboard', value: val };
      }
      return null;
    }

    // 1.8 – 1.21.4 (camelCase, pole value zawsze string)
    let outVal = val;
    if (seg.clickAction === 'open_url' && !/^https?:\/\//i.test(outVal)) {
      outVal = `https://${outVal}`;
    }
    if (seg.clickAction === 'change_page') {
      outVal = String(Math.max(1, parseInt(val, 10) || 1));
    }
    return { action: seg.clickAction, value: outVal };
  }

  function buildHoverEventObj(seg, ver, allowHover, warnings) {
    if (!allowHover || !seg.hoverAction || seg.hoverAction === 'none') return null;

    if (seg.hoverAction === 'show_text') {
      const txt = String(seg.hoverText || '');
      if (!txt) return null;
      const textObj = { text: txt };
      if (seg.hoverColor && seg.hoverColor !== 'none') {
        textObj.color = seg.hoverColor;
      }

      if (ver.snakeCaseEvents) {
        // 1.21.5+ (25w03a+): {action:"show_text", value:...}
        return { action: 'show_text', value: textObj };
      }
      if (ver.id === '1.12' || ver.id === '1.13') {
        return { action: 'show_text', value: textObj };
      }
      // 1.16 – 1.21.4
      return { action: 'show_text', contents: textObj };
    }

    if (seg.hoverAction === 'show_item') {
      const cleanId = String(seg.hoverItemId || 'diamond_sword').trim().replace(/^minecraft:/, '');
      const fullId = `minecraft:${cleanId || 'diamond_sword'}`;

      if (ver.snakeCaseEvents) {
        // 1.21.5+: pola spłaszczone bezpośrednio w hover_event
        return { action: 'show_item', id: fullId };
      }
      if (ver.id === '1.12' || ver.id === '1.13') {
        return { action: 'show_item', value: `{id:"${fullId}",Count:1b}` };
      }
      return { action: 'show_item', contents: { id: fullId, count: 1 } };
    }

    if (seg.hoverAction === 'show_entity') {
      const entType = String(seg.hoverEntityType || 'minecraft:player').trim();
      const entName = String(seg.hoverEntityName || 'Gracz').trim();
      const fixedUuidStr = '00000000-0000-0000-0000-000000000001';
      const fixedUuidArr = nbtIntArray([0, 0, 0, 1]);

      if (ver.snakeCaseEvents) {
        // 1.21.5+: spłaszczone, type -> id, id -> uuid
        return {
          action: 'show_entity',
          id: entType,
          uuid: fixedUuidArr,
          name: { text: entName }
        };
      }
      if (ver.id === '1.12' || ver.id === '1.13') {
        return {
          action: 'show_entity',
          value: `{type:"${escapeDoubleQuoted(entType)}",id:"${fixedUuidStr}",name:"${escapeDoubleQuoted(entName)}"}`
        };
      }
      return {
        action: 'show_entity',
        contents: {
          type: entType,
          id: fixedUuidStr,
          name: { text: entName }
        }
      };
    }

    return null;
  }

  function buildSingleSegmentAST(seg, ver, options, warnings) {
    const obj = {};
    const type = seg.type || 'text';

    if (type === 'selector') {
      obj.selector = String(seg.selector || '@p').trim() || '@p';
    } else if (type === 'score') {
      obj.score = {
        name: String(seg.scoreName || '@p').trim() || '@p',
        objective: String(seg.scoreObjective || 'punkty').trim() || 'punkty'
      };
    } else if (type === 'keybind') {
      obj.keybind = String(seg.keybind || 'key.jump').trim() || 'key.jump';
    } else if (type === 'translate') {
      obj.translate = String(seg.translate || 'item.minecraft.diamond_sword').trim();
    } else {
      obj.text = seg.text !== undefined ? String(seg.text) : '';
    }

    if (seg.resolvedColor) obj.color = seg.resolvedColor;
    if (seg.bold) obj.bold = true;
    if (seg.italic) obj.italic = true;
    else if (options && options.forceNoItalicSingle) obj.italic = false;
    if (seg.underlined) obj.underlined = true;
    if (seg.strikethrough) obj.strikethrough = true;
    if (seg.obfuscated) obj.obfuscated = true;

    if (options && options.allowClick) {
      const clickObj = buildClickEventObj(seg, ver, options.scope, warnings);
      if (clickObj) {
        obj[ver.snakeCaseEvents ? 'click_event' : 'clickEvent'] = clickObj;
      }
    }

    if (options && options.allowHover) {
      const hoverObj = buildHoverEventObj(seg, ver, true, warnings);
      if (hoverObj) {
        obj[ver.snakeCaseEvents ? 'hover_event' : 'hoverEvent'] = hoverObj;
      }
    }

    return obj;
  }

  function compileSegmentsToAST(segments, ver, options, warnings) {
    const opts = options || {};
    const expanded = expandSegments(segments, ver.supportsHex);
    if (expanded.length === 0) {
      return opts.forceNoItalic ? { text: '', italic: false } : { text: '' };
    }

    if (expanded.length === 1) {
      return buildSingleSegmentAST(
        expanded[0],
        ver,
        Object.assign({}, opts, { forceNoItalicSingle: Boolean(opts.forceNoItalic) }),
        warnings
      );
    }

    // Wiele segmentów: wspólny kontener z italic:false (dla itemów/lore), żeby żaden fragment nie dziedziczył kursywy
    const children = expanded.map((seg) =>
      buildSingleSegmentAST(seg, ver, Object.assign({}, opts, { forceNoItalicSingle: false }), warnings)
    );

    const root = { text: '' };
    if (opts.forceNoItalic) root.italic = false;
    root.extra = children;
    return root;
  }

  /**
   * Serializuje komponent tekstowy do odpowiedniego formatu:
   * - dla 1.21.5+ (snbtTextComponents=true): natywne SNBT (np. {text:"Test",color:"gold"})
   * - dla starszych wersji: JSON lub JSON zapakowany w string SNBT ('{"text":"Test"}')
   */
  function formatComponentForContext(ast, ver, context) {
    // context: 'command_arg' (/tellraw, /title) | 'item_component' (custom_name/lore/book page) | 'nbt_json_string' (1.13–1.21.4 NBT/JSON string)
    if (ver.snbtTextComponents) {
      return serializeSNBT(ast);
    }
    const json = JSON.stringify(ast);
    if (context === 'command_arg') {
      return json;
    }
    if (ver.id === '1.12') {
      // 1.8–1.12.2 wymaga podwójnego cudzysłowu z escapowaniem
      return `"${escapeDoubleQuoted(json)}"`;
    }
    // 1.13–1.21.4 bezpieczny string w pojedynczych cudzysłowach
    return `'${escapeSingleQuoted(json)}'`;
  }

  /* ------------------------------------------------------------------------
     6. PREFIKS KOMENDY I ZARZĄDZANIE TRYBEM SERWERA
     ------------------------------------------------------------------------ */
  function getCommandPrefix(serverModeId, commandName, allowNativeEssentials) {
    if (serverModeId === 'plugin_safe') {
      return `/minecraft:${commandName}`;
    }
    if (serverModeId === 'essentials') {
      if (allowNativeEssentials) return `/essentials:${commandName}`;
      return `/minecraft:${commandName}`;
    }
    return `/${commandName}`;
  }

  function sanitizeTarget(target) {
    const t = String(target || '@p').trim();
    return t || '@p';
  }

  function sanitizeItemId(id) {
    const clean = String(id || 'diamond_sword').trim().toLowerCase().replace(/^minecraft:/, '').replace(/[^a-z0-9_]/g, '');
    return clean || 'diamond_sword';
  }

  function dedupe(arr) {
    return Array.from(new Set(arr));
  }

  /* ------------------------------------------------------------------------
     7. GENERATOR 1: PRZEDMIOTY (/give + EssentialsX)
     ------------------------------------------------------------------------ */
  function compileItem(state, versionId, serverModeId) {
    const data = getData();
    const ver = data.getVersion(versionId);
    const warnings = [];
    const notes = [];

    const target = sanitizeTarget(state.target);
    const itemId = sanitizeItemId(state.customItemId || state.itemId);
    const count = Math.max(1, Math.min(6400, parseInt(state.count, 10) || 1));
    const isEnchantedBook = itemId === 'enchanted_book';
    const isHead = itemId === 'player_head';
    const headOwner = String(state.headOwner || '').trim();

    const enchants = Array.isArray(state.enchants)
      ? state.enchants.filter((e) => e && e.id && (parseInt(e.level, 10) || 0) > 0)
      : [];
    const attributes = Array.isArray(state.attributes)
      ? state.attributes.filter((a) => a && a.id && Number.isFinite(Number(a.amount)))
      : [];
    const hideFlags = Array.isArray(state.hideFlags) ? state.hideFlags : [];
    const loreLines = Array.isArray(state.loreLines)
      ? state.loreLines.filter((line) => hasAnyContent(line))
      : [];
    const hasName = hasAnyContent(state.nameSegments);
    const customModelData = String(state.customModelData || '').trim();
    const unbreakable = Boolean(state.unbreakable);

    // --- TRYB NATYWNY ESSENTIALSX (/essentials:give) ---
    if (serverModeId === 'essentials') {
      const parts = [`/essentials:give ${target} ${itemId} ${count}`];

      if (hasName) {
        const legacyName = segmentsToLegacyString(state.nameSegments, '&', ver.supportsHex)
          .trim()
          .replace(/\s+/g, '_');
        if (legacyName) parts.push(`name:${legacyName}`);
      }

      if (loreLines.length > 0) {
        const loreJoined = loreLines
          .map((line) => segmentsToLegacyString(line, '&', ver.supportsHex).trim().replace(/\s+/g, '_'))
          .filter(Boolean)
          .join('|');
        if (loreJoined) parts.push(`lore:${loreJoined}`);
      }

      enchants.forEach((e) => {
        const meta = data.getEnchant(e.id);
        const essKey = meta ? meta.essName : e.id;
        parts.push(`${essKey}:${Math.max(1, parseInt(e.level, 10) || 1)}`);
      });

      if (unbreakable) parts.push('unbreakable:true');
      if (isHead && headOwner) parts.push(`player:${headOwner.replace(/\s+/g, '')}`);

      if (attributes.length > 0) {
        warnings.push('Natywna komenda /essentials:give nie obsługuje własnych atrybutów — przełącz tryb serwera na „Serwer z EssentialsX (/minecraft:)”, aby je zachować.');
      }
      if (hideFlags.length > 0) {
        warnings.push('Natywna komenda /essentials:give nie obsługuje ukrywania tooltipów (HideFlags) — użyj trybu „/minecraft:”, aby je zastosować.');
      }
      if (customModelData) {
        warnings.push('Natywna komenda /essentials:give nie obsługuje CustomModelData — użyj trybu „/minecraft:”.');
      }
      if (enchants.some((e) => (parseInt(e.level, 10) || 1) > 5)) {
        notes.push('W EssentialsX dla poziomów zaklęć powyżej limitu gry wymagane jest ustawienie unsafe-enchantments: true w config.yml.');
      }

      notes.push('W składni EssentialsX spacje w nazwie i lore zamieniane są na podkreślniki (_), a linie opisu rozdziela znak |.');

      return {
        commands: [parts.join(' ')],
        warnings: dedupe(warnings),
        notes: dedupe(notes),
        modeUsed: 'essentials'
      };
    }

    const prefix = getCommandPrefix(serverModeId, 'give', false);

    // --- WERSJE KOMPONENTOWE (1.20.5 – 26.x) ---
    if (ver.supportsComponents) {
      const components = [];

      if (hasName) {
        const ast = compileSegmentsToAST(
          state.nameSegments,
          ver,
          { forceNoItalic: true, allowClick: false, allowHover: false },
          warnings
        );
        components.push(`minecraft:custom_name=${formatComponentForContext(ast, ver, 'item_component')}`);
      }

      if (loreLines.length > 0) {
        const serializedLore = loreLines.map((line) => {
          const ast = compileSegmentsToAST(
            line,
            ver,
            { forceNoItalic: true, allowClick: false, allowHover: false },
            warnings
          );
          return formatComponentForContext(ast, ver, 'item_component');
        });
        components.push(`minecraft:lore=[${serializedLore.join(',')}]`);
      }

      if (enchants.length > 0) {
        const mapObj = {};
        enchants.forEach((e) => {
          const cleanId = String(e.id).replace(/^minecraft:/, '');
          mapObj[`minecraft:${cleanId}`] = Math.max(1, Math.min(255, parseInt(e.level, 10) || 1));
        });
        const compKey = isEnchantedBook ? 'minecraft:stored_enchantments' : 'minecraft:enchantments';

        if (ver.flatEnchantments) {
          // 1.21.5+ (bez wrappera levels)
          components.push(`${compKey}=${serializeSNBT(mapObj)}`);
        } else {
          // 1.20.5 – 1.21.4
          const enchPayload = { levels: mapObj };
          if (hideFlags.includes('enchantments')) enchPayload.show_in_tooltip = false;
          components.push(`${compKey}=${serializeSNBT(enchPayload)}`);
        }
      }

      if (unbreakable) {
        if (ver.usesTooltipDisplay) {
          components.push('minecraft:unbreakable={}');
        } else {
          components.push(
            hideFlags.includes('unbreakable')
              ? 'minecraft:unbreakable={show_in_tooltip:false}'
              : 'minecraft:unbreakable={}'
          );
        }
      }

      if (attributes.length > 0) {
        const modList = attributes.map((a, idx) => {
          const attrMeta = data.ATTRIBUTES.find((x) => x.id === a.id);
          const typeName = ver.noGenericAttrPrefix
            ? `minecraft:${a.id}`
            : `minecraft:${attrMeta ? attrMeta.legacyId : `generic.${a.id}`}`;
          const opMeta = data.ATTRIBUTE_OPS.find((x) => x.id === a.operation) || data.ATTRIBUTE_OPS[0];
          const entry = {
            id: `mecepy:attr_${idx + 1}`,
            type: typeName,
            amount: Number(a.amount),
            operation: opMeta.id
          };
          if (a.slot && a.slot !== 'any') entry.slot = a.slot;
          else entry.slot = 'any';
          return entry;
        });

        if (ver.flatEnchantments) {
          // 1.21.5+: płaska lista
          components.push(`minecraft:attribute_modifiers=${serializeSNBT(modList)}`);
        } else {
          const attrPayload = { modifiers: modList };
          if (hideFlags.includes('attributes')) attrPayload.show_in_tooltip = false;
          components.push(`minecraft:attribute_modifiers=${serializeSNBT(attrPayload)}`);
        }
      }

      if (customModelData) {
        const num = Number(customModelData);
        if (ver.usesTooltipDisplay) {
          // 1.21.4+ nowy obiektowy custom_model_data
          if (Number.isFinite(num)) {
            components.push(`minecraft:custom_model_data={floats:[${serializeSNBT(nbtFloat(num))}]}`);
          } else {
            components.push(`minecraft:custom_model_data={strings:[${serializeSNBT(customModelData)}]}`);
          }
        } else if (Number.isFinite(num)) {
          components.push(`minecraft:custom_model_data=${Math.trunc(num)}`);
        } else {
          warnings.push('W wersjach 1.20.5–1.21.3 pole CustomModelData przyjmuje wyłącznie liczbę całkowitą.');
        }
      }

      if (isHead && headOwner) {
        components.push(`minecraft:profile={name:${serializeSNBT(headOwner)}}`);
      }

      // Ukrywanie elementów tooltipu
      if (hideFlags.length > 0) {
        if (ver.usesTooltipDisplay) {
          // 1.21.5+: zunifikowane tooltip_display={hidden_components:[...]}
          const hiddenComps = [];
          hideFlags.forEach((fid) => {
            const meta = data.HIDE_FLAGS.find((h) => h.id === fid);
            if (!meta) return;
            if (fid === 'enchantments' && isEnchantedBook) {
              hiddenComps.push('minecraft:stored_enchantments');
            } else {
              hiddenComps.push(meta.component);
            }
          });
          if (hiddenComps.length > 0) {
            components.push(`minecraft:tooltip_display={hidden_components:${serializeSNBT(dedupe(hiddenComps))}}`);
          }
        } else if (hideFlags.includes('additional')) {
          components.push('minecraft:hide_additional_tooltip={}');
        }
      }

      const compStr = components.length > 0 ? `[${components.join(',')}]` : '';
      const cmd = `${prefix} ${target} minecraft:${itemId}${compStr}${count > 1 ? ` ${count}` : ''}`;

      return {
        commands: [cmd],
        warnings: dedupe(warnings),
        notes: dedupe(notes),
        modeUsed: serverModeId
      };
    }

    // --- WERSJE KLASYCZNE NBT (1.8 – 1.20.4) ---
    const is112 = ver.id === '1.12';
    const nbt = {};

    // Nazwa i lore
    if (hasName || loreLines.length > 0) {
      nbt.display = {};
      if (hasName) {
        if (is112) {
          nbt.display.Name = segmentsToLegacyString(state.nameSegments, '§', false);
        } else {
          const ast = compileSegmentsToAST(
            state.nameSegments,
            ver,
            { forceNoItalic: true, allowClick: false, allowHover: false },
            warnings
          );
          nbt.display.Name = JSON.stringify(ast);
        }
      }
      if (loreLines.length > 0) {
        nbt.display.Lore = loreLines.map((line) => {
          if (is112) return segmentsToLegacyString(line, '§', false);
          const ast = compileSegmentsToAST(
            line,
            ver,
            { forceNoItalic: true, allowClick: false, allowHover: false },
            warnings
          );
          return JSON.stringify(ast);
        });
      }
    }

    // Zaklęcia
    if (enchants.length > 0) {
      if (is112) {
        const list = [];
        enchants.forEach((e) => {
          const meta = data.getEnchant(e.id);
          if (meta && meta.legacyId !== null && meta.legacyId !== undefined) {
            list.push({ id: nbtShort(meta.legacyId), lvl: nbtShort(e.level) });
          } else {
            warnings.push(`Zaklęcie „${meta ? meta.name : e.id}” nie istniało w wersji 1.8–1.12.2 i zostało pominięte.`);
          }
        });
        if (list.length > 0) {
          nbt[isEnchantedBook ? 'StoredEnchantments' : 'Enchantments' && (isEnchantedBook ? 'StoredEnchantments' : 'ench')] = list;
        }
      } else {
        const list = enchants.map((e) => ({
          id: `minecraft:${String(e.id).replace(/^minecraft:/, '')}`,
          lvl: nbtShort(e.level)
        }));
        nbt[isEnchantedBook ? 'StoredEnchantments' : 'Enchantments'] = list;
      }
    }

    if (unbreakable) nbt.Unbreakable = nbtByte(1);

    // HideFlags (maska bitowa)
    if (hideFlags.length > 0) {
      let mask = 0;
      hideFlags.forEach((fid) => {
        const meta = data.HIDE_FLAGS.find((h) => h.id === fid);
        if (meta) mask |= meta.bit;
      });
      if (mask > 0) nbt.HideFlags = mask;
    }

    // Atrybuty
    if (attributes.length > 0) {
      const modList = [];
      attributes.forEach((a, idx) => {
        const attrMeta = data.ATTRIBUTES.find((x) => x.id === a.id);
        const opMeta = data.ATTRIBUTE_OPS.find((x) => x.id === a.operation) || data.ATTRIBUTE_OPS[0];
        let attrName = attrMeta ? attrMeta.legacyId : `generic.${a.id}`;

        if (is112) {
          if (!LEGACY_112_ATTR_MAP[a.id]) {
            warnings.push(`Atrybut „${attrMeta ? attrMeta.name : a.id}” nie był wspierany w wersji 1.8–1.12.2.`);
            return;
          }
          attrName = LEGACY_112_ATTR_MAP[a.id];
        }

        const entry = {
          AttributeName: attrName,
          Name: attrName,
          Amount: Number(a.amount),
          Operation: opMeta.legacyOp
        };

        if (ver.id === '1.12' || ver.id === '1.13') {
          entry.UUIDLeast = 10000 + idx;
          entry.UUIDMost = 20000 + idx;
        } else {
          entry.UUID = nbtIntArray([11000 + idx, 22000 + idx, 33000 + idx, 44000 + idx]);
        }
        if (a.slot && a.slot !== 'any') entry.Slot = a.slot;
        modList.push(entry);
      });
      if (modList.length > 0) nbt.AttributeModifiers = modList;
    }

    if (customModelData) {
      if (is112) {
        warnings.push('CustomModelData zostało wprowadzone dopiero w Minecraft 1.14+.');
      } else {
        const num = parseInt(customModelData, 10);
        if (Number.isFinite(num)) nbt.CustomModelData = num;
        else warnings.push('W wersjach 1.14–1.20.4 CustomModelData wymaga liczby całkowitej.');
      }
    }

    if (isHead && headOwner) {
      nbt.SkullOwner = headOwner;
    }

    const hasNbt = Object.keys(nbt).length > 0;
    const nbtStr = hasNbt ? serializeSNBT(nbt) : '';

    let cmd;
    if (is112) {
      // 1.8–1.12.2: /give <cel> <item> [ilość] [data] [NBT]
      let legacyItem = itemId;
      let dataVal = 0;
      if (isHead) {
        legacyItem = 'skull';
        dataVal = 3;
      }
      cmd = `${prefix} ${target} minecraft:${legacyItem} ${count} ${dataVal}${nbtStr ? ` ${nbtStr}` : ''}`;
      if (hasName) {
        notes.push('W wersji 1.8–1.12.2 kolory nazw itemów używają znaku paragrafu (§) — wklej komendę przez blok poleceń lub konsolę serwera.');
      }
    } else {
      cmd = `${prefix} ${target} minecraft:${itemId}${nbtStr}${count > 1 ? ` ${count}` : ''}`;
    }

    return {
      commands: [cmd],
      warnings: dedupe(warnings),
      notes: dedupe(notes),
      modeUsed: serverModeId
    };
  }

  /* ------------------------------------------------------------------------
     8. GENERATOR 2: KLIKALNE KSIĄŻKI (/give ... written_book)
     ------------------------------------------------------------------------ */
  function compileBook(state, versionId, serverModeId) {
    const data = getData();
    const ver = data.getVersion(versionId);
    const warnings = [];
    const notes = [];

    const target = sanitizeTarget(state.target);
    const title = String(state.title || 'Poradnik').trim().slice(0, 32) || 'Książka';
    const author = String(state.author || 'Mecepy').trim().slice(0, 32) || 'Mecepy';
    const generation = Math.max(0, Math.min(3, parseInt(state.generation, 10) || 0));
    const pages = Array.isArray(state.pages) && state.pages.length > 0 ? state.pages : [[createDefaultSegment({ text: '' })]];

    if (serverModeId === 'essentials') {
      notes.push('Dla interaktywnych książek z klikalnymi guzikami użyto bezpiecznego prefiksu /minecraft:give, aby EssentialsX nie usunął zdarzeń kliknięcia.');
    }

    const prefix = getCommandPrefix(serverModeId, 'give', false);

    // Kompilacja każdej strony
    const compiledPageAsts = pages.map((pageSegs) =>
      compileSegmentsToAST(
        pageSegs,
        ver,
        { forceNoItalic: false, allowClick: true, allowHover: true, scope: 'book' },
        warnings
      )
    );

    if (ver.supportsComponents) {
      const pageEntries = compiledPageAsts.map((ast) => {
        if (ver.snbtTextComponents) {
          // 1.21.5+: pages:[{raw:{...}}]
          return `{raw:${serializeSNBT(ast)}}`;
        }
        // 1.20.5–1.21.4: pages:[{raw:'{"text":"..."}'}]
        return `{raw:'${escapeSingleQuoted(JSON.stringify(ast))}'}`;
      });

      const bookContent =
        `{title:{raw:${serializeSNBT(title)}},author:${serializeSNBT(author)},generation:${generation},pages:[${pageEntries.join(',')}]}`;

      const cmd = `${prefix} ${target} minecraft:written_book[minecraft:written_book_content=${bookContent}]`;
      return {
        commands: [cmd],
        warnings: dedupe(warnings),
        notes: dedupe(notes),
        modeUsed: serverModeId
      };
    }

    // 1.8 – 1.20.4 (klasyczne NBT)
    const is112 = ver.id === '1.12';
    const pageStrings = compiledPageAsts.map((ast) => {
      const json = JSON.stringify(ast);
      return is112 ? `"${escapeDoubleQuoted(json)}"` : `'${escapeSingleQuoted(json)}'`;
    });

    const nbtStr = `{title:${serializeSNBT(title)},author:${serializeSNBT(author)},generation:${generation},pages:[${pageStrings.join(',')}]}`;
    const cmd = is112
      ? `${prefix} ${target} minecraft:written_book 1 0 ${nbtStr}`
      : `${prefix} ${target} minecraft:written_book${nbtStr}`;

    return {
      commands: [cmd],
      warnings: dedupe(warnings),
      notes: dedupe(notes),
      modeUsed: serverModeId
    };
  }

  /* ------------------------------------------------------------------------
     9. GENERATOR 3: KLIKALNE TABLICZKI (/give lub /setblock)
     ------------------------------------------------------------------------ */
  function compileSign(state, versionId, serverModeId) {
    const data = getData();
    const ver = data.getVersion(versionId);
    const warnings = [];
    const notes = [];

    const target = sanitizeTarget(state.target);
    const wood = String(state.wood || 'oak');
    const modeId = String(state.signMode || 'give_sign');
    const modeMeta = data.SIGN_MODES.find((m) => m.id === modeId) || data.SIGN_MODES[0];
    const coords = String(state.coords || '~ ~ ~').trim() || '~ ~ ~';
    const glowingFront = Boolean(state.glowingFront);
    const glowingBack = Boolean(state.glowingBack);
    const waxed = Boolean(state.waxed);

    const frontLines = Array.isArray(state.frontLines) ? state.frontLines.slice(0, 4) : [[], [], [], []];
    const backLines = Array.isArray(state.backLines) ? state.backLines.slice(0, 4) : [[], [], [], []];
    while (frontLines.length < 4) frontLines.push([]);
    while (backLines.length < 4) backLines.push([]);

    const hasClickEvent = frontLines.concat(backLines).some((line) =>
      (Array.isArray(line) ? line : []).some((s) => s && s.clickAction === 'run_command' && String(s.clickValue || '').trim())
    );

    if (serverModeId === 'essentials') {
      notes.push('Dla tabliczek z komendami i formatowaniem użyto bezpiecznego prefiksu /minecraft:, aby uniknąć nadpisania przez EssentialsX.');
    }

    if (modeMeta.requiresHanging && !ver.hangingSigns) {
      warnings.push('Wiszące tabliczki (hanging_sign) pojawiły się dopiero w Minecraft 1.20+ — w starszej wersji przełącz typ na zwykłą tabliczkę.');
    }
    if ((glowingFront || glowingBack) && !ver.glowingSigns) {
      warnings.push('Świecący tekst tabliczki (GlowingText) wymaga Minecrafta 1.17+.');
    }
    if (ver.doubleSidedSigns && hasClickEvent && !waxed) {
      warnings.push('W Minecraft 1.20+ niewoskowana tabliczka otwiera ekran edycji zamiast uruchamiać komendę — zaznacz opcję „Woskowana (zablokuj edycję)”.');
    }
    if (wood === 'pale_oak' && ver.id !== '1.21.5+' && ver.id !== '1.20.5') {
      warnings.push('Blady dąb (pale_oak) wymaga Minecrafta 1.21.4+.');
    }

    const compileLine = (lineSegs) => {
      if (!hasAnyContent(lineSegs)) {
        return ver.snbtTextComponents ? '""' : (ver.id === '1.12' ? '"{\\"text\\":\\"\\"}"' : '\'{"text":""}\'');
      }
      const ast = compileSegmentsToAST(
        lineSegs,
        ver,
        { forceNoItalic: false, allowClick: true, allowHover: false, scope: 'sign' },
        warnings
      );
      return formatComponentForContext(ast, ver, 'nbt_json_string');
    };

    const frontCompiled = frontLines.map(compileLine);
    const backCompiled = backLines.map(compileLine);

    const isGive = modeMeta.cmd === 'give';
    const prefix = getCommandPrefix(serverModeId, isGive ? 'give' : 'setblock', false);
    const signEntityId = modeMeta.requiresHanging && ver.hangingSigns ? 'minecraft:hanging_sign' : 'minecraft:sign';

    // --- 1.20+ (DWUSTRONNE TABLICZKI front_text / back_text) ---
    if (ver.doubleSidedSigns) {
      const hasBackContent = backLines.some((l) => hasAnyContent(l)) || glowingBack;

      const frontParts = [`messages:[${frontCompiled.join(',')}]`];
      if (glowingFront) frontParts.unshift('has_glowing_text:1b');

      const entityFields = [];
      if (isGive) entityFields.push(`id:${serializeSNBT(signEntityId)}`);
      if (waxed) entityFields.push('is_waxed:1b');
      entityFields.push(`front_text:{${frontParts.join(',')}}`);

      if (hasBackContent) {
        const backParts = [`messages:[${backCompiled.join(',')}]`];
        if (glowingBack) backParts.unshift('has_glowing_text:1b');
        entityFields.push(`back_text:{${backParts.join(',')}}`);
      }

      const entityNbt = `{${entityFields.join(',')}}`;
      const blockId = `minecraft:${wood}${modeMeta.suffix}`;

      let cmd;
      if (isGive) {
        if (ver.supportsComponents) {
          // 1.20.5+ / 1.21.5+
          cmd = `${prefix} ${target} ${blockId}[minecraft:block_entity_data=${entityNbt}]`;
        } else {
          // 1.20–1.20.4
          cmd = `${prefix} ${target} ${blockId}{BlockEntityTag:${entityNbt}}`;
        }
      } else {
        cmd = `${prefix} ${coords} ${blockId}${entityNbt} replace`;
      }

      if (hasClickEvent) {
        notes.push('Tabliczkę z komendą musi postawić gracz w trybie Creative z uprawnieniami OP (lub polecenie /setblock). Po postawieniu kliknąć może ją każdy gracz.');
      }

      return {
        commands: [cmd],
        warnings: dedupe(warnings),
        notes: dedupe(notes),
        modeUsed: serverModeId
      };
    }

    // --- 1.8 – 1.19.4 (TABLICZKI JEDNOSTRONNE Text1–Text4) ---
    if (backLines.some((l) => hasAnyContent(l))) {
      warnings.push('Tył tabliczki został wprowadzony dopiero w Minecraft 1.20 — w wybranej wersji uwzględniono wyłącznie 4 linie przodu.');
    }

    const legacyFields = [];
    if (glowingFront && ver.glowingSigns) legacyFields.push('GlowingText:1b');
    legacyFields.push(`Text1:${frontCompiled[0]}`);
    legacyFields.push(`Text2:${frontCompiled[1]}`);
    legacyFields.push(`Text3:${frontCompiled[2]}`);
    legacyFields.push(`Text4:${frontCompiled[3]}`);
    const innerNbt = `{${legacyFields.join(',')}}`;

    const is112 = ver.id === '1.12';
    let cmd;
    if (is112) {
      if (isGive) {
        cmd = `${prefix} ${target} minecraft:sign 1 0 {BlockEntityTag:${innerNbt}}`;
      } else {
        const block112 = modeId === 'setblock_wall' ? 'minecraft:wall_sign' : 'minecraft:standing_sign';
        cmd = `${prefix} ${coords} ${block112} 0 replace ${innerNbt}`;
      }
      if (wood !== 'oak') {
        notes.push('W wersji 1.8–1.12.2 istniała wyłącznie tabliczka dębowa (minecraft:sign).');
      }
    } else {
      const safeSuffix = modeMeta.suffix === '_hanging_sign' ? '_sign' : modeMeta.suffix;
      const safeWood = (wood === 'mangrove' || wood === 'cherry' || wood === 'bamboo' || wood === 'pale_oak') ? 'oak' : wood;
      if (safeWood !== wood) {
        warnings.push(`Drewno „${wood}” nie występowało w starszej wersji — podmieniono na „oak”.`);
      }
      const blockId = `minecraft:${safeWood}${safeSuffix}`;
      if (isGive) {
        cmd = `${prefix} ${target} ${blockId}{BlockEntityTag:${innerNbt}}`;
      } else {
        cmd = `${prefix} ${coords} ${blockId}${innerNbt} replace`;
      }
    }

    return {
      commands: [cmd],
      warnings: dedupe(warnings),
      notes: dedupe(notes),
      modeUsed: serverModeId
    };
  }

  /* ------------------------------------------------------------------------
     10. GENERATOR 4: CZAT I NAPISY (/tellraw, /title, subtitle, actionbar)
     ------------------------------------------------------------------------ */
  function compileChat(state, versionId, serverModeId) {
    const data = getData();
    const ver = data.getVersion(versionId);
    const warnings = [];
    const notes = [];

    const mode = String(state.chatMode || 'tellraw'); // 'tellraw' | 'title' | 'actionbar'
    const target = sanitizeTarget(state.target || '@a');

    if (serverModeId === 'essentials') {
      notes.push('Dla /tellraw i /title użyto bezpiecznego prefiksu /minecraft:, ponieważ EssentialsX nie zastępuje składni komponentów JSON/SNBT.');
    }

    if (mode === 'tellraw') {
      const prefix = getCommandPrefix(serverModeId, 'tellraw', false);
      const ast = compileSegmentsToAST(
        state.segments,
        ver,
        { forceNoItalic: false, allowClick: true, allowHover: true, scope: 'chat' },
        warnings
      );
      const serialized = formatComponentForContext(ast, ver, 'command_arg');
      return {
        commands: [`${prefix} ${target} ${serialized}`],
        warnings: dedupe(warnings),
        notes: dedupe(notes),
        modeUsed: serverModeId
      };
    }

    const prefix = getCommandPrefix(serverModeId, 'title', false);

    if (mode === 'actionbar') {
      if (ver.id === '1.12') {
        notes.push('Akcja actionbar w komendzie /title wymaga minimum Minecrafta 1.11+.');
      }
      const ast = compileSegmentsToAST(
        state.segments,
        ver,
        { forceNoItalic: false, allowClick: false, allowHover: false, scope: 'title' },
        warnings
      );
      const serialized = formatComponentForContext(ast, ver, 'command_arg');
      return {
        commands: [`${prefix} ${target} actionbar ${serialized}`],
        warnings: dedupe(warnings),
        notes: dedupe(notes),
        modeUsed: serverModeId
      };
    }

    // Tryb pełny /title (times + opcjonalny subtitle + title)
    const commands = [];
    const includeTimes = Boolean(state.includeTimes);
    if (includeTimes) {
      const fadeIn = Math.max(0, parseInt(state.fadeIn, 10) || 10);
      const stay = Math.max(0, parseInt(state.stay, 10) || 70);
      const fadeOut = Math.max(0, parseInt(state.fadeOut, 10) || 20);
      commands.push(`${prefix} ${target} times ${fadeIn} ${stay} ${fadeOut}`);
    }

    if (hasAnyContent(state.subtitleSegments)) {
      const subAst = compileSegmentsToAST(
        state.subtitleSegments,
        ver,
        { forceNoItalic: false, allowClick: false, allowHover: false, scope: 'title' },
        warnings
      );
      commands.push(`${prefix} ${target} subtitle ${formatComponentForContext(subAst, ver, 'command_arg')}`);
    }

    const titleAst = compileSegmentsToAST(
      state.segments,
      ver,
      { forceNoItalic: false, allowClick: false, allowHover: false, scope: 'title' },
      warnings
    );
    commands.push(`${prefix} ${target} title ${formatComponentForContext(titleAst, ver, 'command_arg')}`);

    if (commands.length > 1) {
      notes.push('Wygenerowano sekwencję komend — wykonaj je po kolei (np. w łańcuchu bloków poleceń), bo subtitle wyświetla się dopiero razem z głównym title.');
    }

    return {
      commands,
      warnings: dedupe(warnings),
      notes: dedupe(notes),
      modeUsed: serverModeId
    };
  }

  /* ------------------------------------------------------------------------
     11. STATYSTYKI DŁUGOŚCI KOMEND I POMOCNIK COMMAND BLOCKA
     ------------------------------------------------------------------------ */
  function getCommandStats(commands) {
    const list = Array.isArray(commands) ? commands : [];
    const maxLen = list.reduce((m, c) => Math.max(m, String(c || '').length), 0);
    const totalLen = list.reduce((sum, c) => sum + String(c || '').length, 0);
    return {
      count: list.length,
      maxLength: maxLen,
      totalLength: totalLen,
      chatLimit: CHAT_CHAR_LIMIT,
      needsCommandBlock: maxLen > CHAT_CHAR_LIMIT
    };
  }

  function getCommandBlockGive(serverModeId) {
    const prefix = getCommandPrefix(serverModeId, 'give', false);
    return `${prefix} @p minecraft:command_block`;
  }

  /* ------------------------------------------------------------------------
     EKSPORT PUBLICZNEGO API SILNIKA
     ------------------------------------------------------------------------ */
  global.MecepyMCEngine = {
    CHAT_CHAR_LIMIT,
    createDefaultSegment,
    expandSegments,
    segmentsToPlainText,
    segmentsToLegacyString,
    hasAnyContent,
    hexToNearestMcColor,
    interpolateHex,
    normalizeHex,
    serializeSNBT,
    compileItem,
    compileBook,
    compileSign,
    compileChat,
    getCommandStats,
    getCommandBlockGive
  };
})(window);
