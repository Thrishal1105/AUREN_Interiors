// Vite emits content-hashed files. Only the small URL table is eager.
const urls=import.meta.glob('./stream/*',{query:'?url',import:'default',eager:true})
export function asset(name){
 const url=urls['./stream/'+name]
 if(!url)throw new Error('Missing asset '+name)
 return url
}

// Keep the same mesh, UVs, material and sampler as detail arrives.
// Re-evaluate priorities before each request so navigation can overtake idle work.
export function detailQueue(){
 const pending=new Map()
 function add(texture,name,depths=[]){
  const url=asset(name)
  if(!pending.has(url))pending.set(url,{url,depths,textures:new Set()})
  pending.get(url).textures.add(texture)
 }
 async function start(camera,draw){
  const score=job=>job.depths.length?Math.min(...job.depths.map(z=>Math.abs(z-camera.position.z+5))):4
  let timer
  async function worker(){
   while(pending.size){
    const job=[...pending.values()].sort((a,b)=>score(a)-score(b))[0]
    pending.delete(job.url)
    try{
     const image=new Image()
     image.decoding='async'
     image.src=job.url
     await image.decode()
     for(const texture of job.textures){
      texture.image=image
      texture.needsUpdate=true
     }
     if(!timer)timer=setTimeout(()=>{timer=null;draw()},300)
    }catch{console.warn('Retaining preview texture',job.url)}
   }
  }
  await Promise.all([worker(),worker(),worker()])
  clearTimeout(timer)
  draw(true)
 }
 return {add,start}
}
