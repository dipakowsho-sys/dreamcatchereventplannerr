import {item} from './store'
export const FUNCTIONS=['Ganesh sthapana','Mandap muhurat','Haldi (Pithi)','Mehndi','Sangeet','Dandiya night','DJ night','Cocktail party','Mameru','Baraat welcome','Varmala','Wedding','Vidai','Reception','Engagement','Birthday','Baby shower','Corporate event']
export const STYLES={round:'Round tables',theatre:'Chair rows',floor:'Floor seating',sofa:'Sofa lounge'}
// function name -> [centrepiece, colour extras]
const KIND=n=>/haldi/i.test(n)?['haldi',['jhula','urli']]:/mehndi/i.test(n)?['mehndi',['jhula','umbrella']]:/sangeet/i.test(n)?['sangeet',['moving','speaker']]:/dandiya/i.test(n)?['pathstage',['dhol','moving'],1]:/dj|cocktail/i.test(n)?['dj',['moving','speaker'],1]:/varmala/i.test(n)?['varmala',['vback','sfx']]:/^wedding|muhurat/i.test(n)?['mandap',['pillar','lamp']]:/reception|engagement/i.test(n)?['reception',['floral','spot']]:['stage',['bcolumn','post']]
export function layout(F,guests,style){const g=Math.max(20,Math.min(1000,+guests||150)),[main,extra,dance]=KIND(F.name)
 const [key,per,sx,sz]={round:['table',8,13,13],theatre:['chair',1,2.4,3.2],floor:['gadda',2,7,5],sofa:['sofa',3,10,8]}[style],n=Math.ceil(g/per),front=dance?50:26
 const cols=Math.max(2,2*Math.ceil(Math.sqrt(n*sz/sx)*.6)),rows=Math.ceil(n/cols)
 F.L=Math.max(F.L,Math.ceil(cols*sx+34));F.W=Math.max(F.W,Math.ceil(rows*sz+front+22));const W=F.W/2,L=F.L/2
 const a=[item('gate',0,W-2),item('carpet',0,6,{d:F.W-front-6}),item(main,0,-W+11,main==='pathstage'?{w:30,d:8}:{}),item('truss',0,-W+3,{w:44}),item('fairy',0,-W+5,{w:50,y:4}),item('board',11,W-4)]
 if(dance)a.push(item('dance',0,-W+34));else a.push(item('sofa',0,-W+9,{y:main==='mandap'?1:2}))
 for(const s of [-1,1]){a.push(item(extra[0],s*16,-W+14),item(extra[1],s*23,-W+9),item('pillar',s*8,W-7),item('chandelier',s*12,8,{y:F.H-5}))
  for(let z=-W+16;z<W;z+=18)a.push(item('plant',s*(L-3),z))}
 for(let k=0;k<n;k++){const r=Math.floor(k/cols),c=k%cols,half=cols/2,x=c<half?-7-(half-c-.5)*sx:7+(c-half+.5)*sx;a.push(item(key,x,-W+front+8+r*sz,key==='chair'?{r:180}:{}))}
 F.items=a}
