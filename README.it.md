<div align="center">
  <img src="assets/hero.svg" width="880" alt="Marea · PS5">
  <p><a href="GUIDA.md">Guida</a> · <a href="GUIDA.md#stato-delle-verifiche">Risultati</a> · <a href="https://github.com/ramalhoboss/BrowserPS5/releases/tag/v1.0.0-rc17">BrowserPS5</a> · <a href="README.md">English</a></p>
</div>

**Marea** è un prototipo audio indipendente per PS5 con firmware 13.60. Seleziona **Prova FLAC** per ascoltare due secondi di audio offline, prima a sinistra e poi a destra.

<p align="center">
  <img src="output/Marea-TV.png" width="880" alt="Interfaccia TV con la prova FLAC selezionata">
</p>

## Ascolta il passaggio da sinistra a destra

Usa **←** e **→** per cambiare pulsante, **✕** per confermare e **○** per interrompere la riproduzione. Il campione FLAC a 16 bit e 44,1 kHz è incorporato nella pagina. Per la prova non servono una connessione o un account TIDAL.

**Apri TIDAL** apre il player web ufficiale in BrowserPS5. Durante le prove il sito ha restituito HTTP 403 prima dell’accesso. **Lo streaming resta da verificare.**

## Anteprima su Windows

Con Node.js installato, apri PowerShell nella cartella del progetto ed esegui questi comandi.

```powershell
node lab/pack.mjs
Start-Process .\lab\Marea.html
```

Marea 0.3 è stata provata su PC. Su PS5 la versione precedente, Signal 0.3, ha segnalato la fine della riproduzione dopo 2,006 secondi. Restano da verificare l’audio via HDMI e i comandi DualSense sulla console.

[Compilazione](GUIDA.md#build-e-test-locali) · [Cronologia delle prove](lab/README.md)
