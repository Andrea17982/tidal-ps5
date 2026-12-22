<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/readme/title-dark.svg">
    <img src="docs/readme/title.svg" width="880" alt="Marea">
  </picture>
  <p><a href="GUIDA.md">Guida</a> · <a href="GUIDA.md#stato-delle-verifiche">Risultati</a> · <a href="https://github.com/ramalhoboss/BrowserPS5/releases/tag/v1.0.0-rc17">BrowserPS5</a> · <a href="README.md">English</a></p>
</div>

**Marea** è un prototipo audio indipendente per PS5 con firmware 13.60. Seleziona **Prova FLAC** per ascoltare due secondi di audio offline, prima a sinistra e poi a destra.

<p align="center">
  <img src="output/Marea-TV.png" width="880" alt="Interfaccia TV con la prova FLAC selezionata">
</p>

**Lo streaming resta da verificare.** TIDAL ha restituito HTTP 403 prima dell’accesso. Marea 0.3 è stata provata su PC. Su console le prove riguardano la precedente Signal 0.3. Restano da testare audio HDMI e comandi DualSense.

Per aprire l’anteprima TV su Windows usa Node.js e PowerShell.

```powershell
node lab/pack.mjs
Start-Process .\lab\Marea.html
```
