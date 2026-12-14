import {useRef,useState} from 'react';import {useStore} from './store'
export const tables=F=>F.items.filter(i=>['table','rect'].includes(i.shape||i.type)&&i.seats)
export default function Plan2D({tool,grid,labels,text,bh,onScale}){const {fns,cur,sel,set,edit,change,checkpoint,guests}=useStore(),F=fns[cur],svg=useRef(),drag=useRef()
 const [v,setV]=useState({z:1,x:0,y:0}),[line,setLine]=useState(),nums=tables(F).map(t=>t.id)
 const w=(F.L+12)/v.z,h=(F.W+12)/v.z,pt=e=>new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.current.getScreenCTM().inverse())
 const down=e=>{const p=pt(e);if(tool==='text'){if(text)change(F=>(F.draws??=[]).push({k:'text',p:[p.x,p.y,p.x,p.y],t:text}));return}
  if(['measure','scale','building','wall','room','line','rect','circle'].includes(tool)){setLine([p.x,p.y,p.x,p.y]);drag.current={line:1}}else{set({sel:null});drag.current={pan:1,cx:e.clientX,cy:e.clientY}}}
 const move=e=>{const d=drag.current;if(!d)return;const p=pt(e)
  if(d.line)setLine(l=>[l[0],l[1],p.x,p.y])
  else if(d.pan){const k=1/svg.current.getScreenCTM().a,dx=(e.clientX-d.cx)*k,dy=(e.clientY-d.cy)*k;d.cx=e.clientX;d.cy=e.clientY;setV(o=>({...o,x:o.x-dx,y:o.y-dy}))}
  else{if(!d.moved){checkpoint();d.moved=true}edit(F=>Object.assign(F.items.find(i=>i.id===d.id),{x:Math.round(p.x-d.dx),z:Math.round(p.y-d.dz)}))}}
 const up=()=>{if(drag.current?.line&&line&&tool==='scale'){onScale(Math.hypot(line[2]-line[0],line[3]-line[1]));}
  if(drag.current?.line&&line&&!['measure','scale'].includes(tool)&&Math.hypot(line[2]-line[0],line[3]-line[1])>1){const [a,b,c,d]=line;change(F=>{if(tool==='wall')(F.walls??=[]).push(line);else if(tool==='room')(F.walls??=[]).push([a,b,c,b],[c,b,c,d],[c,d,a,d],[a,d,a,b]);else (F.draws??=[]).push({k:tool,p:line,h:bh})});setLine()}drag.current=null}
 const erase=(key,k)=>e=>{if(tool!=='erase')return;e.stopPropagation();change(F=>F[key].splice(k,1))}
 const shape=i=>{if(i.full)return <><rect x={-i.w/2} y={-i.d/2} width={i.w} height={i.d} fill="none" pointerEvents="stroke" stroke={sel===i.id?'#1d6fe0':i.color} strokeWidth="1.6" strokeDasharray="4 2"/>{[-1,1].flatMap(a=>[-1,1].map(b=><circle key={a+','+b} cx={a*i.w/2} cy={b*i.d/2} r="1.6" fill="#6b1830"/>))}</>;const s=i.shape||i.type,p={fill:i.color,stroke:sel===i.id?'#1d6fe0':'#5b4636',strokeWidth:sel===i.id?.8:.2}
  if(s==='table'||s==='rtable')return <>{s==='table'&&Array.from({length:8},(_,k)=><circle key={k} cx={Math.sin(k*.785)*3.6} cy={Math.cos(k*.785)*3.6} r=".85" fill="#d3a95c"/>)}<circle r={s==='table'?2.6:i.w/2} {...p}/></>
  if(['round','fountain','plant','chandelier','post'].includes(s))return <><circle r={i.w/2} {...p} opacity=".85"/><circle r={i.w/4} fill="#fff5"/></>
  return <><rect x={-i.w/2} y={-i.d/2} width={i.w} height={i.d} rx=".4" {...p}/>{s==='sofa'&&<rect x={-i.w/2} y={-i.d/2} width={i.w} height={i.d*.3} fill="#0003"/>}{s==='mandap'&&[-1,1].flatMap(a=>[-1,1].map(b=><circle key={a+','+b} cx={a*i.w*.42} cy={b*i.d*.42} r=".8" fill="#6b1830"/>))}</>}
 return <div className="relative w-full h-full">
 <svg ref={svg} className="w-full h-full touch-none bg-white" viewBox={`${v.x-w/2} ${v.y-h/2} ${w} ${h}`} onPointerDown={down} onPointerMove={move} onPointerUp={up} onWheel={e=>setV(o=>({...o,z:Math.min(6,Math.max(.4,o.z*(e.deltaY<0?1.1:.9)))}))}>
  <defs><pattern id="g" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M5 0H0V5" fill="none" stroke="#0001" strokeWidth=".15"/></pattern></defs>
  <rect x="-999" y="-999" width="1998" height="1998" fill={grid?'url(#g)':'#fff'}/>
  <rect x={-F.L/2} y={-F.W/2} width={F.L} height={F.W} fill="#eee6d6" stroke="#3b2a22" strokeWidth="1"/>
  {F.plan&&<image href={F.plan} x={-(F.pw||F.L)/2} y={-(F.ph||F.W)/2} width={F.pw||F.L} height={F.ph||F.W} preserveAspectRatio="none"/>}
  <text y={F.W/2+4} textAnchor="middle" fontSize="2.5">{F.L} ft × {F.W} ft, entrance side</text>
  {(F.walls||[]).map(([a,b,x,y],k)=><line key={k} onPointerDown={erase('walls',k)} x1={a} y1={b} x2={x} y2={y} stroke="#3b2a22" strokeWidth="1"/>)}
  {(F.draws||[]).map((o,k)=>{const [a,b,c,d]=o.p,x={key:k,onPointerDown:erase('draws',k)};return o.k==='building'?<rect {...x} x={Math.min(a,c)} y={Math.min(b,d)} width={Math.abs(c-a)} height={Math.abs(d-b)} fill="#c0583acc" stroke="#6b2a1a" strokeWidth=".5"/>:o.k==='rect'?<rect {...x} x={Math.min(a,c)} y={Math.min(b,d)} width={Math.abs(c-a)} height={Math.abs(d-b)} fill="#b98a6a55" stroke="#8a5a3c" strokeWidth=".4"/>:o.k==='circle'?<circle {...x} cx={a} cy={b} r={Math.hypot(c-a,d-b)} fill="#c9a45c55" stroke="#8a6a2c" strokeWidth=".4"/>:o.k==='line'?<line {...x} x1={a} y1={b} x2={c} y2={d} stroke="#8f1d2c99" strokeWidth="3"/>:<text {...x} x={a} y={b} fontSize="3.5" textAnchor="middle">{o.t}</text>})}
  {line&&tool!=='measure'&&drag.current&&<line x1={line[0]} y1={line[1]} x2={line[2]} y2={line[3]} stroke="#1d6fe0" strokeWidth=".4" strokeDasharray="1"/>}
  {[...F.items].sort((a,b)=>(b.type==='carpet')-(a.type==='carpet')).map(i=>{const n=nums.indexOf(i.id)+1,seated=guests.filter(g=>g.table===i.id).length
   return <g key={i.id} transform={`translate(${i.x} ${i.z})`} className="cursor-move" onPointerDown={e=>{if(tool==='erase'){e.stopPropagation();change(F=>F.items=F.items.filter(x=>x.id!==i.id));return}if(tool!=='select')return;e.stopPropagation();const p=pt(e);set({sel:i.id});if(!i.lock)drag.current={id:i.id,dx:p.x-i.x,dz:p.y-i.z}}}>
    <g transform={`rotate(${i.r})`}>{shape(i)}</g>
    {n>0?<><rect x="-1.7" y="-1.5" width="3.4" height="3" rx=".5" fill="#2a1a20"/><text textAnchor="middle" y=".8" fontSize="2.2" fill="#fff">{n}</text>{seated>0&&<text textAnchor="middle" y="6" fontSize="1.8">{seated}/{i.seats}</text>}</>:labels&&i.w>6&&!i.full&&<text textAnchor="middle" fontSize="1.7" stroke="#fff" strokeWidth=".4" paintOrder="stroke">{i.name}</text>}</g>})}
  {line&&['measure','scale'].includes(tool)&&<g><line x1={line[0]} y1={line[1]} x2={line[2]} y2={line[3]} stroke="#1d6fe0" strokeWidth=".4"/><text x={(line[0]+line[2])/2} y={(line[1]+line[3])/2-1} fontSize="2.5" fill="#1d6fe0">{Math.hypot(line[2]-line[0],line[3]-line[1]).toFixed(1)} ft ({(Math.hypot(line[2]-line[0],line[3]-line[1])*.3048).toFixed(1)} m), area {Math.abs((line[2]-line[0])*(line[3]-line[1])).toFixed(0)} sq ft</text></g>}
 </svg>
 <div className="noprint absolute right-3 top-3 flex flex-col gap-1">{[['＋',1.25],['－',.8]].map(([t,k])=><button key={t} className="tool" onClick={()=>setV(o=>({...o,z:o.z*k}))}>{t}</button>)}<button className="tool" onClick={()=>setV({z:1,x:0,y:0})}>Fit</button></div></div>}
