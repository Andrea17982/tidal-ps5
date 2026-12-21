# ![Marea · PS5](assets/hero.svg)

Marea è un prototipo indipendente per PS5 con firmware 13.60. Riproduce un breve FLAC stereo e apre il [player web di TIDAL](https://listen.tidal.com/) tramite [BrowserPS5](https://github.com/ramalhoboss/BrowserPS5/releases/tag/v1.0.0-rc17).

Il test audio funziona offline. **Durante le prove TIDAL ha restituito HTTP 403** prima del login. Lo streaming resta da verificare.

![Schermata TV di Marea con il pulsante Prova FLAC selezionato](output/Marea-TV.png)

## Prova audio

Seleziona **Prova FLAC**. Il campione dura due secondi, prima sul canale sinistro e poi sul destro. Con **←** e **→** cambi pulsante, con **✕** confermi e con **○** interrompi la prova.

## Prova su PC

Con Node.js puoi generare la pagina TV e aprirla nel browser da PowerShell.

```powershell
node lab/pack.mjs
Start-Process .\lab\Marea.html
```

Marea 0.3 è stata provata su PC. Su PS5 i test riguardano la versione precedente, Signal 0.3. Restano da verificare il DualSense e l’audio via HDMI.

[Compilazione per PS5](GUIDA.md#build-e-test-locali) · [Risultati dei test](GUIDA.md#stato-delle-verifiche) · [Licenze](GUIDA.md#note-legali-e-riferimenti)
