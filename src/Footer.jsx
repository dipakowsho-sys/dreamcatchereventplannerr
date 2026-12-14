import logo from './logo.jpg'
export const INSTA='https://www.instagram.com/dreamcatcher_event_planner/'
const ADDRESS='F-36, Rama Business Hub, Deesa, Banaskantha, Gujarat 385535',Q=encodeURIComponent(ADDRESS),MAP='https://www.google.com/maps/search/?api=1&query='+Q,WA='https://wa.me/919265951388?text='+encodeURIComponent('Hello Dreamcatcher, I want to plan an event.')
const A=({href,children,className=''})=><a href={href} target="_blank" rel="noopener noreferrer" className={'hover:text-gold '+className}>{children}</a>
const Insta=()=><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>
export default function Footer({onStart}){const go=id=>document.getElementById(id)?.scrollIntoView()
 return <>
 <section id="Contact" className="px-6 md:px-20 py-12 grid md:grid-cols-2 gap-8 bg-ivory">
  <div className="space-y-4"><h2 className="text-3xl font-bold">Visit or talk to us</h2><p className="text-lg">{ADDRESS}</p>
   <p>Owner: Kalpesh I. Gauswami<br/>Phone: <a className="underline" href="tel:+919265951388">9265951388</a><br/>Instagram contact: <a className="underline" href="tel:+919016792728">9016792728</a></p>
   <div className="flex flex-wrap gap-3">{[[WA,'WhatsApp us'],[INSTA,'Follow on Instagram'],[MAP,'Get directions']].map(([h,t])=><a key={t} href={h} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-wine text-white px-4 py-2">{t}</a>)}</div></div>
  <iframe title="Office location map" src={`https://www.google.com/maps?q=${Q}&output=embed`} className="w-full h-80 rounded-2xl border-0 shadow-lg bg-white" loading="lazy"/>
 </section>
 <footer className="bg-night text-ivory px-6 md:px-20 pt-12 pb-6">
  <div className="border-b border-gold/30 pb-8 mb-8 flex flex-wrap items-center justify-between gap-4"><h3 className="font-serif text-3xl">Your celebration starts with a plan.</h3><button onClick={onStart} className="rounded-lg bg-gold text-night font-bold px-6 py-3">Start designing</button></div>
  <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
   <div><img src={logo} alt="Dreamcatcher logo" className="w-24 rounded-xl mb-3"/><b className="text-lg">Dreamcatcher Event Planner</b><p className="text-sm opacity-80">Creating Endless Memories! Wedding, corporate and social events. Travel across the globe.</p><A href={INSTA} className="inline-flex items-center gap-2 mt-3"><Insta/>@dreamcatcher_event_planner</A></div>
   <div><h4 className="font-bold text-gold mb-3">Quick links</h4>{['Services','Gallery','Features','Contact'].map(n=><button key={n} onClick={()=>go(n)} className="block py-1 hover:text-gold">{n}</button>)}</div>
   <div><h4 className="font-bold text-gold mb-3">Our services</h4>{['Wedding decoration','Stage and mandap design','Furniture and seating','Lighting and sound','Catering layout','Corporate events'].map(n=><p key={n} className="py-1">{n}</p>)}</div>
   <div><h4 className="font-bold text-gold mb-3">Contact</h4><p className="py-1"><A href={MAP}>{ADDRESS}</A></p><p className="py-1"><a href="tel:+919265951388">9265951388</a></p><p className="py-1"><A href={WA}>WhatsApp</A></p><p className="py-1"><A href={INSTA}>Instagram</A></p></div>
  </div>
  <p className="text-center text-xs opacity-70 mt-10">© {new Date().getFullYear()} Dreamcatcher Event Planner. All rights reserved.</p>
 </footer></>}
