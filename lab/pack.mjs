import {readFileSync,writeFileSync} from 'node:fs'
const read=name=>readFileSync(new URL('../Marea/'+name,import.meta.url))
let html=read('index.html').toString()
function replace(from,to){
 if(!html.includes(from)) throw Error('Sorgente Marea cambiata: '+from)
 html=html.replace(from,()=>to)
}
const soffio='data:image/svg+xml;base64,'+read('soffio.svg').toString('base64')
replace('href="soffio.svg"', 'href="'+soffio+'"')
replace('src="soffio.svg"', 'src="'+soffio+'"')
replace('src="stereo.flac"', 'src="data:audio/flac;base64,'+read('stereo.flac').toString('base64')+'"')
replace('Prototipo indipendente','Edizione TV 0.3')
replace('link.focus();',`btn.focus();
var mse=window.MediaSource;
function support(mime){
 return mse && typeof mse.isTypeSupported==='function' ?
   (mse.isTypeSupported(mime)?'sì':'no') : 'n/d'
}
$('#mse').textContent='MSE '+(mse?'sì':'no')+' · FLAC in MP4 '+support('audio/mp4; codecs="flac"')+' · EME '+(navigator.requestMediaKeySystemAccess?'sì':'no');
var padLast=[];
function scan(){
 var pads=navigator.getGamepads(),pad;
 for(var j=0;j<pads.length;j++) if(pads[j] && pads[j].mapping==='standard'){pad=pads[j];break}
 var now=[];
 if(pad){
  for(var i=0;i<pad.buttons.length;i++) now[i]=pad.buttons[i].pressed;
  if(now[14]&&!padLast[14]) link.focus();
  if(now[15]&&!padLast[15]) btn.focus();
  if(now[0]&&!padLast[0] && (document.activeElement===btn || document.activeElement===link)) document.activeElement.click();
  if(now[1]&&!padLast[1]&&!a.paused) stop();
 }
 padLast=now;
 requestAnimationFrame(scan);
}
if(navigator.getGamepads) requestAnimationFrame(scan);`)
replace('if(a.error)a.load();','if(a.error)a.load();else if(a.readyState)a.currentTime=0;')
replace('Verifica il file stereo.flac e il supporto FLAC.', 'Verifica il supporto FLAC incorporato.')
replace('TIDAL Web','La tua musica')
replace('Accedi sul sito ufficiale. Se il player si apre, scegli la qualità Alta e prova un brano intero.',"Apri il player ufficiale TIDAL per accedere. Puoi provare l’audio stereo anche senza Internet.")
replace('Test locale · 16 bit / 44,1 kHz · Prima a sinistra, poi a destra','FLAC · 16 bit / 44,1 kHz · Prima a sinistra, poi a destra')
replace('File riprodotto. Hai sentito i due toni? La qualità di TIDAL va verificata nel player.','Test completato · Hai sentito entrambi i canali?')
writeFileSync(new URL('./Marea.html',import.meta.url),html)

