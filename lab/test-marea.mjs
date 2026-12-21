import {createRequire} from 'node:module'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const require=createRequire(import.meta.url)
const {chromium}=require(process.env.PLAYWRIGHT_CORE || 'playwright-core')
const browser=await chromium.launch({timeout:10000,executablePath:process.env.CHROMIUM_EXE})
try{
 const page=await browser.newPage({viewport:{width:1920,height:1080},offline:!process.argv[2]})
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 page.setDefaultTimeout(5000)
 await page.goto(process.argv[2] || new URL('./Marea.html',import.meta.url).href)
 assert.equal(await page.locator('a').getAttribute('href'),'https://listen.tidal.com/')
 const logo=page.locator('header img')
 await logo.evaluate(img=>img.decode())
 const icon=await logo.getAttribute('src')
 assert.equal(icon,await page.locator('link[rel=icon]').getAttribute('href'))
 assert.deepEqual(Buffer.from(icon.split(',')[1],'base64'),readFileSync(new URL('../Marea/soffio.svg',import.meta.url)))
 const src=await page.locator('audio').getAttribute('src')
 assert.deepEqual(Buffer.from(src.split(',')[1],'base64'),readFileSync(new URL('../Marea/stereo.flac',import.meta.url)))
 assert(await page.evaluate(()=>document.activeElement.tagName==='BUTTON' && document.body.scrollHeight<=innerHeight))
 await page.keyboard.press('ArrowLeft')
 assert(await page.evaluate(()=>document.activeElement.tagName==='A'))
 await page.keyboard.press('ArrowRight')
 await page.keyboard.press('Enter')
 await page.waitForFunction(()=>document.querySelector('audio').currentTime>0.2)
 await page.keyboard.press('Enter')
 await page.getByText('Test interrotto').waitFor()
 await page.keyboard.press('Enter')
 await page.waitForFunction(()=>document.querySelector('audio').ended)
 assert.match(await page.locator('output').innerText(),/Test completato/)
 assert.deepEqual(errors,[])
 console.log('OK Chromium, navigazione, stop, riavvio e fine FLAC',await page.locator('#mse').innerText())
 const setPad=async n=>page.evaluate(n=>{
  const buttons=Array.from({length:16},(_,i)=>({pressed:i===n}))
  Object.defineProperty(navigator,'getGamepads',{configurable:true,value:()=>[{mapping:'standard',buttons}]})
 },n)
 await setPad(14)
 await page.waitForFunction(()=>document.activeElement.tagName==='A')
 await setPad(15)
 await page.waitForFunction(()=>document.activeElement.tagName==='BUTTON')
 await setPad(0)
 await page.waitForFunction(()=>!document.querySelector('audio').paused)
 await setPad(1)
 await page.getByText('Test interrotto').waitFor()
 assert.deepEqual(errors,[])
 console.log('OK gamepad standard simulato')
}finally{await browser.close()}




