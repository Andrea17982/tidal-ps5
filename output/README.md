# Marea 0.3 per PS5

> Nota: snapshot aggiornato dopo la rinomina del progetto da `Signal` a **Marea** (21 dicembre 2026). L'ultima build compilata e installata su console risale al 20 dicembre 2026 (riferimento `Signal-0.3-PS5.zip` in `SHA256SUMS.txt`). Ricompilare con `./lab/rebuild.ps1` per generare `Marea-0.3-PS5.zip`.

Build di prova indipendente del 20 dicembre 2026. La schermata TV e il controllo audio funzionano in locale. Il catalogo TIDAL richiede il sito ufficiale e la sua compatibilità con il browser. In questa sessione il sito ha negato l’accesso prima del login con HTTP 403. Non è stato possibile verificare l’ascolto di brani o la qualità dello streaming.

## Uso sulla console

Apri **Marea** dalla sezione Giochi della dashboard. Il primo avvio misurato ha richiesto circa 11 secondi. Il caricamento iniziale può mostrare il nome BrowserPS5. La schermata «La tua musica» è contenuta nel titolo.

- Usa lo stick sinistro per spostare il puntatore e ✕ per fare clic. Il touchpad permette di spostare il puntatore e toccare per confermare. In modalità gamepad standard sono previsti sinistra, destra e ✕. ○ torna indietro nel browser.
- Seleziona **Prova FLAC** a volume moderato. Il campione dura due secondi, prima a sinistra e poi a destra. È un file locale a 16 bit e 44,1 kHz.
- **Apri TIDAL** apre https://listen.tidal.com/ nella stessa finestra. Il sito può reindirizzare a https://tidal.com/. Se compare una limitazione temporanea, attendi prima di riprovare. Controlla il dominio e HTTPS prima di inserire dati. Non comunicare password, cookie o codici. Il salvataggio delle password è disattivato per impostazione iniziale. I cookie del sito possono persistere nel profilo di Marea.
- La schermata locale non richiede Internet o il PC. Per utilizzare TIDAL è necessaria una connessione diretta della console. Dopo un riavvio servono i servizi homebrew già usati dalla console, compresi ShadowMountPlus e il loader locale. Mantieni installato BrowserPS5 RN rc17 per le librerie e i processi condivisi. La compatibilità con altre versioni è da verificare.

## Installazione effettuata

| Componente | Posizione |
| --- | --- |
| Marea (target build) | /data/homebrew/PPSA97386/ |
| Profilo Marea (target build) | /user/homebrew/browserps5-rn/marea-data/ |
| BrowserPS5 RN originale | /data/homebrew/PPSA97024/ |
| Installer verificato | /data/pldmgr/payloads/local/browserps5/BrowserPS5.elf |

L’installer di BrowserPS5 resta in Payload Manager senza avvio automatico. Il browser originale ha di nuovo la propria pagina iniziale. Non occorre rieseguire l’installer. Marea usa il titolo base e WebKit di BrowserPS5, con una UI ricompilata, pagina locale, grafica e profilo separati. Gli aggiornamenti automatici della UI di Marea sono disattivati. I servizi della console e il motore WebKit rimangono dipendenze esterne al pacchetto. Lo ZIP è una copia locale per questa configurazione. Non sostituire manualmente i file durante l’esecuzione.

## Risultati

| Prova | Risultato |
| --- | --- |
| BrowserPS5 rc17 su PS5 13.60 | Installato e avviato. Firmware confermato da PS5Upload |
| Test di prova via LAN su PS5 (build pre-rinomina) | FLAC dichiarato supportato, eventi playing ed ended separati da 2,006 s. MSE e Gamepad API presenti. EME assente nella pagina HTTP locale |
| Player TIDAL | HTTP 301 da listen.tidal.com e HTTP 403 su tidal.com. Limitazione confermata sulla TV. Risposta 403 anche in Chromium sul PC. Nessun tentativo di aggiramento |
| Build 0.3 dalla dashboard (pre-rinomina) | Registrato come PPSA97386. Primo fotogramma a 11,192 s e file locale caricato a 11,278 s con server LAN fermo |
| PC | Test offline in Chromium superati per navigazione, avvio, stop, riavvio, fine FLAC e gamepad simulato. FFmpeg conferma i due canali nell’ordine atteso |

Gli eventi di riproduzione non misurano il segnale HDMI. L’ascolto fisico dei due canali, i tasti del DualSense reale, l’avvio dopo riavvio completo, il login e la riproduzione di un brano intero restano da confermare. EME su HTTP locale non determina il supporto DRM su HTTPS.

## Ricompilazione sul PC di sviluppo

Dalla radice esegui `./lab/rebuild.ps1`. Usa il prototipo in Marea, Node.js, Git, Docker Desktop Linux con l’immagine locale evo-player/ps5-dev:llvm18-sdk-v0.42 e Python 3.14. Lo script accetta -Python con il percorso dell’interprete. La build usa WebKit 95075894acb3349f591612e69cb586e157acb09f e BrowserPS5 67e3ff598b33f209710d6d673d30cef806a9d39e. Le modifiche vengono applicate nella copia temporanea del container. Non viene effettuato alcun invio alla PS5.

Il risultato è lab/build/Marea-0.3-PS5.zip. Nella compilazione del 20 dic 2026 (pre-rinomina) browser.elf ha prodotto SHA-256 323A01D8B717B3FCD6EB50F44FCB3D4561C286238CB2AEB8D64C64BC04B4FFA7 in entrambe le compilazioni. I tre avvisi sono relativi a funzioni inutilizzate. Per il test PC usa `node lab/test-marea.mjs` con playwright-core disponibile e, se necessario, PLAYWRIGHT_CORE e CHROMIUM_EXE. Il server temporaneo lab/serve.mjs serve esclusivamente alle prove di laboratorio.

[BrowserPS5 rc17 e licenze](https://github.com/ramalhoboss/BrowserPS5/releases/tag/v1.0.0-rc17) · [PS5Upload](https://github.com/phantomptr/ps5upload) · [Requisiti TIDAL](https://support.tidal.com/hc/en-us/articles/115005872445-System-Requirements) · [SDK ufficiale e anteprime](https://developer.tidal.com/documentation/api-sdk/api-sdk-overview)
