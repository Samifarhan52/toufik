import {useState,useEffect,useRef} from 'react'
import {MessageCircle,Menu,X,Phone,Wrench,CheckCircle2,Sparkles,Gem,Home as HomeIcon,Building2,Store,Factory,ChevronDown,ArrowUpRight} from 'lucide-react'

// Edit these for the real client
const NAME='Aurum Interiors', PHONE='917676808068', PHONE_DISPLAY='+91 76768 08068'
const wa=(t='Hello Aurum Interiors, I would like a free POP site visit and quote.')=>`https://wa.me/${PHONE}?text=${encodeURIComponent(t)}`
const img=(id,w=1200)=>`https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`
const BACKUP=img('1600210492486-724fe5c67fb0',900)
const Pic=({id,alt,sizes='(max-width:640px) 100vw, (max-width:900px) 50vw, 33vw'})=>
 <img src={img(id,960)} srcSet={`${img(id,480)} 480w, ${img(id,960)} 960w, ${img(id,1440)} 1440w`} sizes={sizes} alt={alt} loading="lazy" decoding="async" onError={e=>{e.target.onerror=null;e.target.srcset='';e.target.src=BACKUP}}/>

const filters=['All','Homes','Offices','Commercial']
const gallery=[
 ['1600607687939-ce8a6c25118c','Tray & Cove False Ceilings','wide',['Homes','Offices'],'POP False Ceilings','Homes'],
 ['1513694203232-719a280e022f','Warm Cove & Profile Lighting','tall',['Homes'],'Cove & Light Fixing','Lighting'],
 ['1618221195710-dd6b41faaea6','Living Room POP Finishing','',['Homes'],'POP False Ceilings','Homes'],
 ['1616486338812-3dadae4b4ace','POP Moldings & Feature Walls','',['Homes','Commercial'],'POP Designer & Moldings','Moldings'],
 ['1562259949-e8e7689d7828','Wall Punning & Smooth Painting','',['Homes','Offices'],'Painting & Surface Finish','Finishing'],
 ['1616137466211-f939a420be84','Layered Bedroom Ceilings','wide',['Homes'],'POP False Ceilings','Homes'],
 ['1600566753086-00f18fb6b3ea','Corporate & Reception Interiors','wide',['Offices','Commercial'],'Commercial & Industrial POP','Offices'],
 ['1600607687920-4e2a09cf159d','Open-Plan Showroom Ceilings','',['Commercial'],'Commercial & Industrial POP','Commercial']]

const sectors=[
 [HomeIcon,'Homes & Villas','Living rooms, bedrooms, kitchens, pooja rooms, arches & fluted TV walls.'],
 [Building2,'Corporate Offices','Workstations, boardrooms, reception lobbies & clean false ceiling grids.'],
 [Store,'Showrooms & Retail','Boutiques, jewelry stores, auto showrooms & spotlight display ceilings.'],
 [Factory,'Hotels & Industries','Banquet halls, restaurants, clinics, schools & large-span commercial interiors.']]

const services=[
 ['POP False Ceilings','Custom-cast Plaster of Paris ceilings built on rigid GI framing for level, crack-resistant results.','1589939705384-5185137a7f0f',['Single & multi-layer tray designs','Curved, circular & coffered ceilings','Clean AC vent & curtain pelmet recesses']],
 ['POP Designer & Moldings','Architectural Plaster of Paris detailing that turns plain rooms and halls into statement spaces.','1503387762-592deb58ef4e',['Cornices, beading & ceiling roses','3D feature walls, arches & niches','Custom site-cast patterns & logos']],
 ['Wall Punning & Styling','Seamless Plaster of Paris wall leveling and decorative styling before your final paint coat.','1615874959474-d609969a20ed',['Mirror-smooth POP wall punning','Undulation & crack correction','Minimal, modern & classic styling']],
 ['Painting & Surface Finish','Clean, even coating systems that protect POP work and deliver sharp, durable color.','1562259949-e8e7689d7828',['Alkali-resistant primer & putty prep','Matte, silk & washable emulsions','Covered floors & sharp edge taping']],
 ['Cove & Light Fixing','Integrated lighting installation planned alongside the ceiling for glare-free ambience.','1524758631624-e2822e304c36',['Warm LED strip coves & profile lights','Recessed downlights & spot tracks','Chandelier & pendant hook reinforcement']],
 ['Commercial & Industrial POP','Scalable teams equipped for large-area false ceilings, lobbies, clinics, and fast-track handovers.','1600566753086-00f18fb6b3ea',['High-speed framing & gang casting','Offices, showrooms, hospitals & halls','Schedule-committed turnkey execution']]]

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

function Intro({done}){
 useEffect(()=>{
  const reduce=matchMedia?.('(prefers-reduced-motion: reduce)').matches
  if(reduce){done();return}
  const t=setTimeout(done,1500)
  return()=>clearTimeout(t)
 },[done])
 return <div className="intro" aria-hidden="true">
  <div className="intro-mark">
   <span className="intro-word">{NAME}</span>
   <i className="intro-line"/>
   <span className="intro-sub">Plaster of Paris · Ceilings · Light</span>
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
  }),{threshold:.1,rootMargin:'0px 0px -36px 0px'})
  els.forEach(e=>io.observe(e))
  return()=>io.disconnect()
 },[key])
}

function Quote({close,initialService}){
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
   const msg=`Hello ${NAME}, I'd like a free POP quote.\nName: ${f.name.trim()}\nSpace: ${f.space}\nService: ${f.service}\nLocation: ${f.place.trim()}`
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

const Points=()=><section className="points">{points.map(([I,t,d],i)=><div key={t} className="reveal" style={{'--d':`${i*70}ms`}}><I/><h3>{t}</h3><p>{d}</p></div>)}</section>

const Faq=()=><section className="faq-sec">
 <div className="head reveal"><div><span className="eyebrow">Common Questions</span><h2>Everything about our POP work</h2></div><p>Clear answers before we measure your space.</p></div>
 <div className="faqs reveal">{faqs.map(([q,a])=><details key={q}><summary>{q}<ChevronDown size={18}/></summary><p>{a}</p></details>)}</div>
</section>

function Home({quote,intro}){
 const [cat,setCat]=useState('All')
 const shown=cat==='All'?gallery:gallery.filter(g=>g[3].includes(cat))
 return <>
  <header className="hero">
   <div className="bg" style={{backgroundImage:`url(${img('1600210492486-724fe5c67fb0',1800)})`}}/>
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
     <Pic id={id} alt={t} sizes={cat==='All'&&c==='wide'?'(max-width:900px) 100vw, 50vw':'(max-width:640px) 50vw, 25vw'}/>
     <span className="tag">{badge}</span>
     <figcaption><span>{t}</span><small>Request quote <ArrowUpRight size={14}/></small></figcaption>
    </figure>)}
   </div>
  </section>

  <section className="craft">
   <div className="frame reveal"><Pic id="1600210491892-03d54c0aaf87" alt="Smooth Plaster of Paris ceiling finish" sizes="(max-width:900px) 100vw, 55vw"/></div>
   <div className="reveal" style={{'--d':'110ms'}}>
    <span className="eyebrow">Why Plaster of Paris</span>
    <h2>The finish is in the details</h2>
    <p>Mixed cleanly from pure white gypsum powder and water, Plaster of Paris lets us sculpt razor-sharp corners, flowing curves, and mirror-smooth ceilings across residential and commercial spaces.</p>
    <ul className="checks">{craftChecks.map(c=><li key={c}><CheckCircle2 size={18}/><span>{c}</span></li>)}</ul>
    <a className="btn" href="#/services">Explore all 6 services</a>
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
  <div className="bg" style={{backgroundImage:`url(${img('1600607687939-ce8a6c25118c',1600)})`}}/>
  <div className="hero-copy">
   <span className={intro?'eyebrow enter d1':'eyebrow enter e1'}>Full-Scope POP Contracting</span>
   <h1 className={intro?'enter d1':'enter e1'}>One team, from bare slab to final light</h1>
   <p className={intro?'enter d2':'enter e2'}>Plaster of Paris ceilings, custom moldings, wall punning, painting, and lighting for residential, office, and industrial sites.</p>
  </div>
 </header>
 <section className="services">{services.map(([t,d,id,items],i)=><article key={t} className="reveal" style={{'--d':`${(i%3)*70}ms`}}>
  <div className="shot"><Pic id={id} alt={t} sizes="(max-width:640px) 100vw, (max-width:900px) 50vw, 33vw"/></div>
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

export default function App(){
 const get=()=>location.hash==='#/services'?'services':'home'
 const [page,setPage]=useState(get),[menu,setMenu]=useState(false),[qSvc,setQSvc]=useState(null),[solid,setSolid]=useState(false),[intro,setIntro]=useState(true)
 const first=useRef(true)
 useReveal(page)
 useEffect(()=>{
  const h=()=>{first.current=false;setPage(get());setMenu(false);scrollTo({top:0,behavior:'instant'})}
  const s=()=>setSolid(scrollY>40)
  const k=e=>{if(e.key==='Escape')setMenu(false)}
  addEventListener('hashchange',h);addEventListener('scroll',s,{passive:true});addEventListener('keydown',k)
  s()
  return()=>{removeEventListener('hashchange',h);removeEventListener('scroll',s);removeEventListener('keydown',k)}
 },[])
 useEffect(()=>{
  document.body.style.overflow=menu?'hidden':''
  return()=>{document.body.style.overflow=''}
 },[menu])
 const quote=(svc='')=>setQSvc(svc)
 return <>
  <nav className={`${solid||menu?'solid':''} nav-in`.trim()}>
   <a className="logo" href="#/" onClick={()=>setMenu(false)}>{NAME}<small>POP & INTERIORS</small></a>
   <button type="button" className="burger" onClick={()=>setMenu(!menu)} aria-label="Menu" aria-expanded={menu} aria-controls="main-nav">{menu?<X/>:<Menu/>}</button>
   <div id="main-nav" className={menu?'links open':'links'}>
    <a className={page==='home'?'on':''} href="#/" onClick={()=>setMenu(false)}>Home</a>
    <a className={page==='services'?'on':''} href="#/services" onClick={()=>setMenu(false)}>Services</a>
    <button className="btn gold small" onClick={()=>{setMenu(false);quote()}}>Get a Quote</button>
   </div>
  </nav>
  {menu&&<div className="backdrop" aria-hidden="true" onClick={()=>setMenu(false)}/>}
  <main>{page==='home'?<Home quote={quote} intro={first.current}/>:<Services quote={quote} intro={first.current}/>}</main>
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
   <div><strong className="ft-h">Explore</strong><a href="#/">Home</a><a href="#/services">Services</a></div>
   <div><strong className="ft-h">Sectors</strong><span>Homes & Villas</span><span>Corporate Offices</span><span>Showrooms & Industries</span></div>
   <div><strong className="ft-h">Contact</strong><a className="tel" href={`tel:+${PHONE}`}><Phone size={16}/> {PHONE_DISPLAY}</a><a className="tel" href={wa()} target="_blank" rel="noreferrer"><MessageCircle size={16}/> WhatsApp Quote</a><small>© {new Date().getFullYear()} {NAME}</small></div>
  </footer>
  <a className="wa" href={wa()} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><MessageCircle/></a>
  {intro&&<Intro done={()=>setIntro(false)}/>}
  {qSvc!==null&&<Quote initialService={qSvc} close={()=>setQSvc(null)}/>}
 </>
}
