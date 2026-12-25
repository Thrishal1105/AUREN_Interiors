import {asset} from './detail'
import * as T from 'three'
import {workshop} from './furniture'
import {finish} from './batch'
import {wing} from './wing'

// Local coordinates pick up at the back of the 13 m entrance hall.
export function gallery(scene,m){
 const s=new T.Group()
 const {box,cyl}=workshop(s,m)
 const block=(...args)=>box(s,...args)
 block(m.floor,-1,-.06,-7,18,.12,14)
 block(m.plaster,-1,4.13,-7,18,.26,14)
 block(m.plaster,7.9,2,-7,.2,4,14)
 block(m.glass,-9.9,2,-7,.025,4,14)
 block(m.plaster,-8.45,2,0,3.1,4,.18)
 block(m.plaster,7.45,2,0,1.1,4,.18)
 for(let z=0;z>=-14;z-=2)block(m.dark,-9.9,2,z,.075,4,.075)
 block(m.rug,-2.8,.015,-3.9,4.65,.03,4.28)
 cyl(s,m.wood,-2.65,.22,-3.74,.47,.38,.58)
 cyl(s,m.stone,-2.65,.45,-3.74,.84,.1)
 block(m.plaster,-3.32,2,-6.49,4.1,4,.18)
 for(let i=0;i<19;i++)block(m.oak,-4.98+i*.092,2,-6.34,.066,4,.13)
 block(m.brass,-2.27,2.15,-6.35,1.72,1.67,.07)
 block(m.stone,-2.27,2.15,-6.3,1.66,1.61,.065)
 block(m.plaster,1.05,2,-13.95,9,4,.15)
 block(m.plaster,5.66,2,-8.9,.25,4,5.8)
 for(let i=0;i<10;i++)block(m.plaster,5.5,1.94,-11.3+i*.54,.1,3.88,.527)
  cyl(s, m.wood, 2.3, 0.38, -8.9, 0.29, 0.76, 0.53);
  cyl(s, m.oak, 2.3, 0.8, -8.9, 1.24, 0.09);
  // Kitchen
  for (let i = 2; i < 12; i++) {
    const x = i * 0.84 - 4.6;
    block(m.wood, x, 0.46, -13.34, 0.83, 0.92, 0.9);
    block(m.plaster, x, 2.97, -13.5, 0.83, 2, 0.69);
    block(m.brass, x, 0.82, -12.875, 0.31, 0.02, 0.04);
  }
  block(m.stone, 0.9, 1.49, -13.4, 8.4, 0.97, 0.08);
  block(m.light, 0.9, 1.95, -13.23, 8.4, 0.04, 0.1);
  block(m.stone, 0.9, 0.97, -13.3, 8.4, 0.1, 1.1);
  block(m.wood, -1, 0.48, -11.38, 4, 0.96, 1);
  block(m.stone, -1, 1, -11.38, 4.18, 0.12, 1.18);
  // Flush sink, rolled brass spout, slatted island facing
  block(m.brass, -0.08, 1.064, -11.38, 0.81, 0.012, 0.46, 0.005);
  block(m.dark, -0.08, 1.072, -11.38, 0.78, 0.008, 0.43);
  cyl(s, m.brass, -0.08, 1.21, -11.71, 0.022, 0.31);
  const neck = new T.Mesh(
    new T.TorusGeometry(0.115, 0.022, 10, 32, Math.PI),
    m.brass,
  );
  neck.rotation.y = Math.PI / 2;
  neck.position.set(-0.08, 1.365, -11.595);
  s.add(neck);
  cyl(s, m.brass, -0.08, 1.315, -11.48, 0.022, 0.1);
  for (let i = 0; i < 60; i++)
    block(m.wood, -2.96 + i * 0.066, 0.5, -10.86, 0.051, 0.9, 0.045, 0.005);
 wing(s,m)
 finish(s)
 s.position.z=-13
 scene.add(s)
 const field=new T.Mesh(new T.PlaneGeometry(18,36),new T.MeshBasicMaterial({transparent:true,color:0x1a120d,alphaMap:new T.TextureLoader().load(asset('field.png')),depthWrite:false,opacity:.93}))
 field.rotation.x=-Math.PI/2;field.position.set(-1,.038,-31);scene.add(field)
 for(const [x,z] of [[-2.65,-16.74],[2.3,-21.9],[-1,-24.38]]){
  const lamp=new T.PointLight(0xfff0d9,6,5)
  lamp.position.set(x,2.2,z);scene.add(lamp)
 }
}
