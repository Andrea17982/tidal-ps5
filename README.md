<p align="center">
  <img src="assets/hero.svg" alt="Marea 0.3 per PS5" width="100%" />
</p>

**Marea** è una build di prova indipendente per **PS5 (firmware 13.60)** basata su [BrowserPS5 v1.0.0-rc17](https://github.com/ramalhoboss/BrowserPS5/releases/tag/v1.0.0-rc17). Nasce con un obiettivo semplice: avviarsi dalla dashboard come titolo autonomo (`PPSA97386`), verificare la riproduzione locale di un FLAC stereo e aprire il player web ufficiale di [TIDAL](https://listen.tidal.com/) nella stessa finestra senza passare dal PC.

Allo stato attuale (versione **0.3**) la schermata TV e la riproduzione FLAC locale funzionano offline dalla dashboard. Il sito di TIDAL ha risposto **HTTP 403** prima del login (anche in Chromium su PC): non è quindi ancora stato possibile verificare accesso, DRM su HTTPS o qualità di streaming.

---

## Cosa fa (e cosa non fa)

- Si avvia dalla sezione **Giochi** come titolo separato con pagina locale, grafica e profilo dedicati.
- Include un campione **FLAC stereo 16 bit / 44,1 kHz** di due secondi (prima canale sinistro, poi destro) incorporato in `marea.html`, così il test non dipende dalla rete.
- Mostra una diagnostica essenziale su **MSE**, supporto dichiarato a `audio/mp4; codecs="flac"` e presenza delle API **EME**.
- Apre `https://listen.tidal.com/` direttamente nel motore WebKit di BrowserPS5, con salvataggio delle password disattivato per impostazione iniziale.
- **Non** include proxy, backend, token, credenziali né tentativi di aggirare risposte HTTP 403, protezioni anti-bot o DRM.

## Anteprima UI

L’icona [Soffio](Marea/soffio.svg) compare nell’interfaccia TV e nella schermata di avvio. Il pacchetto usa [icon0.png](assets/icon0.png) a 512 × 512 pixel per la dashboard.

<p align="center">
  <img src="output/Marea-TV.png" alt="Schermata TV di Marea 0.3 a 1080p" width="88%" />
</p>

<sub>Cattura offline a 1080p di <code>marea.html</code>. La pagina è generata da <code>Marea/index.html</code> tramite <code>lab/pack.mjs</code>.</sub>

## Come funziona

<p align="center">
  <img src="assets/architecture.svg" alt="Flusso runtime di Marea 0.3 su PS5" width="100%" />
</p>

Il pacchetto `PPSA97386` riutilizza `libWebKit.so` e i file titolo estratti da BrowserPS5 RN rc17 (`PPSA97024`), compilando una UI personalizzata (`browser.elf`) con tre modifiche mirate: profilo separato, aggiornamenti automatici disattivati e avvio diretto sul file locale `marea.html`.

Dopo un riavvio completo della console restano necessari i servizi homebrew già in uso (inclusi ShadowMountPlus e il loader locale) e BrowserPS5 RN rc17 installato per librerie e processi condivisi.

## Uso sulla console

| Controllo | Azione |
| --- | --- |
| Stick sinistro / Touchpad | Sposta il puntatore |
| `✕` / Tocco | Conferma clic |
| D-pad `←` `→` (gamepad standard) | Alterna tra **Apri TIDAL** e **Prova FLAC** |
| `○` | Ferma la prova audio in corso o torna indietro nel browser |

Il primo avvio misurato ha richiesto circa **11 secondi** (la schermata iniziale può mostrare temporaneamente il nome BrowserPS5). Se **Apri TIDAL** reindirizza a `https://tidal.com/` o restituisce un errore temporaneo, conviene attendere prima di riprovare e verificare sempre dominio e HTTPS prima di inserire credenziali. I cookie del sito possono persistere nel profilo separato di Marea.

## Stato delle verifiche

| Prova | Esito | Note |
| --- | --- | --- |
| BrowserPS5 rc17 su PS5 13.60 | Verificato | Installato e avviato |
| Test LAN di `Marea.html` su PS5 | Verificato | Test effettuato con la build precedente (`Signal 0.3`): FLAC dichiarato supportato; `playing` → `ended` in `2,006 s`; MSE e Gamepad API presenti; EME assente su HTTP locale |
| Build 0.3 dalla dashboard | Verificato | Registrato come `PPSA97386` (test con build precedente `Signal 0.3`); primo fotogramma a `11,192 s`, HTML locale caricato a `11,278 s` con server LAN spento |
| Player web TIDAL | Bloccato | `HTTP 301` da `listen.tidal.com` → `HTTP 403` su `tidal.com` (sia su TV che su Chromium PC) |
| Test offline su PC | Verificato | `test-marea.mjs` (Chromium 1080p), `ui-test.mjs`, sonda C (`test.ps1` e `build-ps5.ps1`) e decodifica FFmpeg (`352800` byte PCM s16le, L → R) |
| Ascolto fisico HDMI | Aperto | Gli eventi JS non confermano l'uscita audio reale sinistra → destra |
| DualSense reale | Aperto | Verificare stick, touchpad, D-pad, `✕`, `○` ed eventuali doppi eventi tastiera/gamepad |
| Riavvio completo (cold boot) | Aperto | Confermare avvio dalla dashboard dopo riavvio della console |
| EME/DRM su HTTPS e login TIDAL | Aperto | Da rivalutare quando `tidal.com` non restituisce HTTP 403 |

## Struttura del repository

```text
.
├── assets/          SVG animati usati nel README (hero.svg, architecture.svg)
├── Marea/           Prototipo 0.1 (sorgente di lab/pack.mjs)
├── lab/             Pipeline di build PS5, pagina TV generata e test offline
│   ├── rebuild.ps1       Orchestrazione completa della build PS5
│   ├── build-marea.sh    Patch temporanee e compilazione di browser_gpu.elf in Docker
│   ├── prepare-browser.py Estrazione libWebKit.so, file titolo e header WebKit/JSC
│   ├── headers.cjs       Fetch parziale dei 498 header API WebKit fissati
│   ├── package.py        Assemblaggio PPSA97386, param.json e asset BC7
│   ├── pack.mjs          Generazione di lab/Marea.html con FLAC base64
│   ├── verify-browser.ps1 Download e verifica SHA-256 di BrowserPS5 rc17
│   ├── test-marea.mjs    Test E2E offline in Chromium (Playwright)
│   ├── ui-test.mjs       Test unitario JS simulato
│   ├── serve.mjs         Server HTTP LAN temporaneo per telemetria di laboratorio
│   └── check_flac.c      Sonda C per validare l'header STREAMINFO FLAC
├── output/          README snapshot 0.3, SHA256SUMS.txt e Marea-TV.png
└── AGENTS.md        Contesto sintetico per riprendere lo sviluppo in una nuova sessione AI
```

`lab/build/` e gli artefatti binari (`*.zip`, `*.elf`, `*.so`, log) sono esclusi da Git.

## Build e test locali

Prerequisiti per la ricompilazione completa del pacchetto PS5: **Node.js**, **Git**, **Python 3.14**, **Docker Desktop Linux** con l'immagine locale `evo-player/ps5-dev:llvm18-sdk-v0.42` (`prospero-clang` 18 + `ps5-payload-sdk` v0.42).

```powershell
# Ricompilazione completa (produce lab/build/Marea-0.3-PS5.zip, nessun invio alla console)
./lab/rebuild.ps1
# Oppure con percorso Python esplicito:
./lab/rebuild.ps1 -Python "C:\percorso\python.exe"

# Rigenera lab/Marea.html dal prototipo Marea/
node lab/pack.mjs

# Verifica integrità download BrowserPS5 rc17
./lab/verify-browser.ps1

# Test offline (UI simulata, Chromium Playwright, sonda C Windows e PS5 SDK)
node lab/ui-test.mjs
node lab/test-marea.mjs    # accetta PLAYWRIGHT_CORE e CHROMIUM_EXE
./lab/test.ps1
./lab/build-ps5.ps1

# Server LAN di laboratorio (richiede due IPv4 privati)
node lab/serve.mjs <ip_ps5> <ip_pc>
```

> Lo script `./lab/rebuild.ps1` non invia mai file alla console.

<details>
<summary><strong>Patch applicate a BrowserPS5, commit fissati e SHA-256 verificati</strong></summary>

Le modifiche vengono applicate solo nella copia temporanea `/tmp/poc` dentro il container Docker (`lab/build-marea.sh`):

1. Conversione CRLF → LF su `*.sh`, `Makefile` e `*.py`.
2. In `browser-rn/build-rn.sh`: sostituzione di `rsync` con `mkdir -p` + `cp -r`, rimozione `--exclude .*title\/art` e redirezione su `/out/compile.log`.
3. In `browser/Makefile`: `libbrotlidec.a libbrotlicommon.a` → `libzstd.a`.
4. In `browser/main.cpp`: profilo separato `marea-data`, disattivazione di `UPDATES_ON` e `home_open()` su `file:///data/homebrew/" TITLE_ID "/marea.html`.
5. In `browser/settings.c`: `s->welcomed = 1` e `s->logins = 0` (salvataggio password disattivato).
6. Compilazione con `RN_ID=PPSA97386`, `ENGINE_PLUS=1`, `ENGINE_DIR=full` (3 warning `-Wunused-function` innocui in `main.cpp`).

| Componente | Versione / SHA-256 |
| --- | --- |
| BrowserPS5 | `v1.0.0-rc17` · `67e3ff598b33f209710d6d673d30cef806a9d39e` |
| WebKit API headers | `95075894acb3349f591612e69cb586e157acb09f` (498 header) |
| `BrowserPS5-1.0.0-rc17.zip` | `7d27a7c7f1cc42d40697833a4040646cf9b43854dc214c649681a0283b08d04b` |
| `BrowserPS5.elf` (installer) | `61a5cb6848dcb3c145c22e24a1433b66801d7770b8331f00b25a2fea3f80a575` |
| `browser.elf` (build pre-rinomina del 20 dic 2026) | `323A01D8B717B3FCD6EB50F44FCB3D4561C286238CB2AEB8D64C64BC04B4FFA7` |
| `Marea-0.3-PS5.zip` (Soffio, 21 dic 2026) | `FB53B4A4E015B7A89A9033C5E12CFB426F9CF0C2CF49DC09A8DBAF8B749DCF14` |
| `browser.elf` (Marea 0.3) | `8643ABA2382A60402E2A27B0CA47C084BF7657897E2F5ED9ECFAE64344FD075C` |
| `Signal-0.3-PS5.zip` (archivio pre-rinomina, 74 MiB) | `11310AC9D52E88FA72EAD46AD1F50D763C6B515CE563499D8C91F45F7BCE1086` |

</details>

## Installazione su PS5 (configurazione di riferimento)

| Componente | Percorso sulla console |
| --- | --- |
| Marea 0.3 (target build) | `/data/homebrew/PPSA97386/` |
| Profilo Marea (target build) | `/user/homebrew/browserps5-rn/marea-data/` |
| BrowserPS5 RN originale | `/data/homebrew/PPSA97024/` |
| Installer rc17 (senza autostart) | `/data/pldmgr/payloads/local/browserps5/BrowserPS5.elf` |

> Nota: l'installazione eseguita il 20 dicembre 2026 sulla console usa ancora la build precedente alla rinomina (`signal.html` / `signal-data`). Il pacchetto con la nuova icona è stato compilato e verificato sul PC. La verifica sulla console resta da fare.

La configurazione `web-env.txt` ereditata dal pacchetto imposta `JSC_useSharedArrayBuffer=true` e `MSE_MAX_BUFFER_SIZE=video:128M,audio:16M`.

## Prossimi passi

1. Completare le verifiche hardware aperte: ascolto HDMI dei due canali, DualSense reale e avvio dopo cold boot.
2. Rivalutare l'accesso a `https://listen.tidal.com/` / `https://tidal.com/` e il comportamento EME su HTTPS.
3. Solo se necessario e se TIDAL conferma il supporto a brani interi e FLAC fuori dal web player ufficiale, valutare [OAuth con PKCE e SDK ufficiale](https://developer.tidal.com/documentation/api-sdk/api-sdk-overview) (le API pubbliche documentano anteprime).

## Note legali e riferimenti

`BrowserPS5` è distribuito sotto licenza **GPL-3.0-or-later**: i file `LICENSE` e `THIRD-PARTY-NOTICES.md` vanno mantenuti insieme al pacchetto compilato. Questo repository non redistribuisce binari di terze parti né lo ZIP `Marea-0.3-PS5.zip`.

- [BrowserPS5 v1.0.0-rc17](https://github.com/ramalhoboss/BrowserPS5/releases/tag/v1.0.0-rc17)
- [PS5Upload](https://github.com/phantomptr/ps5upload)
- [Requisiti di sistema TIDAL](https://support.tidal.com/hc/en-us/articles/115005872445-System-Requirements)
- [TIDAL Developer API / SDK](https://developer.tidal.com/documentation/api-sdk/api-sdk-overview)
- [Cronologia preliminare del laboratorio](lab/README.md) · [Contesto per sessioni AI](AGENTS.md)
