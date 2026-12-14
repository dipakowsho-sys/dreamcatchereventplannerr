// downscale an upload and (optionally) cut out its background, all inside the browser
import {aiMask} from './ai'
export function loadImage(file,max=700,cut=true,tol=22){return new Promise((ok,bad)=>{const url=URL.createObjectURL(file),i=new Image();i.onerror=bad;i.onload=async()=>{
 const k=Math.min(1,max/Math.max(i.width,i.height)),c=document.createElement('canvas'),W=c.width=Math.round(i.width*k),H=c.height=Math.round(i.height*k),x=c.getContext('2d');x.drawImage(i,0,0,W,H);URL.revokeObjectURL(url)
 if(!cut)return ok({url:c.toDataURL('image/jpeg',.92),w:W,h:H})
 const mask=await aiMask(c),im=x.getImageData(0,0,W,H),p=im.data,edge=[];for(let a=0;a<W;a+=3)edge.push(a,(H-1)*W+a);for(let b=0;b<H;b+=3)edge.push(b*W,b*W+W-1)
 const seen=new Uint8Array(W*H);if(mask){for(let n=0;n<W*H;n++)p[n*4+3]=mask[n*4+3]>110?255:0}else{
 const refs=[];for(const n of edge){const j=n*4,rgb=[p[j],p[j+1],p[j+2]],r=refs.find(r=>Math.hypot(r.c[0]-rgb[0],r.c[1]-rgb[1],r.c[2]-rgb[2])<tol);r?r.n++:refs.push({c:rgb,n:1})}
 const main=refs.sort((a,b)=>b.n-a.n).filter(r=>r.n>edge.length*.12).slice(0,3),near=(n,t)=>{const j=n*4;return p[j+3]<20||main.some(r=>Math.hypot(p[j]-r.c[0],p[j+1]-r.c[1],p[j+2]-r.c[2])<t)}
 const q=[...edge];while(q.length){const n=q.pop();if(seen[n]||!near(n,tol))continue;seen[n]=1;if(n%W)q.push(n-1);if(n%W<W-1)q.push(n+1);if(n>=W)q.push(n-W);if(n<W*(H-1))q.push(n+W)}
 // checkerboard "fake transparency": two grey tones, also clear the enclosed gaps
 const checker=main.length>1&&main.slice(0,2).every(r=>Math.max(...r.c)-Math.min(...r.c)<10)&&Math.abs(main[0].c[0]-main[1].c[0])>20
 for(let n=0;n<W*H;n++)if(seen[n]||(checker&&near(n,9)))p[n*4+3]=0}
 let x0=W,y0=H,x1=0,y1=0;for(let n=0;n<W*H;n++)if(p[n*4+3]){const a=n%W,b=n/W|0;x0=Math.min(x0,a);x1=Math.max(x1,a);y0=Math.min(y0,b);y1=Math.max(y1,b)}
 x.putImageData(im,0,0);if(x1<=x0)return ok({url:c.toDataURL(),w:W,h:H})
 const o=document.createElement('canvas');o.width=x1-x0+1;o.height=y1-y0+1;o.getContext('2d').drawImage(c,x0,y0,o.width,o.height,0,0,o.width,o.height);ok({url:o.toDataURL('image/png'),w:o.width,h:o.height})};i.src=url})}
