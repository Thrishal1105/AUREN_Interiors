const sections=[...document.querySelectorAll('section')]
let stops=[]
export function measure(){
 const limit=document.documentElement.scrollHeight-innerHeight
 stops=sections.map((el,i)=>i===sections.length-1?limit:Math.min(limit,el.offsetTop))
}
export function progress(y,reduced){
 let i=0
 while(i<stops.length-2 && y>stops[i+1]) i++
 const t=Math.min(1,Math.max(0,(y-stops[i])/Math.max(1,stops[i+1]-stops[i])))
 return (i+(reduced?Math.round(t):t))/(stops.length-1)
}
const menu=document.querySelector('#menu')
const close=()=>menu.setAttribute('aria-expanded','false')
menu.onclick=()=>menu.setAttribute('aria-expanded',String(menu.getAttribute('aria-expanded')!=='true'))
document.addEventListener('click',e=>{if(!menu.contains(e.target))close()})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){close();menu.focus()}
})
const form=document.querySelector('form')
const project=form.elements.project
project.oninput=()=>{
 project.setCustomValidity(project.value.trim().length<10?'Please describe your project in at least 10 characters.':'')
}
form.onsubmit=e=>{
 e.preventDefault()
 project.oninput()
 if(!form.reportValidity())return
 form.reset()
 const message=form.querySelector('output')
 message.textContent='Demo complete. Your details stayed on this page. No appointment was booked.'
 message.scrollIntoView({block:'nearest'})
}
form.oninput=()=>form.querySelector('output').textContent=''
