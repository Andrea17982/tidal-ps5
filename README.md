<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/readme/title-dark.svg">
    <img src="docs/readme/title.svg" width="880" alt="Marea">
  </picture>
  <p><a href="GUIDA.md">Guide (IT)</a> · <a href="GUIDA.md#stato-delle-verifiche">Test results (IT)</a> · <a href="https://github.com/ramalhoboss/BrowserPS5/releases/tag/v1.0.0-rc17">BrowserPS5</a> · <a href="README.it.md">Italiano</a></p>
</div>

**Marea** is an independent audio prototype for PS5 firmware 13.60. Select **Prova FLAC** to hear a two-second offline sample, first on the left and then on the right.

<p align="center">
  <img src="output/Marea-TV.png" width="880" alt="TV interface with the FLAC test selected">
</p>

**Streaming is unverified.** TIDAL returned HTTP 403 before sign-in. Marea 0.3 was tested on PC. Console tests used the earlier Signal 0.3 build. HDMI audio and DualSense controls still need testing.

Preview the TV interface on Windows with Node.js and PowerShell.

```powershell
node lab/pack.mjs
Start-Process .\lab\Marea.html
```
