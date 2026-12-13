# MECEPY — Studio Komend Minecraft (Java Edition)

Zaawansowany, w 100% lokalny generator komend do gry **Minecraft: Java Edition (1.8–26.x)** stworzony w ramach ekosystemu `mecepy.github.io`. Działa całkowicie po stronie przeglądarki (czysty HTML, CSS i Vanilla JavaScript), bez reklam, trackerów i backendu.

## Główne funkcje

* **4 generatory z podglądem na żywo w stylu GUI Minecrafta:**
  * **Przedmioty (`/give`)** — katalog ~90 przedmiotów + dowolne własne ID, Kowadło (kolorowe nazwy z gradientami HEX i wieloliniowe Lore), Stół do zaklinania (42 zaklęcia, poziomy 1–255), modyfikatory atrybutów, `Unbreakable`, `CustomModelData`, głowy graczy oraz ukrywanie tooltipu (`HideFlags` / `tooltip_display`).
  * **Książki (`written_book`)** — okładka, autor, pokolenie, nielimitowane strony i klikalne guziki (`run_command`, `suggest_command`, `open_url`, `copy_to_clipboard`, `change_page`) z dymkami `hover` i interaktywnym podglądem pergaminu.
  * **Tabliczki (`/give` i `/setblock`)** — 12 rodzajów drewna, tabliczki stojące, ścienne i wiszące (`hanging_sign`), przód i tył (`1.20+`), świecenie, woskowanie (`is_waxed:1b`) oraz komendy uruchamiane po kliknięciu PPM.
  * **Czat i Napisy (`/tellraw`, `/title`, `actionbar`)** — segmenty `text`, `selector`, `score`, `keybind`, `translate`, pełne zdarzenia kliknięcia i najechania (`show_text`, `show_item`, `show_entity`) oraz sekwencja czasów wyświetlania (`times` + `subtitle` + `title`).
* **6 progów wersji Java Edition:** od `1.8–1.12.2` (numeryczne ID zaklęć i kody `§`), przez `1.13–1.20.4` (klasyczne NBT), `1.20.5–1.21.4` (komponenty JSON), aż po `1.21.5–26.x` (natywne SNBT, `click_event` / `hover_event`, płaskie `enchantments` i `tooltip_display`).
* **3 tryby serwera:** czysta Vanilla (`/`), bezpieczny bypass dla serwerów z pluginami (`/minecraft:`) oraz natywna, skrócona składnia **EssentialsX** (`/essentials:give`).
* **Wielojęzyczność i integracja:** przełącznik `PL / EN / ES`, lokalna biblioteka projektów (`localStorage`), strażnik limitu czatu (256 znaków) oraz wspólne moduły ekosystemu (`/motywy.js`, `/licencja.js`, `/regulamin.js`).

## Struktura plików

* `index.html` — struktura interfejsu, modale, integracja z globalnymi skryptami i strażnik blokerów skryptów.
* `style.css` — hybrydowy arkusz stylów (ciemne szkło Mecepy + autentyczne Dark Pixel GUI Minecrafta).
* `mc-data.js` — baza wersji, trybów serwera, kolorów, przedmiotów, zaklęć, atrybutów i tabliczek.
* `mc-engine.js` — silnik kompilacji SNBT / JSON / komponentów / NBT oraz konwerter HEX → 16 kolorów MC.
* `app.js` — logika edytora Rich Text, interaktywne podglądy, presety i obsługa języków `PL / EN / ES`.

## Prawa autorskie

Wszelkie prawa zastrzeżone — szczegóły w pliku `LICENSE`. Repozytorium jest publiczne wyłącznie ze względu na techniczne wymagania bezpłatnego hostingu GitHub Pages.
