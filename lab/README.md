# Marea · cronologia del laboratorio locale

Per la build installata e i risultati su PS5 consulta la [guida aggiornata](../README.md). Le note seguenti descrivono le prove precedenti alla compilazione 0.3 (il progetto si chiamava originariamente `Signal`, poi rinominato in **Marea**). La cartella del progetto era vuota al primo controllo. Questo laboratorio è separato dal prototipo originale. Non richiede rete, credenziali o accesso alla console.

## Prove dal percorso principale

- Eseguire `./lab/test.ps1` per compilare con CMake e Visual Studio 2022 x64. Il programma C verifica i metadati STREAMINFO del campione e rifiuta un file di testo. La decodifica è stata verificata separatamente con FFmpeg (176400 byte PCM stereo s16le).
- Eseguire `node lab/ui-test.mjs` per simulare tastiera, controller standard e notifiche audio.
- Aprire `lab/index.html` a volume basso. Selezionare Riproduci con le frecce e Invio. Si attende un tono a 440 Hz per un secondo. Con un gamepad standard provare sinistra/destra, croce e cerchio. Controllare eventuali doppi eventi dovuti alla conversione dei tasti in eventi tastiera. La presenza delle API non dimostra compatibilità DRM o DualSense. La prova in Edge headless è rimasta inconcludente.
- Eseguire `./lab/build-ps5.ps1` con Docker Desktop Linux operativo. Il comando usa l'immagine locale indicata dal progetto EVO Player adiacente con SDK v0.42 integrato, senza download né accesso alla rete dal container. Compila solo la sonda C per controllare il toolchain. Build completata con Docker 29.6.1, prospero-clang 18.1.3 e SDK v0.42. La sonda build/ps5/check_flac richiede un percorso FLAC come argomento. Nessuna installazione o esecuzione su console.

## Scelte da verificare prima del port

1. Esaminare sorgenti e dipendenze di Marea quando disponibili. Individuare eventuali servizi richiesti sul PC e separare UI, autenticazione e player.
2. [BrowserPS5](https://github.com/ramalhoboss/BrowserPS5/) è un candidato per WebKit, Web Audio, MSE e input. Il progetto riferisce test su 13.60 con etaHEN e ShadowMountPlus e richiede anche un loader locale a ogni avvio. Il titolo sulla dashboard può quindi funzionare senza PC solo se le dipendenze sono disponibili sulla console. La configurazione dell'utente resta da validare. Prima di incorporare codice valutare GPL-3.0-or-later e licenze delle dipendenze. Sorgenti rc17 verificati localmente, commit 67e3ff598b33f209710d6d673d30cef806a9d39e.
3. Verificare [OAuth con PKCE](https://developer.tidal.com/documentation/api-sdk/api-sdk-authorization) con app registrata e redirect autorizzato gestibile sulla console. Nessuna password nel frontend. Provare inizialmente una sola anteprima con il [Player ufficiale](https://developer.tidal.com/documentation/api-sdk/api-sdk-overview) invariato. Le API pubbliche documentano anteprime. Prima di investire nel port completo serve conferma di TIDAL per brani interi e FLAC su questa piattaforma. BrowserPS5 dichiara incompatibilità con vari player DRM. Il test locale non verifica il catalogo TIDAL.
4. Concordare separatamente qualunque prova sulla console. Il criterio finale è avvio dalla dashboard e ascolto autorizzato con PC spento.
## Aggiornamento dopo la consegna di Marea 0.1

Il prototipo è ora in ../Marea (rinominato da `Signal`). Windows.cmd lancia avvia.py, che serve due risorse HTTP sulla porta 8765. index.html usa audio HTML e un collegamento HTTPS nella stessa finestra. Non ci sono backend TIDAL, token o proxy. Dopo la navigazione il sito gestisce la sessione e i comandi della pagina Marea non sono più attivi.

### Versione consigliata per la prova sul PC

Aprire Marea.html direttamente sul PC e premere Invio a volume moderato. Il campione originale dura due secondi, prima a sinistra e poi a destra. Il tasto sinistro seleziona il collegamento esterno. Usare il login solo dopo aver verificato il dominio ufficiale e HTTPS nel browser. Nessun test automatico apre il sito.

Rigenerare con `node lab/pack.mjs` dalla radice. Il file HTML contiene anche il FLAC. Per provare con Chromium usare `node lab/test-marea.mjs` con playwright-core disponibile. PLAYWRIGHT_CORE può indicare il percorso del modulo e CHROMIUM_EXE quello del browser. Verificati offline il campione identico all'originale, la riproduzione fino alla fine, stop e riavvio, tastiera e gamepad simulato a 1080p. FFmpeg ha decodificato 352800 byte PCM stereo s16le e la verifica dei campioni conferma l'ordine dei canali.

MSE e EME indicano solo API dichiarate in quel contesto. FLAC in MP4 è una verifica dichiarativa di MediaSource, distinta dalla riproduzione del file FLAC. Nessuna conclusione su DRM, qualità effettiva o compatibilità PS5. Per l'uso senza PC occorre ancora verificare se il frontend PS5 può aprire una risorsa incorporata oppure avviare direttamente il sito ufficiale. Prima di lavorare sul login SDK, valutare la compatibilità del sito nel browser con una prova concordata. Non sono state effettuate operazioni sulla PS5.

## BrowserPS5 rc17

Il comando ./lab/verify-browser.ps1 scarica lo ZIP e confronta gli SHA-256 dello ZIP e di BrowserPS5.elf con la [release rc17](https://github.com/ramalhoboss/BrowserPS5/releases/tag/v1.0.0-rc17). Controllo superato. Pacchetto estratto in lab/build/browser/BrowserPS5-1.0.0-rc17. Nessun invio automatico.

Il decoder e il parser FLAC sono abilitati in poc/media/build-media.sh. La macro HOME_URL in poc/browser/main.cpp consente di impostare la pagina iniziale in fase di build. La compatibilità di WebKit con la riproduzione TIDAL rimane da misurare.

