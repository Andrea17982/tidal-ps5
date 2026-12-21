import {readFileSync} from "node:fs"
import vm from "node:vm"
import assert from "node:assert/strict"
const html=readFileSync(new URL("./index.html",import.meta.url),"utf8")
const script=html.split("<script>")[1].split("</script>")[0]
const output={}, footer={}, audio={play(){this.onplaying()},pause(){}}
const buttons=[0,1].map(()=>({focus(){document.activeElement=this},matches(){return true},click(){this.onclick()}}))
const document={activeElement:buttons[0],querySelectorAll:()=>buttons,querySelector:k=>({output,footer,audio})[k]}
const pad={mapping:"standard",buttons:Array.from({length:16},()=>({pressed:false}))}
let frame
vm.runInNewContext(script,{document,navigator:{getGamepads:()=>[pad]},requestAnimationFrame:f=>frame=f})
document.onkeydown({key:"ArrowRight",preventDefault(){}})
assert.equal(document.activeElement,buttons[1])
function press(i){pad.buttons[i].pressed=true;frame();pad.buttons[i].pressed=false;frame()}
press(14)
assert.equal(document.activeElement,buttons[0])
press(0)
assert.equal(output.textContent,"In riproduzione")
press(1)
assert.equal(output.textContent,"Fermo")
audio.onended()
assert.equal(output.textContent,"Riproduzione completata")
console.log("OK - tastiera, gamepad standard ed eventi audio simulati")
