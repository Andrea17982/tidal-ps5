<div align="center">
  <img src="assets/hero.svg" width="880" alt="Marea · PS5">
  <p><a href="GUIDA.md">Guide (IT)</a> · <a href="GUIDA.md#stato-delle-verifiche">Test results (IT)</a> · <a href="https://github.com/ramalhoboss/BrowserPS5/releases/tag/v1.0.0-rc17">BrowserPS5</a> · <a href="README.it.md">Italiano</a></p>
</div>

**Marea** is an independent audio prototype for PS5 firmware 13.60. Select **Prova FLAC** to hear a two-second offline sample, first on the left and then on the right.

<p align="center">
  <img src="output/Marea-TV.png" width="880" alt="TV interface with the FLAC test selected">
</p>

## Listen for the channel change

Use **←** and **→** to switch between the two buttons, **✕** to confirm and **○** to stop playback. The sample is a 16-bit, 44.1 kHz FLAC embedded in the page. You can run this test without a network connection or a TIDAL account.

**Apri TIDAL** opens the official web player in BrowserPS5. In testing, the site returned HTTP 403 before sign-in. **Streaming remains unverified.**

## Preview on Windows

From the repository root, run these commands in PowerShell with Node.js installed.

```powershell
node lab/pack.mjs
Start-Process .\lab\Marea.html
```

Marea 0.3 was tested on PC. On PS5, the earlier Signal 0.3 build reported that playback finished after 2.006 seconds. HDMI output and DualSense controls still need a hands-on check.

[Build notes (IT)](GUIDA.md#build-e-test-locali) · [Test history (IT)](lab/README.md)
