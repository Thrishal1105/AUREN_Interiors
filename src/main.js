import {detailQueue} from './detail'
import {visibility} from "./visibility"
import {gallery} from "./gallery"
import {measure,progress} from "./interface"
import * as T from 'three'
import {gsap} from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import {build} from './architecture'
import {furnish} from './collection'
import {light} from './lighting'
import {materials} from './materials'
import {frame} from './camera'

const status=document.querySelector('#status')
const canvas=document.querySelector('canvas')
function fallback(error){
 console.error(error)
 document.body.classList.add('flat')
 document.body.dataset.mode='fallback'
 status.hidden=false
 status.textContent='Interactive view unavailable. Read the room descriptions below.'
}
canvas.addEventListener('webglcontextlost',fallback)
async function start(){
 const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:false})
 const camera=new T.PerspectiveCamera(46,1,.025,65)
 const scene=new T.Scene()
 const policy=matchMedia('(prefers-reduced-motion: reduce)')
 let done=false,dirty=true
 const invalidate=()=>{dirty=true}
 const detail=detailQueue()
 const m=materials(invalidate,detail)
 const doors=build(scene,m)
 gallery(scene,m)
 measure()
 await Promise.all([light(scene,renderer),furnish(scene,detail)])
 const cull=visibility(scene)
 gsap.registerPlugin(ScrollTrigger)
 let lenis
 function configure(){
   lenis?.destroy();lenis=null
   if(!policy.matches){
    lenis=new Lenis({anchors:true,allowNestedScroll:true,autoRaf:false,lerp:.115})
    lenis.on('scroll',ScrollTrigger.update)
   }
   ScrollTrigger.refresh();invalidate()
 }
 ScrollTrigger.create({start:0,end:'max',onUpdate:invalidate,onRefresh:()=>{measure();invalidate()}})
 configure()
 policy.addEventListener('change',configure)
 window.addEventListener('resize',invalidate)
 gsap.ticker.add(seconds=>{
  lenis?.raf(seconds*1000)
  if(!dirty||document.body.classList.contains('flat'))return
  dirty=false
  const w=canvas.clientWidth,h=canvas.clientHeight
  const ratio=Math.min(devicePixelRatio,w<=760?2:1.75,Math.sqrt(3000000/(w*h)))
  if(canvas.width!==Math.floor(w*ratio)||canvas.height!==Math.floor(h*ratio))renderer.setSize(w*ratio,h*ratio,false)
  const t=progress(window.scrollY,policy.matches)
  frame(camera,doors,t,w,h)
  if(renderer.shadowMap.needsUpdate){
   // Include every caster in the cached map even when a wall hides the object.
   for(const o of scene.children)if(o.userData.display)o.visible=true
  }else cull(camera.position)
  renderer.render(scene,camera)
  document.body.style.setProperty('--p',t)
  canvas.dataset.progress=t
  canvas.dataset.triangles=renderer.info.render.triangles
  if(!done){
   done=true;status.hidden=true;document.body.dataset.mode='webgl'
   requestAnimationFrame(()=>requestAnimationFrame(()=>detail.start(camera,complete=>{
    if(complete){
     renderer.shadowMap.needsUpdate=true
     document.body.dataset.detail='ready'
    }
    invalidate()
   })))
  }
 })
}
requestAnimationFrame(()=>requestAnimationFrame(()=>start().catch(fallback)))
