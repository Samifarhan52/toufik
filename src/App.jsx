import {useState,useEffect,useRef} from 'react'
import {MessageCircle,Menu,X,Phone,Wrench,CheckCircle2,Sparkles,Gem,Home as HomeIcon,Building2,Store,Factory,ChevronDown,ArrowUpRight,Palette,Check,Eye} from 'lucide-react'

// Edit these for the real client
const NAME='Aurum Interiors', PHONE='917676808068', PHONE_DISPLAY='+91 76768 08068'
const wa=(t='Hello Aurum Interiors, I would like a free POP site visit and quote.')=>`https://wa.me/${PHONE}?text=${encodeURIComponent(t)}`
const img=name=>`/images/${name}.jpg`
const BACKUP=img('hero')
const Pic=({id,alt})=>
 <img src={img(id)} alt={alt} loading="lazy" decoding="async" onError={e=>{e.target.onerror=null;e.target.src=BACKUP}}/>

const designs=[
 {id:'obsidian',name:'Obsidian Gold',badge:'Current Default',best:'Luxury Homes & Studios',tag:'Cove-Light Curtain',
  desc:'Deep obsidian charcoal with champagne gold cove lighting, warm upward glides, and classic serif polish.',
  motion:'Curtain: Vertical wipe · Scroll: Soft glide · Hover: Glowing cove frame · Button: Gold halo sweep',img:'hero',
  swatches:['#121110','#c9a45c','#d9ccb4','#ffd99a'],themeColor:'#121110'},
 {id:'ivory',name:'Ivory Gallery',badge:'Daylight Editorial',best:'Architects & Modern Villas',tag:'Double Shutter',
  desc:'Bright limestone gallery canvas with crisp ink typography, airy editorial slide reveals, and calm floating cards.',
  motion:'Curtain: Horizontal shutter · Scroll: Slide-in · Hover: Paper lift · Button: Underline sweep',img:'gallery-cove',
  swatches:['#f6f2eb','#1a1816','#9e6d3b','#e6dccb'],themeColor:'#f6f2eb'},
 {id:'blueprint',name:'Blueprint Studio',badge:'Technical CAD',best:'Offices, Builders & Industry',tag:'CAD Scanline',
  desc:'Architectural slate navy with drafting grid lines, crisp monospace labels, corner reticles, and scan reveals.',
  motion:'Curtain: CAD scan sweep · Scroll: Inset draw · Hover: Crosshair reticles · Button: Corner brackets',img:'gallery-office',
  swatches:['#0d1824','#e4a45e','#d6e2ec','#16283c'],themeColor:'#0d1824'},
 {id:'terracotta',name:'Terracotta Courtyard',badge:'Venetian Plaster',best:'Boutiques, Cafes & Homes',tag:'Arch Iris Bloom',
  desc:'Warm limewash sand and burnt terracotta with rounded arch geometry, organic blur-focus entries, and buoyant lifts.',
  motion:'Curtain: Iris arch bloom · Scroll: Blur-to-sharp · Hover: Deeper arch curve · Button: Buoyant pill lift',img:'gallery-showroom',
  swatches:['#efe5d8','#a45136','#281c16','#d7b59a'],themeColor:'#efe5d8'},
 {id:'emerald',name:'Emerald Atelier',badge:'Royal Deco',best:'Grand Villas & Banquet Halls',tag:'Velvet Diagonal',
  desc:'Deep forest emerald and satin brass with Art Deco double frames, sweeping spotlights, and metallic shimmers.',
  motion:'Curtain: Diagonal split · Scroll: Unmask rise · Hover: Brass beam sweep · Button: Metallic shimmer',img:'gallery-bedroom',
  swatches:['#0d1b16','#d4b56a','#f4efe2','#183027'],themeColor:'#0d1b16'},
 {id:'mono',name:'Monochrome Studio',badge:'Brutalist Minimal',best:'Design-Led Commercial Brands',tag:'Split Flash',
  desc:'Stark black & white editorial sharpness with kinetic marquee ticker, skew-snap scrolls, and hard offset shadows.',
  motion:'Curtain: Vertical slice · Scroll: Skew-snap · Hover: Color flash invert · Button: Offset shadow jump',img:'gallery-moldings',
  swatches:['#0a0a0a','#ffffff','#9e9e9e','#1b1b1b'],themeColor:'#0a0a0a'}]

const filters=['All','Homes','Offices','Commercial']
const gallery=[
 ['gallery-cove','Tray & Cove False Ceilings','wide',['Homes','Offices'],'POP False Ceilings','Homes'],
 ['gallery-lighting','Warm Cove & Profile Lighting','tall',['Homes'],'Cove & Light Fixing','Lighting'],
 ['gallery-living','Living Room POP Finishing','',['Homes'],'POP False Ceilings','Homes'],
 ['gallery-moldings','POP Moldings & Feature Walls','',['Homes','Commercial'],'POP Designer & Moldings','Moldings'],
 ['gallery-painting','Wall Punning & Smooth Painting','',['Homes','Offices'],'Painting & Surface Finish','Finishing'],
 ['gallery-bedroom','Layered Bedroom Ceilings','wide',['Homes'],'POP False Ceilings','Homes'],
 ['gallery-office','Corporate & Reception Interiors','wide',['Offices','Commercial'],'Commercial & Industrial POP','Offices'],
 ['gallery-showroom','Open-Plan Showroom Ceilings','',['Commercial'],'Commercial & Industrial POP','Commercial']]

const sectors=[
 [HomeIcon,'Homes & Villas','Living rooms, bedrooms, kitchens, pooja rooms, arches & fluted TV walls.'],
 [Building2,'Corporate Offices','Workstations, boardrooms, reception lobbies & clean false ceiling grids.'],
 [Store,'Showrooms & Retail','Boutiques, jewelry stores, auto showrooms & spotlight display ceilings.'],
 [Factory,'Hotels & Industries','Banquet halls, restaurants, clinics, schools & large-span commercial interiors.']]

const services=[
 ['POP False Ceilings','Custom-cast Plaster of Paris ceilings built on rigid GI framing for level, crack-resistant results.','service-worker',['Single & multi-layer tray designs','Curved, circular & coffered ceilings','Clean AC vent & curtain pelmet recesses']],
 ['POP Designer & Moldings','Architectural Plaster of Paris detailing that turns plain rooms and halls into statement spaces.','service-designer',['Cornices, beading & ceiling roses','3D feature walls, arches & niches','Custom site-cast patterns & logos']],
 ['Wall Punning & Styling','Seamless Plaster of Paris wall leveling and decorative styling before your final paint coat.','gallery-moldings',['Mirror-smooth POP wall punning','Undulation & crack correction','Minimal, modern & classic styling']],
 ['Painting & Surface Finish','Clean, even coating systems that protect POP work and deliver sharp, durable color.','gallery-painting',['Alkali-resistant primer & putty prep','Matte, silk & washable emulsions','Covered floors & sharp edge taping']],
 ['Cove & Light Fixing','Integrated lighting installation planned alongside the ceiling for glare-free ambience.','gallery-lighting',['Warm LED strip coves & profile lights','Recessed downlights & spot tracks','Chandelier & pendant hook reinforcement']],
 ['Commercial & Industrial POP','Scalable teams equipped for large-area false ceilings, lobbies, clinics, and fast-track handovers.','gallery-office',['High-speed framing & gang casting','Offices, showrooms, hospitals & halls','Schedule-committed turnkey execution']]]

const process=[
 ['01','Site Visit & Measurement','Free inspection of ceiling height, wiring lines, beams, and space requirements.'],
 ['02','Design & Clear Estimate','Practical POP layout options with transparent material and labor pricing.'],
 ['03','Framing & POP Casting','Sturdy GI channels, wire mesh, pure Plaster of Paris casting, and crisp edges.'],
 ['04','Lights, Paint & Handover','Lighting cutouts, priming, finishing coat, and a spotless site on delivery.']]

const points=[
 [Wrench,'Fully equipped','Complete GI framing, mixing, laser-leveling & finishing gear.'],
 [CheckCircle2,'End-to-end execution','From bare slab to POP, painting, and final lights under one team.'],
 [Sparkles,'Clean workmanship','Protected floors, sharp corners, and neat daily housekeeping.'],
 [Gem,'Pure POP quality','Grade-one Plaster of Paris for smooth, long-lasting strength.']]

const craftChecks=[
 'Pure Plaster of Paris — smooth, seamless & joint-free',
 'Laser-leveled GI channel framework built to stay rigid',
 'Custom curves, moldings, arches & hidden cove channels',
 'Scaled for apartments, offices, showrooms & industrial halls']

const faqs=[
 ['What is Plaster of Paris (POP) used for in buildings?','Plaster of Paris is a fine white gypsum-based powder mixed with water that sets into a smooth, rigid architectural surface. It is widely used for false ceilings, wall punning (leveling), decorative cornices, arches, moldings, and hidden lighting coves across homes, offices, and commercial buildings.'],
 ['Do you take up offices, showrooms, and industrial projects?','Yes. Beyond residential homes and villas, our team handles corporate offices, conference rooms, retail showrooms, hotels, restaurants, clinics, schools, and large-span commercial interiors.'],
 ['How long does a typical POP ceiling installation take?','A standard bedroom or living room takes roughly 2–4 days for framing and casting, plus curing time before final painting and light fixing. Larger offices and commercial floors are scheduled in phased zones for fast delivery.'],
 ['How do I get an accurate quotation?','Click "Get a Free Quote" and send your name, space type, service, and location on WhatsApp. We arrange a free site measurement and share a clear estimate.']]

const spaceTypes=['Home / Apartment','Office / Workspace','Showroom / Retail','Hotel / Restaurant','Factory / Other Industry']
const stats=[['Pure POP','Gypsum-based finish'],['4 Sectors','Homes to industry'],['6 Services','Slab to final light'],['Free Visit','Site quote via WhatsApp']]

const getPage=()=>{
 if(location.hash==='#/services')return'services'
 if(location.hash==='#/designs')return'designs'
 return'home'
}
const getSavedTheme=()=>{
 try{
  const v=localStorage.getItem('aurum-theme')
  return designs.some(d=>d.id===v)?v:'obsidian'
 }catch{return'obsidian'}
}

function Intro({done,label='Plaster of Paris · Ceilings · Light',mode='boot'}){
 useEffect(()=>{
  const reduce=matchMedia?.('(prefers-reduced-motion: reduce)').matches
  if(reduce){done();return}
  const t=setTimeout(done,mode==='switch'?1050:1500)
  return()=>clearTimeout(t)
 },[done,mode])
 return <div className={`intro ${mode==='switch'?'intro-switch':''}`.trim()} aria-hidden="true">
  <div className="intro-mark">
   <span className="intro-word">{NAME}</span>
   <i className="intro-line"/>
   <span className="intro-sub">{label}</span>
  </div>
 </div>
}

function useReveal(key){
 useEffect(()=>{
  const els=[...document.querySelectorAll('.reveal')]
  if(!els.length)return
  if(matchMedia?.('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver' in window)){
   els.forEach(e=>e.classList.add('in'));return
  }
  const io=new IntersectionObserver(es=>es.forEach(e=>{
   if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}
  }),{threshold:.08,rootMargin:'0px 0px -28px 0px'})
  els.forEach(e=>io.observe(e))
  return()=>io.disconnect()
 },[key])
}

function Quote({close,initialService,themeName}){
 const [f,set]=useState({name:'',space:spaceTypes[0],service:initialService||services[0][0],place:''})
 const up=k=>e=>set({...f,[k]:e.target.value})
 useEffect(()=>{
  const k=e=>e.key==='Escape'&&close()
  const prev=document.body.style.overflow
  document.body.style.overflow='hidden'
  addEventListener('keydown',k)
  return()=>{document.body.style.overflow=prev;removeEventListener('keydown',k)}
 },[close])
 return <div className="modal" role="dialog" aria-modal="true" aria-labelledby="quote-title" onClick={close}>
  <form onClick={e=>e.stopPropagation()} onSubmit={e=>{
   e.preventDefault()
   const msg=`Hello ${NAME}, I'd like a free POP quote.\nName: ${f.name.trim()}\nSpace: ${f.space}\nService: ${f.service}\nLocation: ${f.place.trim()}\nPreferred Look: ${themeName}`
   window.open(wa(msg),'_blank','noopener,noreferrer')
   close()
  }}>
   <button type="button" className="x" onClick={close} aria-label="Close"><X/></button>
   <span className="eyebrow modal-eye">Free Site Measurement</span>
   <h3 id="quote-title">Get a free quote</h3>
   <label>Your name<input required autoComplete="name" enterKeyHint="next" placeholder="Your full name" value={f.name} onChange={up('name')}/></label>
   <label>Space type<select value={f.space} onChange={up('space')}>{spaceTypes.map(s=><option key={s}>{s}</option>)}</select></label>
   <label>Service needed<select value={f.service} onChange={up('service')}>{services.map(s=><option key={s[0]}>{s[0]}</option>)}</select></label>
   <label>Area or city<input required enterKeyHint="send" placeholder="Area, locality or city" value={f.place} onChange={up('place')}/></label>
   <button className="btn gold">Send on WhatsApp</button>
   <a className="modal-call" href={`tel:+${PHONE}`}><Phone size={15}/> Or call directly: {PHONE_DISPLAY}</a>
  </form>
 </div>
}

const Marquee=()=>
 <div className="ticker" aria-hidden="true">
  <div className="ticker-track">
   {[0,1].map(k=><span key={k}>Plaster of Paris ✦ False Ceilings ✦ Wall Moldings ✦ Cove Lighting ✦ Corporate Offices ✦ Retail Showrooms ✦ Smooth Painting ✦ </span>)}
  </div>
 </div>

const Points=()=><section className="points">{points.map(([I,t,d],i)=><div key={t} className="reveal" style={{'--d':`${i*70}ms`}}><I/><h3>{t}</h3><p>{d}</p></div>)}</section>

const Faq=()=><section className="faq-sec">
 <div className="head reveal"><div><span className="eyebrow">Common Questions</span><h2>Everything about our POP work</h2></div><p>Clear answers before we measure your space.</p></div>
 <div className="faqs reveal">{faqs.map(([q,a])=><details key={q}><summary>{q}<ChevronDown size={18}/></summary><p>{a}</p></details>)}</div>
</section>

function Home({quote,intro,theme}){
 const [cat,setCat]=useState('All')
 const shown=cat==='All'?gallery:gallery.filter(g=>g[3].includes(cat))
 return <>
  <header className="hero">
   <div className="bg" style={{backgroundImage:`url(${img('hero')})`}}/>
   <div className="hero-copy">
    <span className={intro?'eyebrow enter d1':'eyebrow enter e1'}>Plaster of Paris Specialists</span>
    <h1 className={intro?'enter d1':'enter e1'}>Precision POP Ceilings & Wall Designs.</h1>
    <p className={intro?'enter d2':'enter e2'}>Hand-crafted Plaster of Paris false ceilings, decorative moldings, smooth wall punning, painting, and cove lighting for homes, offices, showrooms, and industries.</p>
    <div className={intro?'row enter d3':'row enter e3'}>
     <button className="btn gold" onClick={()=>quote()}>Get a Free Quote</button>
     <button className="btn" onClick={()=>document.getElementById('work')?.scrollIntoView({behavior:'smooth'})}>Explore Our Work</button>
    </div>
    <div className={intro?'stats enter d3':'stats enter e3'}>
     {stats.map(([k,v])=><div key={k}><strong>{k}</strong><span>{v}</span></div>)}
    </div>
   </div>
  </header>

  {theme==='mono'&&<Marquee/>}

  <section id="sectors" className="sectors-sec">
   <div className="head reveal"><div><span className="eyebrow">Beyond Homes</span><h2>Built for every sector</h2></div><p>From private residences to commercial floors and industrial spaces.</p></div>
   <div className="sectors">{sectors.map(([I,t,d],i)=><div key={t} className="sector reveal" style={{'--d':`${i*70}ms`}}><I/><h3>{t}</h3><p>{d}</p></div>)}</div>
  </section>

  <section id="work">
   <div className="head reveal">
    <div><span className="eyebrow">Design Gallery</span><h2>Plaster of Paris in every form</h2></div>
    <div className="tabs" role="tablist" aria-label="Filter gallery">
     {filters.map(f=><button key={f} type="button" role="tab" aria-selected={cat===f} className={cat===f?'tab on':'tab'} onClick={()=>setCat(f)}>{f}</button>)}
    </div>
   </div>
   <div className={cat==='All'?'gallery':'gallery filtered'}>
    {shown.map(([id,t,c,,svc,badge],i)=><figure key={t} className={`${cat==='All'?c:''} reveal in`.trim()} style={{'--d':`${(i%4)*50}ms`}} onClick={()=>quote(svc)} role="button" tabIndex={0} onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();quote(svc)}}} aria-label={`Request quote for ${t}`}>
     <Pic id={id} alt={t}/>
     <span className="tag">{badge}</span>
     <figcaption><span>{t}</span><small>Request quote <ArrowUpRight size={14}/></small></figcaption>
    </figure>)}
   </div>
  </section>

  <section className="craft">
   <div className="frame reveal"><Pic id="craft-pop" alt="Smooth Plaster of Paris ceiling finish"/></div>
   <div className="reveal" style={{'--d':'110ms'}}>
    <span className="eyebrow">Why Plaster of Paris</span>
    <h2>The finish is in the details</h2>
    <p>Mixed cleanly from pure white gypsum powder and water, Plaster of Paris lets us sculpt razor-sharp corners, flowing curves, and mirror-smooth ceilings across residential and commercial spaces.</p>
    <ul className="checks">{craftChecks.map(c=><li key={c}><CheckCircle2 size={18}/><span>{c}</span></li>)}</ul>
    <div className="row">
     <a className="btn" href="#/services">Explore all 6 services</a>
     <a className="btn ghost-link" href="#/designs"><Palette size={17}/> Switch website style</a>
    </div>
   </div>
  </section>

  <section id="process" className="process-sec">
   <div className="head reveal"><div><span className="eyebrow">How We Work</span><h2>Four clean steps to handover</h2></div><p>Clear scheduling, honest pricing, and zero guesswork.</p></div>
   <div className="steps">{process.map(([n,t,d],i)=><div key={n} className="step reveal" style={{'--d':`${i*70}ms`}}><span className="num">{n}</span><h3>{t}</h3><p>{d}</p></div>)}</div>
  </section>

  <Points/>
  <Faq/>
 </>
}

function Services({quote,intro}){return <>
 <header className="page-head">
  <div className="bg" style={{backgroundImage:`url(${img('gallery-office')})`}}/>
  <div className="hero-copy">
   <span className={intro?'eyebrow enter d1':'eyebrow enter e1'}>Full-Scope POP Contracting</span>
   <h1 className={intro?'enter d1':'enter e1'}>One team, from bare slab to final light</h1>
   <p className={intro?'enter d2':'enter e2'}>Plaster of Paris ceilings, custom moldings, wall punning, painting, and lighting for residential, office, and industrial sites.</p>
  </div>
 </header>
 <section className="services">{services.map(([t,d,id,items],i)=><article key={t} className="reveal" style={{'--d':`${(i%3)*70}ms`}}>
  <div className="shot"><Pic id={id} alt={t}/></div>
  <div className="info">
   <h2>{t}</h2>
   <p>{d}</p>
   <ul className="mini">{items.map(it=><li key={it}>{it}</li>)}</ul>
   <button className="link" onClick={()=>quote(t)}>Get a quote for {t} <ArrowUpRight size={15}/></button>
  </div>
 </article>)}</section>
 <Points/>
 <Faq/>
</>}

function Designs({intro,theme,applyTheme}){
 return <>
  <header className="page-head designs-head">
   <div className="bg" style={{backgroundImage:`url(${img('craft-pop')})`}}/>
   <div className="hero-copy">
    <span className={intro?'eyebrow enter d1':'eyebrow enter e1'}>Live Style Showcase · 6 Concepts</span>
    <h1 className={intro?'enter d1':'enter e1'}>Choose the look that fits your brand</h1>
    <p className={intro?'enter d2':'enter e2'}>Tap any style below to transform this entire website live—complete with custom palette, typography feel, framing geometry, and signature motion.</p>
   </div>
  </header>

  <section className="designs-sec">
   <div className="head reveal">
    <div><span className="eyebrow">Interactive Concepts</span><h2>One business, six distinct directions</h2></div>
    <p>Switch live anytime to show your client how each style feels across Home & Services.</p>
   </div>

   <div className="designs-grid">
    {designs.map((d,i)=>{
     const active=theme===d.id
     return <article key={d.id} className={`dcard dcard-${d.id} reveal ${active?'is-active':''}`.trim()} style={{'--d':`${(i%3)*70}ms`}}>
      <div className={`dprev pv-${d.id}`} onClick={()=>applyTheme(d.id)} role="button" tabIndex={0} onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();applyTheme(d.id)}}} aria-label={`Preview ${d.name} design live`}>
       <img src={img(d.img)} alt={`${d.name} live preview`} loading="lazy" decoding="async"/>
       <div className="pv-fx" aria-hidden="true"/>
       <div className="pv-ui" aria-hidden="true">
        <div className="pv-nav"><b>AURUM</b><span/></div>
        <div className="pv-copy">
         <small>{d.tag}</small>
         <strong>Precision POP Ceilings</strong>
         <em className="pv-cta">Get Quote</em>
        </div>
       </div>
       <span className="pv-badge">{active?<><Check size={12}/> Active</>:d.badge}</span>
      </div>

      <div className="dbody">
       <div className="dtop">
        <div>
         <h3>{d.name}</h3>
         <span className="dbest">{d.best}</span>
        </div>
        <div className="swatches" aria-label="Color palette">
         {d.swatches.map(c=><i key={c} style={{background:c}} title={c}/>)}
        </div>
       </div>
       <p>{d.desc}</p>
       <div className="dmotion"><Sparkles size={14}/><span>{d.motion}</span></div>
       <div className="dactions">
        <button type="button" className={active?'btn gold':'btn'} onClick={()=>applyTheme(d.id,true)}>
         {active?<><Check size={16}/> Applied Live</>:<><Eye size={16}/> Preview Live</>}
        </button>
        <a className="dwa" href={wa(`Hello ${NAME}, I liked the "${d.name}" website design style. Please share details to proceed with this look.`)} target="_blank" rel="noreferrer" aria-label={`Send ${d.name} style on WhatsApp`}>
         <MessageCircle size={17}/><span>Choose</span>
        </a>
       </div>
      </div>
     </article>
    })}
   </div>
  </section>

  <section className="points">
   <div className="reveal"><Palette/><h3>Live switching</h3><p>Every button transforms the full site instantly—colors, borders, accents, and transitions.</p></div>
   <div className="reveal" style={{'--d':'70ms'}}><Sparkles/><h3>Signature motion</h3><p>Each concept carries its own animation personality, from cove-light wipes to blueprint scans.</p></div>
   <div className="reveal" style={{'--d':'140ms'}}><Building2/><h3>Sector-matched</h3><p>Pick refined serif gold for homes, drafting slate for offices & industry, or royal emerald for villas.</p></div>
   <div className="reveal" style={{'--d':'210ms'}}><CheckCircle2/><h3>Ready to ship</h3><p>Your chosen look is saved right in the browser and sends straight to WhatsApp with one tap.</p></div>
  </section>
 </>
}

export default function App(){
 const [page,setPage]=useState(getPage),[menu,setMenu]=useState(false),[qSvc,setQSvc]=useState(null),[solid,setSolid]=useState(false)
 const [theme,setTheme]=useState(getSavedTheme)
 const [overlay,setOverlay]=useState({show:true,mode:'boot',label:'Plaster of Paris · Ceilings · Light'})
 const first=useRef(true)
 const activeDesign=designs.find(d=>d.id===theme)||designs[0]

 useReveal(`${page}-${theme}`)

 useEffect(()=>{
  const root=document.documentElement
  if(theme==='obsidian')root.removeAttribute('data-theme')
  else root.setAttribute('data-theme',theme)
  const meta=document.querySelector('meta[name="theme-color"]')
  if(meta)meta.setAttribute('content',activeDesign.themeColor)
  try{localStorage.setItem('aurum-theme',theme)}catch{}
 },[theme,activeDesign.themeColor])

 useEffect(()=>{
  const h=()=>{first.current=false;setPage(getPage());setMenu(false);scrollTo({top:0,behavior:'instant'})}
  const s=()=>{
   setSolid(scrollY>40)
   const h=document.documentElement.scrollHeight-innerHeight
   document.documentElement.style.setProperty('--prog',h>0?String(Math.min(1,Math.max(0,scrollY/h))):'0')
  }
  const k=e=>{if(e.key==='Escape')setMenu(false)}
  addEventListener('hashchange',h);addEventListener('scroll',s,{passive:true});addEventListener('keydown',k)
  s()
  return()=>{removeEventListener('hashchange',h);removeEventListener('scroll',s);removeEventListener('keydown',k)}
 },[])
 useEffect(()=>{
  document.body.style.overflow=menu?'hidden':''
  return()=>{document.body.style.overflow=''}
 },[menu])

 const applyTheme=(id,goHome=false)=>{
  const next=designs.find(d=>d.id===id)||designs[0]
  setTheme(next.id)
  setOverlay({show:true,mode:'switch',label:`${next.name} · ${next.tag}`})
  if(goHome)setTimeout(()=>{if(location.hash!=='#/'){location.hash='#/'}},280)
 }
 const quote=(svc='')=>setQSvc(svc)
 return <>
  <div className="scroll-bar" aria-hidden="true"/>
  <nav className={`${solid||menu?'solid':''} nav-in`.trim()}>
   <a className="logo" href="#/" onClick={()=>setMenu(false)}>{NAME}<small>POP & INTERIORS</small></a>
   <button type="button" className="burger" onClick={()=>setMenu(!menu)} aria-label="Menu" aria-expanded={menu} aria-controls="main-nav">{menu?<X/>:<Menu/>}</button>
   <div id="main-nav" className={menu?'links open':'links'}>
    <a className={page==='home'?'on':''} href="#/" onClick={()=>setMenu(false)}>Home</a>
    <a className={page==='services'?'on':''} href="#/services" onClick={()=>setMenu(false)}>Services</a>
    <a className={page==='designs'?'on':''} href="#/designs" onClick={()=>setMenu(false)}>Designs</a>
    <button className="btn gold small" onClick={()=>{setMenu(false);quote()}}>Get a Quote</button>
   </div>
  </nav>
  {menu&&<div className="backdrop" aria-hidden="true" onClick={()=>setMenu(false)}/>}
  <main>
   {page==='home'&&<Home quote={quote} intro={first.current} theme={theme}/>}
   {page==='services'&&<Services quote={quote} intro={first.current}/>}
   {page==='designs'&&<Designs intro={first.current} theme={theme} applyTheme={applyTheme}/>}
  </main>
  <section className="cta reveal">
   <span className="eyebrow">Ready When You Are</span>
   <h2>Planning a home, office, or commercial POP project?</h2>
   <p>Book a free site visit and get a clear Plaster of Paris quotation straight on WhatsApp.</p>
   <div className="row cta-row">
    <button className="btn gold" onClick={()=>quote()}>Get a Free Quote</button>
    <a className="btn" href={`tel:+${PHONE}`}><Phone size={17}/> Call {PHONE_DISPLAY}</a>
   </div>
  </section>
  <footer>
   <div><span className="logo">{NAME}</span><p>Plaster of Paris (POP) ceilings, wall designs, painting & lighting for homes, offices, showrooms & industries.</p></div>
   <div><strong className="ft-h">Explore</strong><a href="#/">Home</a><a href="#/services">Services</a><a href="#/designs">Design Styles</a></div>
   <div><strong className="ft-h">Sectors</strong><span>Homes & Villas</span><span>Corporate Offices</span><span>Showrooms & Industries</span></div>
   <div><strong className="ft-h">Contact</strong><a className="tel" href={`tel:+${PHONE}`}><Phone size={16}/> {PHONE_DISPLAY}</a><a className="tel" href={wa()} target="_blank" rel="noreferrer"><MessageCircle size={16}/> WhatsApp Quote</a><small>© {new Date().getFullYear()} {NAME}</small></div>
  </footer>
  {theme!=='obsidian'&&page!=='designs'&&<a className="style-chip" href="#/designs"><Palette size={15}/><span>{activeDesign.name}</span></a>}
  <a className="wa" href={wa()} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><MessageCircle/></a>
  {overlay.show&&<Intro key={`${overlay.mode}-${theme}`} mode={overlay.mode} label={overlay.label} done={()=>setOverlay(o=>({...o,show:false}))}/>}
  {qSvc!==null&&<Quote initialService={qSvc} themeName={activeDesign.name} close={()=>setQSvc(null)}/>}
 </>
}
