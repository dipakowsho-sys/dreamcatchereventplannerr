import {useEffect,useMemo,useRef} from 'react';import {useFrame,useThree} from '@react-three/fiber';import * as THREE from 'three'
const rnd=n=>(Math.random()-.5)*n
export function Floor({F}){const tex=useMemo(()=>{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d'),k=F.floor||'grass'
  x.fillStyle={grass:'#3d6434',marble:'#e9e4da',wood:'#8a5a34',red:'#7a1824'}[k];x.fillRect(0,0,256,256)
  if(k==='grass'||k==='red')for(let i=0;i<4000;i++){x.fillStyle=i%2?'#0002':'#fff1';x.fillRect(Math.random()*256,Math.random()*256,2,4)}
  if(k==='wood')for(let i=0;i<8;i++){x.fillStyle=i%2?'#0002':'#fff1';x.fillRect(0,i*32,256,30)}
  if(k==='marble'){x.strokeStyle='#9994';x.lineWidth=2;x.strokeRect(0,0,256,256);for(let i=0;i<12;i++){x.beginPath();x.moveTo(Math.random()*256,0);x.bezierCurveTo(Math.random()*256,80,Math.random()*256,170,Math.random()*256,256);x.stroke()}}
  const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.colorSpace=THREE.SRGBColorSpace;t.repeat.set(F.L/12,F.W/12);return t},[F.floor,F.L,F.W])
 return <mesh rotation-x={-Math.PI/2} position-y={.02} receiveShadow><planeGeometry args={[F.L,F.W]}/><meshStandardMaterial map={tex} roughness={F.floor==='marble'?.25:.9}/></mesh>}
function Points({n,at,color,size,move}){const ref=useRef(),pos=useMemo(()=>{const a=new Float32Array(n*3);for(let i=0;i<n;i++)a.set(at(i),i*3);return a},[n,at])
 useFrame(({clock})=>{if(move&&ref.current){const p=ref.current.geometry.attributes.position;move(p,clock.elapsedTime);p.needsUpdate=true}})
 return <points ref={ref} key={n} frustumCulled={false}><bufferGeometry><bufferAttribute attach="attributes-position" args={[pos,3]}/></bufferGeometry><pointsMaterial color={color} size={size} toneMapped={false}/></points>}
function Burst({F,k}){const dirs=useMemo(()=>Array.from({length:160},()=>new THREE.Vector3(rnd(2),rnd(2),rnd(2)).normalize()),[])
 return <Points n={160} at={()=>[0,F.H+20,0]} color={['#ffd36b','#ff5fa2','#63c8ff'][k]} size={1.2} move={(p,t)=>{const r=((t+k*.7)%2.4)*11,cx=(k-1)*F.L/3;dirs.forEach((d,i)=>p.setXYZ(i,cx+d.x*r,F.H+22+d.y*r-r*r*.025,-F.W/2+d.z*r))}}/>}
export function Effects({F,fx}){return <>
 {fx.lights&&<Points n={320} at={i=>{const u=(i%80)/80-.5,s=i<160?1:-1,y=12-Math.sin(i%10/10*Math.PI)*2;return (i/80|0)%2?[s*F.L/2,y,u*F.W]:[u*F.L,y,s*F.W/2]}} color="#ffd27a" size={.7}/>}
 {fx.petals&&<Points n={500} at={()=>[rnd(F.L),Math.random()*F.H,rnd(F.W)]} color="#ff7a9c" size={.45} move={p=>{for(let i=0;i<p.count;i++){let y=p.getY(i)-.07;p.setY(i,y<0?F.H:y);p.setX(i,p.getX(i)+Math.sin(y+i)*.03)}}}/>}
 {fx.fireworks&&[0,1,2].map(k=><Burst key={k} F={F} k={k}/>)}</>}
export function CameraView({F,cam}){const {camera,controls}=useThree()
 useEffect(()=>{if(!cam||!controls)return;const [p,t]={entrance:[[0,9,F.W/2+30],[0,6,0]],stage:[[14,9,-F.W/2+48],[0,5,-F.W/2+8]],top:[[0,Math.max(F.L,F.W)*1.05,1],[0,0,0]],corner:[[F.L*.55,30,F.W*.65],[0,3,0]]}[cam.name];camera.position.set(...p);controls.target.set(...t);controls.update()},[cam,controls]);return null}
