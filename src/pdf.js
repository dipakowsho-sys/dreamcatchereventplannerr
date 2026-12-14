import {jsPDF} from 'jspdf';import autoTable from 'jspdf-autotable';import logo from './logo.jpg';import {quoteLines} from './lines';import {tables} from './Plan2D'
const G=[79,107,47],rs=n=>'Rs. '+Math.round(n).toLocaleString('en-IN')
export async function saveFile(blob,filename){const d=await window.claude?.use?.('downloads');if(d)return d.save({filename,data:blob});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=filename;a.click()}
const img=src=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.src=src})
const ABOUT={Mandap:'Ceremony space where the main rituals take place.',Stage:'Raised platform for the couple and performances.',Backdrop:'Decorated background behind the stage, used for photos.',Entry:'Welcomes guests and guides them in.',Seating:'Guest and family seating.',Tables:'Dining and service tables.',Lighting:'Light for the stage, walkways and ambience.',Decor:'Decoration that carries the theme.',Services:'Sound, cooling, power and entertainment support.'}
const zone=(i,F)=>i.full?'Covers the whole venue':(i.z<-F.W/6?'Stage side':i.z>F.W/6?'Entrance side':'Centre')+(i.x<-F.L/8?', left':i.x>F.L/8?', right':', middle')
function head(doc,title,sub){doc.addImage(logo,'JPEG',14,8,22,22);doc.setFont('times','bold').setFontSize(17).setTextColor(...G).text('DREAMCATCHER EVENT PLANNER',40,16)
 doc.setFont('helvetica','normal').setFontSize(8).setTextColor(90).text(['F-36, Rama Business Hub, Deesa, Banaskantha, Gujarat 385535','Phone 9016792728, 9265951388   Instagram @dreamcatcher_event_planner'],40,21)
 doc.setDrawColor(...G).setLineWidth(.8).line(14,33,196,33);doc.setFont('helvetica','bold').setFontSize(14).setTextColor(30).text(title,14,42);if(sub)doc.setFont('helvetica','normal').setFontSize(10).text(sub,14,48)}
function foot(doc){const n=doc.getNumberOfPages();for(let p=1;p<=n;p++){doc.setPage(p);doc.setFontSize(8).setTextColor(120).text(`Creating Endless Memories!   Page ${p} of ${n}`,105,290,{align:'center'})}}
const table=(doc,y,head,body,extra)=>{autoTable(doc,{startY:y,head:[head],body,theme:'grid',headStyles:{fillColor:G},styles:{fontSize:9},margin:{left:14,right:14,bottom:16},...extra});return doc.lastAutoTable.finalY}
const client=(s)=>[['Client',s.info.client||'-'],['Phone',s.info.phone||'-'],['Event date',s.info.date||'-'],['Venue',s.info.venue||'-'],['Expected guests',String(s.info.guests||'-')]]
export async function quotationPdf(s){const doc=new jsPDF(),no='DC-'+new Date().toISOString().slice(0,10).replaceAll('-','')
 head(doc,'QUOTATION',`No. ${no}    Date ${new Date().toLocaleDateString('en-IN')}`);let y=table(doc,53,['Detail','Value'],client(s))+6
 const {rows:all,sub,gst,total}=quoteLines(s)
 for(const f of [...new Set(all.map(r=>r.f))]){const rows=all.filter(r=>r.f===f),t=rows.reduce((a,r)=>a+r.q*r.rate,0)
  y=table(doc,y,[f,'Qty','Rate','Amount'],rows.map(r=>[r.n,r.q,rs(r.rate),rs(r.q*r.rate)]),{foot:[['Total','','',rs(t)]],footStyles:{fillColor:[236,232,218],textColor:20},showFoot:'lastPage',columnStyles:{1:{halign:'right'},2:{halign:'right'},3:{halign:'right'}}})+6}
 y=table(doc,y,['Summary','Amount'],[['Items',rs(sub)],['Transport',rs(s.transport)],['Labour and installation',rs(s.labour)],['Discount','- '+rs(s.discount)],[`GST ${s.gst}%`,rs(gst)],['GRAND TOTAL',rs(total)],['Advance received',rs(s.advance)],['Balance due',rs(total-s.advance)]],{columnStyles:{1:{halign:'right'}},pageBreak:'avoid'})+8
 if(y>235){doc.addPage();y=20}
 doc.setFontSize(10).setTextColor(30).text(['Terms and conditions','1. Quotation is valid for 15 days.','2. Booking is confirmed after the advance is received.','3. Changes after approval are charged separately.','4. Damage to rented items is charged at actual cost.'],14,y)
 doc.text(['Client signature: ____________________','','For Dreamcatcher Event Planner: ____________________'],14,y+36);foot(doc);await saveFile(doc.output('blob'),`Quotation-${s.info.client||'client'}.pdf`)}
function plan(F){const c=document.createElement('canvas'),k=1400/(F.L+10),x=c.getContext('2d');c.width=1400;c.height=(F.W+10)*k;x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.translate(700,c.height/2);x.scale(k,k)
 x.fillStyle='#f3ecdd';x.strokeStyle='#33261c';x.lineWidth=.8;x.fillRect(-F.L/2,-F.W/2,F.L,F.W);x.strokeRect(-F.L/2,-F.W/2,F.L,F.W);(F.walls||[]).forEach(([a,b,d,e])=>{x.beginPath();x.moveTo(a,b);x.lineTo(d,e);x.stroke()})
 const nums=tables(F).map(t=>t.id);x.textAlign='center';[...F.items].sort((a,b)=>(b.type==='carpet')-(a.type==='carpet')).forEach(i=>{x.save();x.translate(i.x,i.z);x.rotate(i.r*Math.PI/180);x.fillStyle=i.color;x.lineWidth=.25;x.beginPath()
  if(['table','rtable','round','fountain','plant','chandelier','post'].includes(i.shape))x.arc(0,0,i.w/2,0,7);else x.rect(-i.w/2,-i.d/2,i.w,i.d);if(i.full){x.setLineDash([3,2]);x.stroke()}else{x.fill();x.stroke()}x.restore()
  const n=nums.indexOf(i.id)+1;if(n||(i.w>6&&!i.full)){x.fillStyle=n?'#2a1a20':'#000';x.font=`bold ${n?3:2}px sans-serif`;x.fillText(n||i.name,i.x,i.z+1)}})
 x.fillStyle='#000';x.font='2.5px sans-serif';x.fillText(`${F.L} ft x ${F.W} ft. Entrance at the bottom.`,0,F.W/2+4);return c}
export async function layoutPdf(s,views){const doc=new jsPDF(),list=s.fns.filter(f=>f.items.length),logoI=await img(logo)
 head(doc,'EVENT LAYOUT AND DESIGN PLAN','Prepared for '+(s.info.client||'client'));doc.addImage(logoI,'JPEG',55,55,100,100);table(doc,165,['Detail','Value'],client(s))
 table(doc,doc.lastAutoTable.finalY+5,['Function','Venue','Items','Guest seats','Schedule'],list.map(F=>[F.name,`${F.L} x ${F.W} ft`,F.items.length,F.items.reduce((a,i)=>a+i.seats,0),(F.when||'-').replace('T',' ')]))
 for(const F of list){doc.addPage();const seats=F.items.reduce((a,i)=>a+i.seats,0);head(doc,F.name+': 2D floor plan',`${F.L} x ${F.W} ft, ${F.items.length} items, ${seats} seats`)
  const c=plan(F),w=Math.min(182,180*c.width/c.height);doc.addImage(c.toDataURL('image/jpeg',.9),'JPEG',105-w/2,53,w,w*c.height/c.width)
  let y=58+w*c.height/c.width;doc.setFontSize(10).text(doc.splitTextToSize(`How to read this plan: the entrance is at the bottom and the stage side is at the top. Numbers are guest table numbers. All sizes are in feet. This function has ${tables(F).length} numbered tables and ${seats} seats.`,182),14,Math.min(y,270))
  if(views[F.name]){doc.addPage();head(doc,F.name+': 3D view','Computer preview. Final materials and colours may differ.');const v=await img(views[F.name]),h=182*v.height/v.width;doc.addImage(views[F.name],'JPEG',14,54,182,Math.min(h,220))}
  doc.addPage();head(doc,F.name+': what is placed and where');const m={};F.items.forEach(i=>{const e=(m[i.name]??={i,q:0,z:new Set()});e.q++;e.z.add(zone(i,F))})
  table(doc,48,['Item','Qty','Size W x D x H (ft)','Location','Purpose'],Object.entries(m).map(([n,e])=>[n,e.q,`${e.i.w} x ${e.i.d} x ${e.i.h}`,[...e.z].join('; '),ABOUT[e.i.cat]||'Custom item chosen for this event.']),{columnStyles:{3:{cellWidth:42},4:{cellWidth:52}}})
  const g=tables(F).map((t,k)=>[`Table ${k+1}`,s.guests.filter(x=>x.table===t.id).map(x=>x.name).join(', ')]).filter(r=>r[1]);if(g.length)table(doc,doc.lastAutoTable.finalY+6,['Table','Guests'],g)}
 foot(doc);await saveFile(doc.output('blob'),`Layout-${s.info.client||'client'}.pdf`)}
