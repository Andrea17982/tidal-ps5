# AGENTS.md — Marea (PS5)

Contesto operativo per riprendere lo sviluppo di **Marea** (in precedenza `Signal`) in una nuova sessione AI senza perdere decisioni, vincoli, hash verificati o stato dei test. Per la guida utente completa vedi [GUIDA.md](GUIDA.md) e la cronologia preliminare in [lab/README.md](lab/README.md).

## Obiettivo del progetto

**Marea** (versione attuale: **0.3**) è una build di prova indipendente per **PS5 (firmware 13.60)** nata per:

1. Avviarsi direttamente dalla dashboard come titolo homebrew autonomo (`PPSA97386`), senza bisogno del PC dopo l'installazione.
2. Verificare la riproduzione audio locale FLAC stereo (16 bit / 44,1 kHz, prima canale sinistro poi destro).
3. Aprire il player web ufficiale di TIDAL (`https://listen.tidal.com/`) e verificarne compatibilità e qualità streaming nel motore WebKit di BrowserPS5.

## Regole di sicurezza e ambito

- **Mai** richiedere, salvare, loggare o committare password, cookie, token OAuth, codici di verifica, email personali, IP della rete domestica o log integrali (la repository GitHub `Andrea17982/marea-ps5` è pubblica).
- **Mai** tentare di aggirare risposte HTTP 403, protezioni anti-bot, CAPTCHA o meccanismi DRM di TIDAL.
- **Mai** inviare/installare file sulla PS5 o sostituire file durante l'esecuzione senza conferma esplicita dell'utente.
- `BrowserPS5` è distribuito sotto licenza **GPL-3.0-or-later**: verificare le licenze (`LICENSE`, `THIRD-PARTY-NOTICES.md`) prima di incorporare codice.
- Mantenere `Marea/index.html` coerente con `lab/pack.mjs`, che si aspetta le stringhe esatte della pagina sorgente per generare `lab/Marea.html`.
- Aggiornare questo file al termine di ogni sessione significativa (stato, risultati, blocchi, hash).

## Struttura del repository

| Percorso | Ruolo |
| --- | --- |
| `README.md` | Prova locale, anteprima TV e stato dello streaming |
| `GUIDA.md` | Uso su console, installazione di riferimento, risultati e ricompilazione |
| `Marea/` | Prototipo 0.1 (rinominato da `Signal/`): `index.html`, `avvia.py`, `Windows.cmd`, `stereo.flac`, `LEGGIMI.txt` |
| `lab/` | Laboratorio locale, pipeline di build e test offline (sorgenti versionati) |
| `lab/rebuild.ps1` | Pipeline completa di ricompilazione PS5 (`verify-browser.ps1` → clone BrowserPS5 → `headers.cjs` → `prepare-browser.py` → deps Python → `pack.mjs` → Docker `build-marea.sh` → `package.py` → ZIP) |
| `lab/build-marea.sh` | Script Bash eseguito nel container Docker: patch temporanee su BrowserPS5 `poc/` e compilazione di `browser_gpu.elf` → `/out/marea-ui.elf` |
| `lab/prepare-browser.py` | Verifica SHA-256 di `BrowserPS5.elf`, estrae `libWebKit.so` e file titolo `PPSA97024`, copia header WebKit/JSC e aggiunge la dichiarazione `WKPageGetWebPageIDForBrowserPS5` |
| `lab/headers.cjs` | Fetch parziale (`blob:none`) dei 498 header API WebKit/JavaScriptCore al commit fissato |
| `lab/package.py` | Assembla `lab/build/package/PPSA97386/` (`param.json`, licenze, `marea.html`, `browser.elf`, icone/splash BC7 con Pillow e `ispc_texcomp`) |
| `lab/pack.mjs` | Genera `lab/Marea.html` incorporando `Marea/stereo.flac` in base64 e aggiungendo supporto Gamepad API / diagnostica MSE+EME |
| `lab/verify-browser.ps1` | Scarica e verifica SHA-256 di `BrowserPS5-1.0.0-rc17.zip` e `BrowserPS5.elf` |
| `lab/test-marea.mjs` | Test E2E offline in Chromium (Playwright) a 1080p: integrità FLAC, navigazione tastiera, play/stop/restart/ended, gamepad simulato |
| `lab/ui-test.mjs` | Test unitario JS simulato per `lab/index.html` (tastiera, gamepad, eventi audio) |
| `lab/serve.mjs` | Server HTTP LAN temporaneo (porta 8765) per telemetria di laboratorio su PS5 (richiede `<ip_ps5> <ip_pc>` IPv4 privati) |
| `lab/check_flac.c` + `lab/CMakeLists.txt` | Sonda C per validare header STREAMINFO di `lab/tone.flac` e rifiutare `CMakeLists.txt` |
| `lab/test.ps1` / `lab/build-ps5.ps1` | Test CMake Windows (VS 2022 x64) / build sonda C con SDK PS5 in Docker |
| `lab/Marea.html` | Pagina TV autocontenuta (con FLAC base64) generata da `node lab/pack.mjs` |
| `lab/README.md` | Cronologia delle prove precedenti alla compilazione 0.3 |
| `assets/` | Banner animato Soffio, schema della guida e icona PS5 |
| `output/` | `README.md` (snapshot 0.3), `SHA256SUMS.txt` (hash degli archivi Signal e Marea), `Marea-TV.png` (anteprima UI). Gli ZIP sono esclusi da git (74 MiB, riproducibili) |
| `lab/build/` | **Esclusa da git.** Contiene cache download BrowserPS5, clone parziale WebKit, SDK estratto, dipendenze Python, build Windows/PS5, `package/PPSA97386/`, ZIP di build, `compile.log`, riferimento API PS5Upload (`api.json`, `api.md`) e script one-off (`official.cjs`, `preview.cjs`) |

## Stato attuale (rinomina a Marea del 2026-12-21; ultima build console 2026-12-20)

### Installazione effettuata sulla PS5 (firmware 13.60, confermato via PS5Upload, build pre-rinomina `Signal 0.3`)

| Componente | Percorso sulla console | Note |
| --- | --- | --- |
| Build installata (pre-rinomina) | `/data/homebrew/PPSA97386/` | Installata il 20 dic 2026 come `Signal` (`UP9000-PPSA97386_00-SIGNALMUSIC00001`, `signal.html`, `flexibleMemorySize`: `1073741824`). La nuova build **Marea** userà `UP9000-PPSA97386_00-MAREAMUSIC000001` e `marea.html` |
| Profilo installato / target | `/user/homebrew/browserps5-rn/signal-data/` | La nuova build **Marea** userà `/user/homebrew/browserps5-rn/marea-data/` |
| BrowserPS5 RN originale | `/data/homebrew/PPSA97024/` | **Mantenere installato**: fornisce librerie/processi condivisi; pagina iniziale ripristinata |
| Installer verificato | `/data/pldmgr/payloads/local/browserps5/BrowserPS5.elf` | Presente in Payload Manager senza avvio automatico; non serve rieseguirlo |

Dipendenze runtime sulla console dopo riavvio: servizi homebrew già in uso (inclusi **ShadowMountPlus** e loader locale).
Configurazione `web-env.txt` ereditata nel pacchetto: `JSC_useSharedArrayBuffer=true`, `MSE_MAX_BUFFER_SIZE=video:128M,audio:16M`.

### Modifiche applicate a BrowserPS5 in fase di build (`lab/build-marea.sh`)

Le patch vengono applicate solo nella copia temporanea `/tmp/poc` dentro il container Docker:

1. Rimozione `\r` da `*.sh`, `Makefile`, `*.py`.
2. In `browser-rn/build-rn.sh`: sostituzione `rsync` con `mkdir -p` + `cp -r`, rimozione `--exclude .*title\/art`, redirezione log su `/out/compile.log`.
3. In `browser/Makefile`: sostituzione `libbrotlidec.a libbrotlicommon.a` con `libzstd.a`.
4. In `browser/main.cpp`:
   - profilo `/user/homebrew/browserps5-rn/data"` → `/user/homebrew/browserps5-rn/marea-data"`;
   - disattivazione `#define UPDATES_ON 1` (aggiornamenti UI disattivati per Marea);
   - `home_open(void)` → `load_url("file:///data/homebrew/" TITLE_ID "/marea.html"); leave_bar();`.
5. In `browser/settings.c`: `s->welcomed = 1` e `s->logins = 0` (salvataggio password disattivato).
6. Compilazione con `RN_ID=PPSA97386`, `ENGINE_PLUS=1`, `ENGINE_DIR=full`, `EXTRA_MAKE="-j6 ENGINE_PLUS=1 ENGINE_DIR=full"`.
7. Avvisi di compilazione noti e innocui (3): `-Wunused-function` in `main.cpp` per `multi_workers` (r. 5913), `update_apply` (r. 9986), `update_thread` (r. 10041).

### Versioni fissate e SHA-256 verificati

| Artefatto / Sorgente | Riferimento / SHA-256 |
| --- | --- |
| BrowserPS5 | tag `v1.0.0-rc17`, commit `67e3ff598b33f209710d6d673d30cef806a9d39e` |
| `BrowserPS5-1.0.0-rc17.zip` | `7d27a7c7f1cc42d40697833a4040646cf9b43854dc214c649681a0283b08d04b` |
| `BrowserPS5.elf` (installer rc17) | `61a5cb6848dcb3c145c22e24a1433b66801d7770b8331f00b25a2fea3f80a575` |
| WebKit API headers | commit `95075894acb3349f591612e69cb586e157acb09f` (498 header) |
| `signal-ui.elf` / `browser.elf` (build pre-rinomina 20 dic 2026) | `323A01D8B717B3FCD6EB50F44FCB3D4561C286238CB2AEB8D64C64BC04B4FFA7` (riproducibile su 2 compilazioni) |
| `Marea-0.3-PS5.zip` (Soffio, 21 dic 2026) | `FB53B4A4E015B7A89A9033C5E12CFB426F9CF0C2CF49DC09A8DBAF8B749DCF14` |
| `browser.elf` (Marea 0.3) | `8643ABA2382A60402E2A27B0CA47C084BF7657897E2F5ED9ECFAE64344FD075C` |
| `Signal-0.3-PS5.zip` (archivio pre-rinomina, 77.513.640 byte) | `11310AC9D52E88FA72EAD46AD1F50D763C6B515CE563499D8C91F45F7BCE1086` |

### Risultati già verificati

- **Documentazione**. Controllati i link locali e il banner Soffio a 375 e 880 px, anche con animazioni ridotte.

- **Soffio, 21 dicembre 2026**. Build locale con `./lab/rebuild.ps1`, ZIP verificato (33 voci, licenze, icona, HTML e binario Marea). Test JS e Chromium offline superati, inclusa la decodifica del logo. La pagina incorpora `Marea/soffio.svg`. Per aggiornare anche dashboard e splash esportare lo stesso SVG a 512×512 in `assets/icon0.png`. Nessun invio alla console.

- **BrowserPS5 rc17 su PS5 13.60**: installato e avviato.
- **Test LAN su PS5 (`lab/serve.mjs`, build pre-rinomina)**: FLAC dichiarato supportato; eventi `playing` ed `ended` distanti `2,006 s`; MSE e Gamepad API presenti; EME assente nella pagina HTTP locale (non conclusivo per HTTPS).
- **Player web TIDAL**: `HTTP 301` da `listen.tidal.com` → `HTTP 403` su `tidal.com` (limitazione confermata su TV e su Chromium su PC). Nessun tentativo di aggiramento.
- **Build 0.3 dalla dashboard (pre-rinomina `Signal`)**: registrato come `PPSA97386`; primo fotogramma a `11,192 s`, file locale caricato a `11,278 s` con server LAN fermo.
- **Test PC offline**:
  - `lab/test-marea.mjs` (Chromium Playwright): navigazione, avvio, stop, riavvio, fine FLAC e gamepad simulato superati a 1080p.
  - FFmpeg: decodifica `352800` byte PCM stereo s16le confermando l'ordine sinistro → destro (`tone.flac`: `176400` byte).
  - `lab/test.ps1` (C probe): metadati STREAMINFO di `tone.flac` validati, file di testo rifiutato.
  - `lab/build-ps5.ps1`: compilazione sonda C con Docker 29.6.1, `prospero-clang` 18.1.3 e SDK v0.42.
  - `lab/ui-test.mjs`: tastiera, controller standard ed eventi audio simulati superati.

## Da fare / verifiche ancora aperte (punto di ripresa)

1. **Ascolto fisico HDMI**: confermare realmente entrambi i canali (prima sinistro, poi destro) dall'uscita audio della PS5 (gli eventi JS non misurano l'audio HDMI).
2. **Input DualSense reale**: verificare stick sinistro, touchpad, D-pad sinistra/destra, ✕, ○ ed eventuali doppi eventi tastiera/gamepad.
3. **Riavvio completo della console**: confermare il caricamento di Marea dalla dashboard dopo cold boot (con ShadowMountPlus, loader locale e `PPSA97024` presenti).
4. **Accesso e riproduzione TIDAL**: verificare in seguito se `https://listen.tidal.com/` / `https://tidal.com/` risponde senza HTTP 403, se EME/DRM è presente su HTTPS, login dell'utente (solo in prima persona) e ascolto di un brano intero con verifica della qualità.
5. **Piano B (SDK ufficiale TIDAL)**: valutare [OAuth con PKCE e API/SDK ufficiale](https://developer.tidal.com/documentation/api-sdk/api-sdk-overview) solo se necessario e solo dopo conferma di TIDAL sul supporto a brani interi e FLAC (le API pubbliche documentano anteprime). Nessuna password nel frontend.
6. **Verifica su PS5** della build Marea con Soffio solo dopo conferma esplicita per l’installazione.
7. **Pulizia minore locale** (opzionale, non bloccante): esistono `debug.log` nella radice (warning ANGLE/Vulkan innocui) e residui della build pre-rinomina (`output/Signal-0.3-PS5.zip`, `lab/build/signal-ui.elf` con carattere finale sporco `\uf00d`); tutti ignorati da git.

## Comandi di sviluppo principali

Eseguire dalla radice del repository:

```powershell
# Ricompilazione completa pacchetto PS5 (genera lab/build/Marea-0.3-PS5.zip, nessun invio alla PS5)
# Richiede: Docker Desktop Linux con immagine locale evo-player/ps5-dev:llvm18-sdk-v0.42,
#           Node.js, Git, Python 3.14 (installa pillow==13.0.0 e ispc_texcomp==1.0.1 in lab/build/deps)
./lab/rebuild.ps1
# Oppure specificando l'interprete Python:
./lab/rebuild.ps1 -Python "C:\percorso\python.exe"

# Rigenera lab/Marea.html dal prototipo Marea/
node lab/pack.mjs

# Verifica integrità download BrowserPS5 rc17
./lab/verify-browser.ps1

# Test sonda C su Windows (CMake + Visual Studio 17 2022 x64)
./lab/test.ps1

# Test sonda C su SDK PS5 in Docker
./lab/build-ps5.ps1

# Test unitario UI simulata
node lab/ui-test.mjs

# Test offline E2E in Chromium (impostare PLAYWRIGHT_CORE e CHROMIUM_EXE se non nel path predefinito)
node lab/test-marea.mjs

# Server telemetria LAN solo per test di laboratorio
node lab/serve.mjs <ip_ps5> <ip_pc>
```

## Note per l'ambiente locale

- L'immagine Docker `evo-player/ps5-dev:llvm18-sdk-v0.42` è locale (condivisa con il progetto adiacente EVO Player) e non viene scaricata da Internet (`--network none`).
- `PS5Upload` espone eventualmente un'API HTTP locale su `http://127.0.0.1:19113/api/version` (riferimento salvato localmente in `lab/build/api.md` e `lab/build/api.json`, ignorati da git).
- La build non effettua alcun upload automatico verso la PS5.

## Documentazione GitHub · 22 dicembre 2026

README bilingue con anteprima TV, prova offline e stato HTTP 403. Nessuna modifica alla build o prova su console. Entrambe le lingue usano il banner animato assets/hero.svg con l’icona originale Marea/soffio.svg.
