import {createServer} from 'node:http'
import {readFileSync} from 'node:fs'
import {isIPv4} from 'node:net'
import {networkInterfaces} from 'node:os'
const ps5=process.argv[2]
const addr=process.argv[3]
const isPrivateIPv4=ip=>{
 if(!isIPv4(ip)) return false
 const [a,b]=ip.split('.').map(Number)
 return a===10 || (a===172 && b>=16 && b<=31) || (a===192 && b===168)
}
if(!ps5 || !addr || ![ps5,addr].every(isPrivateIPv4) ||
 !Object.values(networkInterfaces()).flat().some(i=>i.address===addr))
 throw Error('Uso: node lab/serve.mjs <ip_ps5> <ip_pc> (IPv4 privati LAN, ip_pc locale)')
const events=/^\/(ready|playing|ended|error[0-4]|pause|tidal|mse[01]eme[01]pad[01]|flac[01])$/
const script=`<script>
(function(){
 function report(name){fetch('/'+name,{method:'POST',credentials:'omit',keepalive:true}).catch(function(){})}
 report('ready')
 report('mse'+Number(!!window.MediaSource)+'eme'+Number(!!navigator.requestMediaKeySystemAccess)+'pad'+Number(!!navigator.getGamepads))
 report('flac'+Number(!!a.canPlayType('audio/flac')))
 ;['playing','ended','pause','error'].forEach(function(ev){
 a.addEventListener(ev,function(){report(ev==='error'?'error'+(a.error?a.error.code:0):ev)})})
 link.addEventListener('click',function(){report('tidal')})
})()
</script>`
const page=readFileSync(new URL('./Signal.html',import.meta.url),'utf8').replace('</html>',script+'</html>')
const once=page.replace('</html>', `<script>
(function(){
 var done=false
 function next(){
  if(done)return
  done=true
  setTimeout(function(){location.replace('https://listen.tidal.com/')},3000)
 }
 a.addEventListener('ended',next)
 a.addEventListener('error',next)
 setTimeout(function(){btn.click()},1200)
 setTimeout(next,12500)
})()
</script></html>`)
const server=createServer((req,res)=>{
 const ip=req.socket.remoteAddress
 res.setHeader('Cache-Control','no-store')
 res.setHeader('Referrer-Policy','no-referrer')
 if(![ps5,addr].includes(ip)||req.headers.host!==addr+':8765'){res.writeHead(403).end();return}
 if(req.method==='GET' && ['/','/test'].includes(req.url)){
  res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'}).end(req.url==='/test'?once:page)
 }else if(req.method==='POST' && events.test(req.url)){
  console.log(new Date().toISOString(),ip===ps5?'PS5':'PC',req.url.slice(1))
  res.writeHead(204).end()
 }else res.writeHead(404).end()
})
server.listen(8765,addr,()=>console.log('http://'+addr+':8765/'))
setTimeout(()=>server.close(),3600000).unref()
