import {useState,useEffect,useRef} from 'react'
import {MessageCircle,Menu,X,Phone,Wrench,CheckCircle2,Sparkles,Gem,Home as HomeIcon,Building2,Store,Factory,ChevronDown,ChevronLeft,ChevronRight,ArrowUpRight,MoveHorizontal} from 'lucide-react'

// Edit these for the real client
const NAME='Aurum Interiors', PHONE='917676808068', PHONE_DISPLAY='+91 76768 08068'
const wa=(t='Hello Aurum Interiors, I would like a free POP site visit and quote.')=>`https://wa.me/${PHONE}?text=${encodeURIComponent(t)}`
const img=name=>`/images/${name}.jpg`
const BACKUP=img('hero')
const Pic=({id,alt})=>
 <img src={img(id)} alt={alt} loading="lazy" decoding="async" onError={e=>{e.target.onerror=null;e.target.src=BACKUP}}/>

const filters=['All','Homes','Offices','Commercial']
const gallery=[
 ['gallery-cove','Tray & Cove False Ceilings','wide',['Homes','Offices'],'POP False Ceilings','Homes'],
 ['gallery-lighting','Warm Cove & Profile Lighting','tall',['Homes'],'Cove & Light Fixing','Lighting'],
 ['gallery-banquet','Banquet & Hotel Coffered Hall','wide',['Commercial'],'Commercial & Industrial POP','Hospitality'],
 ['gallery-living','Living Room POP Finishing','',['Homes'],'POP False Ceilings','Homes'],
 ['gallery-moldings','POP Moldings & Feature Walls','',['Homes','Commercial'],'POP Designer & Moldings','Moldings'],
 ['gallery-painting','Wall Punning & Smooth Painting','',['Homes','Offices'],'Painting & Surface Finish','Finishing'],
 ['gallery-bedroom','Layered Bedroom Ceilings','wide',['Homes'],'POP False Ceilings','Homes'],
 ['gallery-office','Corporate & Reception Interiors','wide',['Offices','Commercial'],'Commercial & Industrial POP','Offices'],
 ['gallery-showroom','Open-Plan Showroom Ceilings','',['Commercial'],'Commercial & Industrial POP','Commercial'],
 ['service-designer','Sculpted POP Ceiling Roses','',['Homes','Commercial'],'POP Designer & Moldings','Moldings'],
 ['craft-pop','Knife-Edge Tray & Cove Joints','',['Offices'],'POP False Ceilings','Craft'],
 ['hero','Multi-Layer Luxury Living Ceiling','wide',['Homes','Offices'],'POP False Ceilings','Homes']]

const transformations=[
 {id:'living',tab:'Living Room',title:'Raw Slab to Luxury Tray Ceiling & Moldings',
  before:'ba-living-before',after:'ba-living-after',service:'POP False Ceilings',
  space:'Home / Apartment',
  desc:'Exposed ceiling conduits and bare cement walls transformed into a seamless stepped POP tray ceiling, glowing champagne-gold coves, smooth wall punning, wainscot moldings, and marble flooring.'},
 {id:'office',tab:'Corporate Office',title:'Bare Commercial Floor to Executive POP Bays',
  before:'ba-office-before',after:'ba-office-after',service:'Commercial & Industrial POP',
  space:'Office / Workspace',
  desc:'Open raw concrete slab and galvanized cable trays converted into razor-sharp commercial POP drop bays, recessed linear LED profiles, smooth painted columns, and warm executive polish.'}]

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
const stats=[['Pure POP','Gypsum-based finish'],['12+ Styles','Residential to banquet'],['6 Services','Slab to final light'],['Free Visit','Site quote via WhatsApp']]

// Floating ambient gold dust motes (pure CSS GPU transforms)
const Motes=()=><div className="motes" aria-hidden="true">{Array.from({length:14},(_,i)=><i key={i} style={{'--x':`${(i*7.3+4)%96}%`,'--s':`${2+(i%3)}px`,'--t':`${10+(i%5)*3}s`,'--dl':`-${i*1.3}s`}}/>)}</div>

// Ref-backed callback prevents scroll re-renders from restarting the curtain timer
function Intro({done}){
 const doneRef=useRef(done)
 doneRef.current=done
 useEffect(()=>{
  const reduce=matchMedia?.('(prefers-reduced-motion: reduce)').matches
  if(reduce){doneRef.current();return}
  const t=setTimeout(()=>doneRef.current(),1500)
  return()=>clearTimeout(t)
 },[])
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
  const show=el=>el.classList.add('in')
  if(matchMedia?.('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver' in window)){
   els.forEach(show);return
  }
  const revealVisible=()=>{
   const h=window.innerHeight||900
   els.forEach(el=>{
    if(el.classList.contains('in'))return
    if(el.getBoundingClientRect().top<h+80)show(el)
   })
  }
  revealVisible()
  const io=new IntersectionObserver(es=>es.forEach(e=>{
   if(e.isIntersecting||e.boundingClientRect.top<(window.innerHeight||900)+80){
    show(e.target);io.unobserve(e.target)
   }
  }),{threshold:0,rootMargin:'0px 0px 80px 0px'})
  els.forEach(el=>{if(!el.classList.contains('in'))io.observe(el)})
  let raf=0
  const onScroll=()=>{if(!raf)raf=requestAnimationFrame(()=>{raf=0;revealVisible()})}
  addEventListener('scroll',onScroll,{passive:true})
  const t=setTimeout(revealVisible,180)
  const fb=setTimeout(()=>els.forEach(show),900)
  return()=>{io.disconnect();removeEventListener('scroll',onScroll);clearTimeout(t);clearTimeout(fb);if(raf)cancelAnimationFrame(raf)}
 },[key])
}

function BeforeAfter({quote}){
 const [active,setActive]=useState(0)
 const [pos,setPos]=useState(50)
 const [hinted,setHinted]=useState(false)
 const touched=useRef(false)
 const boxRef=useRef(null)
 const item=transformations[active]

 // Subtle one-time sweep demo when slider scrolls into view
 useEffect(()=>{
  const el=boxRef.current
  if(!el||hinted||matchMedia?.('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver' in window))return
  let raf=0, timer=0
  const io=new IntersectionObserver(([e])=>{
   if(!e.isIntersecting)return
   io.disconnect()
   setHinted(true)
   const start=performance.now()
   const dur=1900
   const anim=now=>{
    if(touched.current)return
    const p=Math.min(1,(now-start)/dur)
    const v=p<.33?50-(24*Math.sin((p/.33)*Math.PI/2))
     :p<.7?26+(48*Math.sin(((p-.33)/.37)*Math.PI/2))
     :74-(24*Math.sin(((p-.7)/.3)*Math.PI/2))
    setPos(v)
    if(p<1)raf=requestAnimationFrame(anim)
    else setPos(50)
   }
   timer=setTimeout(()=>{if(!touched.current)raf=requestAnimationFrame(anim)},300)
  },{threshold:.35})
  io.observe(el)
  return()=>{io.disconnect();clearTimeout(timer);if(raf)cancelAnimationFrame(raf)}
 },[hinted])

 const switchTab=i=>{touched.current=true;setActive(i);setPos(50)}
 return <section id="before-after" className="ba-sec">
  <div className="head reveal">
   <div><span className="eyebrow">Real Transformations</span><h2>Before &amp; After POP</h2></div>
   <div className="tabs" role="tablist" aria-label="Before and after spaces">
    {transformations.map((t,i)=><button key={t.id} type="button" role="tab" aria-selected={active===i} className={active===i?'tab on':'tab'} onClick={()=>switchTab(i)}>{t.tab}</button>)}
   </div>
  </div>
  <div className="ba-card reveal" ref={boxRef}>
   <div className="ba-stage" style={{'--pos':`${pos}%`}}>
    <img className="ba-img" src={img(item.after)} alt={`${item.tab} after Plaster of Paris finishing`} loading="lazy" decoding="async"/>
    <div className="ba-before-wrap">
     <img className="ba-img" src={img(item.before)} alt={`${item.tab} bare slab before POP`} loading="lazy" decoding="async"/>
    </div>
    <span className="ba-pill ba-left">Before · Bare Slab</span>
    <span className="ba-pill ba-right">After · Finished POP</span>
    <div className="ba-divider" aria-hidden="true">
     <span className="ba-knob"><MoveHorizontal size={18}/></span>
    </div>
    <input className="ba-range" type="range" min="0" max="100" step="0.2" value={pos}
     aria-label={`Drag to compare before and after for ${item.tab}`}
     onPointerDown={()=>{touched.current=true}}
     onChange={e=>{touched.current=true;setPos(Number(e.target.value))}}/>
   </div>
   <div className="ba-meta">
    <div>
     <h3>{item.title}</h3>
     <p>{item.desc}</p>
    </div>
    <button className="btn gold" onClick={()=>quote(item.service,item.space)}>Book this look <ArrowUpRight size={16}/></button>
   </div>
  </div>
  <p className="ba-tip reveal">Drag the golden divider left or right to inspect the Plaster of Paris transformation.</p>
 </section>
}

function Lightbox({items,index,setIndex,close,quote}){
 const item=items[index]
 const closeRef=useRef(close), setRef=useRef(setIndex)
 closeRef.current=close; setRef.current=setIndex
 useEffect(()=>{
  const prev=document.body.style.overflow
  document.body.style.overflow='hidden'
  const k=e=>{
   if(e.key==='Escape')closeRef.current()
   if(e.key==='ArrowRight')setRef.current(i=>(i+1)%items.length)
   if(e.key==='ArrowLeft')setRef.current(i=>(i-1+items.length)%items.length)
  }
  addEventListener('keydown',k)
  return()=>{document.body.style.overflow=prev;removeEventListener('keydown',k)}
 },[items.length])
 if(!item)return null
 const [id,t,,,svc,badge]=item
 return <div className="modal lb" role="dialog" aria-modal="true" aria-label={t} onClick={close}>
  <div className="lb-box" onClick={e=>e.stopPropagation()}>
   <button type="button" className="x lb-x" onClick={close} aria-label="Close"><X/></button>
   <div className="lb-media">
    <img src={img(id)} alt={t}/>
    <button type="button" className="lb-nav lb-prev" aria-label="Previous image" onClick={()=>setIndex((index-1+items.length)%items.length)}><ChevronLeft/></button>
    <button type="button" className="lb-nav lb-next" aria-label="Next image" onClick={()=>setIndex((index+1)%items.length)}><ChevronRight/></button>
   </div>
   <div className="lb-bar">
    <div>
     <span className="eyebrow lb-eye">{badge} · {index+1} / {items.length}</span>
     <h3>{t}</h3>
    </div>
    <button className="btn gold" onClick={()=>{close();quote(svc)}}>Quote this design <ArrowUpRight size={16}/></button>
   </div>
  </div>
 </div>
}

function Quote({close,initialService,initialSpace}){
 const [f,set]=useState({name:'',space:initialSpace||spaceTypes[0],service:initialService||services[0][0],place:''})
 const up=k=>e=>set({...f,[k]:e.target.value})
 const closeRef=useRef(close)
 closeRef.current=close
 useEffect(()=>{
  const k=e=>e.key==='Escape'&&closeRef.current()
  const prev=document.body.style.overflow
  document.body.style.overflow='hidden'
  addEventListener('keydown',k)
  return()=>{document.body.style.overflow=prev;removeEventListener('keydown',k)}
 },[])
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

const Marquee=()=>
 <div className="ticker" aria-hidden="true">
  <div className="ticker-track">
   {[0,1].map(k=><span key={k}>Plaster of Paris ✦ False Ceilings ✦ Cove Lighting ✦ Wall Moldings ✦ Corporate Offices ✦ Showrooms &amp; Hotels ✦ Smooth Painting ✦ </span>)}
  </div>
 </div>

const Points=()=><section className="points">{points.map(([I,t,d],i)=><div key={t} className="reveal spot pt-card" style={{'--d':`${i*70}ms`}}><span className="ico-ring"><I/></span><h3>{t}</h3><p>{d}</p></div>)}</section>

const Faq=()=><section className="faq-sec">
 <div className="head reveal"><div><span className="eyebrow">Common Questions</span><h2>Everything about our POP work</h2></div><p>Clear answers before we measure your space.</p></div>
 <div className="faqs reveal">{faqs.map(([q,a])=><details key={q}><summary>{q}<ChevronDown size={18}/></summary><p>{a}</p></details>)}</div>
</section>

function Home({quote,intro}){
 const [cat,setCat]=useState('All')
 const [lbIdx,setLbIdx]=useState(null)
 const shown=cat==='All'?gallery:gallery.filter(g=>g[3].includes(cat))
 const e1=intro?'enter d1':'enter e1', e2=intro?'enter d2':'enter e2', e3=intro?'enter d3':'enter e3'
 return <>
  <header className="hero">
   <div className="bg parallax" style={{backgroundImage:`url(${img('hero')})`}}/>
   <i className="obs-orb" aria-hidden="true"/>
   <Motes/>
   <div className="hero-copy">
    <span className={`eyebrow ${e1}`}><i className="pulse-dot" aria-hidden="true"/>Plaster of Paris Specialists</span>
    <h1 className={e1}>Precision POP Ceilings &amp; Wall Designs.</h1>
    <p className={e2}>Hand-crafted Plaster of Paris false ceilings, decorative moldings, smooth wall punning, painting, and cove lighting for homes, offices, showrooms, hotels, and industries.</p>
    <div className={`row ${e3}`}>
     <button className="btn gold" onClick={()=>quote()}>Get a Free Quote</button>
     <button className="btn" onClick={()=>document.getElementById('before-after')?.scrollIntoView({behavior:'smooth'})}>See Before &amp; After</button>
    </div>
    <div className={`stats ${e3}`}>
     {stats.map(([k,v])=><div key={k}><strong>{k}</strong><span>{v}</span></div>)}
    </div>
   </div>
   <div className="scroll-cue" aria-hidden="true"><span/></div>
  </header>

  <Marquee/>

  <section id="sectors" className="sectors-sec">
   <div className="head reveal"><div><span className="eyebrow">Beyond Homes</span><h2>Built for every sector</h2></div><p>From private residences to commercial floors and industrial spaces.</p></div>
   <div className="sectors">{sectors.map(([I,t,d],i)=><div key={t} className="sector reveal spot" style={{'--d':`${i*70}ms`}}><span className="ico-ring"><I/></span><h3>{t}</h3><p>{d}</p></div>)}</div>
  </section>

  <BeforeAfter quote={quote}/>

  <section id="work">
   <div className="head reveal">
    <div><span className="eyebrow">Design Gallery · {shown.length} Projects</span><h2>Plaster of Paris in every form</h2></div>
    <div className="tabs" role="tablist" aria-label="Filter gallery">
     {filters.map(f=><button key={f} type="button" role="tab" aria-selected={cat===f} className={cat===f?'tab on':'tab'} onClick={()=>setCat(f)}>{f}</button>)}
    </div>
   </div>
   <div className={cat==='All'?'gallery':'gallery filtered'}>
    {shown.map(([id,t,c,,,badge],i)=><figure key={`${cat}-${t}`} className={`${cat==='All'?c:''} reveal in spot`.trim()} style={{'--d':`${(i%4)*50}ms`}} onClick={()=>setLbIdx(i)} role="button" tabIndex={0} onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();setLbIdx(i)}}} aria-label={`Inspect ${t}`}>
     <Pic id={id} alt={t}/>
     <span className="tag">{badge}</span>
     <i className="corners" aria-hidden="true"/>
     <figcaption><span className="fig-title">{t}</span><small>View <ArrowUpRight size={14}/></small></figcaption>
    </figure>)}
   </div>
   <p className="mob-swipe-hint" aria-hidden="true">Swipe to browse {shown.length} designs · Tap any photo to zoom</p>
  </section>

  <section className="craft">
   <div className="frame reveal"><Pic id="craft-pop" alt="Smooth Plaster of Paris ceiling finish"/></div>
   <div className="craft-copy reveal" style={{'--d':'110ms'}}>
    <span className="eyebrow">Why Plaster of Paris</span>
    <h2>The finish is in the details</h2>
    <p>Mixed cleanly from pure white gypsum powder and water, Plaster of Paris lets us sculpt razor-sharp corners, flowing curves, and mirror-smooth ceilings across residential and commercial spaces.</p>
    <ul className="checks">{craftChecks.map(c=><li key={c}><CheckCircle2 size={18}/><span>{c}</span></li>)}</ul>
    <a className="btn" href="#/services">Explore all 6 services <ArrowUpRight size={16}/></a>
   </div>
  </section>

  <section id="process" className="process-sec">
   <div className="head reveal"><div><span className="eyebrow">How We Work</span><h2>Four clean steps to handover</h2></div><p>Clear scheduling, honest pricing, and zero guesswork.</p></div>
   <div className="steps">{process.map(([n,t,d],i)=><div key={n} className="step reveal spot" style={{'--d':`${i*70}ms`}}><span className="num">{n}</span><h3>{t}</h3><p>{d}</p></div>)}</div>
  </section>

  <Points/>
  <Faq/>
  {lbIdx!==null&&<Lightbox items={shown} index={lbIdx} setIndex={setLbIdx} close={()=>setLbIdx(null)} quote={quote}/>}
 </>
}

function Services({quote,intro}){return <>
 <header className="page-head">
  <div className="bg parallax" style={{backgroundImage:`url(${img('gallery-office')})`}}/>
  <i className="obs-orb" aria-hidden="true"/>
  <Motes/>
  <div className="hero-copy">
   <span className={intro?'eyebrow enter d1':'eyebrow enter e1'}>Full-Scope POP Contracting</span>
   <h1 className={intro?'enter d1':'enter e1'}>One team, from bare slab to final light</h1>
   <p className={intro?'enter d2':'enter e2'}>Plaster of Paris ceilings, custom moldings, wall punning, painting, and lighting for residential, office, and industrial sites.</p>
  </div>
 </header>
 <section className="services">{services.map(([t,d,id,items],i)=><article key={t} className="reveal spot" style={{'--d':`${(i%3)*70}ms`}}>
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

export default function App(){
 const get=()=>location.hash==='#/services'?'services':'home'
 const [page,setPage]=useState(get),[menu,setMenu]=useState(false),[quoteData,setQuoteData]=useState(null),[solid,setSolid]=useState(false),[intro,setIntro]=useState(true)
 const first=useRef(true)
 useReveal(page)

 useEffect(()=>{
  const h=()=>{first.current=false;setPage(get());setMenu(false);scrollTo({top:0,behavior:'instant'})}
  const s=()=>{
   const y=scrollY
   setSolid(y>40)
   const root=document.documentElement
   const max=root.scrollHeight-innerHeight
   root.style.setProperty('--prog',max>0?String(Math.min(1,Math.max(0,y/max))):'0')
   root.style.setProperty('--sy',`${Math.min(y,900)*.22}px`)
  }
  const k=e=>{if(e.key==='Escape')setMenu(false)}
  const pm=e=>{
   const el=e.target.closest?.('.spot')
   if(!el)return
   const r=el.getBoundingClientRect()
   el.style.setProperty('--mx',`${e.clientX-r.left}px`)
   el.style.setProperty('--my',`${e.clientY-r.top}px`)
  }
  addEventListener('hashchange',h);addEventListener('scroll',s,{passive:true});addEventListener('keydown',k);addEventListener('pointermove',pm,{passive:true})
  s()
  return()=>{removeEventListener('hashchange',h);removeEventListener('scroll',s);removeEventListener('keydown',k);removeEventListener('pointermove',pm)}
 },[])
 useEffect(()=>{
  document.body.style.overflow=menu?'hidden':''
  return()=>{document.body.style.overflow=''}
 },[menu])

 const quote=(service='',space='')=>setQuoteData({service,space})
 const jumpBA=e=>{
  e.preventDefault();setMenu(false)
  if(page!=='home'){location.hash='#/';setTimeout(()=>document.getElementById('before-after')?.scrollIntoView({behavior:'smooth'}),80)}
  else document.getElementById('before-after')?.scrollIntoView({behavior:'smooth'})
 }
 return <>
  <div className="scroll-bar" aria-hidden="true"/>
  <nav className={`${solid||menu?'solid':''} nav-in`.trim()}>
   <a className="logo" href="#/" onClick={()=>setMenu(false)}>{NAME}<small>POP &amp; INTERIORS</small></a>
   <button type="button" className="burger" onClick={()=>setMenu(!menu)} aria-label="Menu" aria-expanded={menu} aria-controls="main-nav">{menu?<X/>:<Menu/>}</button>
   <div id="main-nav" className={menu?'links open':'links'}>
    <a className={page==='home'?'on':''} href="#/" onClick={()=>setMenu(false)}>Home</a>
    <a href="#before-after" onClick={jumpBA}>Before &amp; After</a>
    <a className={page==='services'?'on':''} href="#/services" onClick={()=>setMenu(false)}>Services</a>
    <button className="btn gold small" onClick={()=>{setMenu(false);quote()}}>Get a Quote</button>
   </div>
  </nav>
  {menu&&<div className="backdrop" aria-hidden="true" onClick={()=>setMenu(false)}/>}
  <main>{page==='home'?<Home quote={quote} intro={first.current}/>:<Services quote={quote} intro={first.current}/>}</main>
  <section className="cta reveal">
   <Motes/>
   <span className="eyebrow">Ready When You Are</span>
   <h2>Planning a home, office, or commercial POP project?</h2>
   <p>Book a free site visit and get a clear Plaster of Paris quotation straight on WhatsApp.</p>
   <div className="row cta-row">
    <button className="btn gold" onClick={()=>quote()}>Get a Free Quote</button>
    <a className="btn" href={`tel:+${PHONE}`}><Phone size={17}/> Call {PHONE_DISPLAY}</a>
   </div>
  </section>
  <footer>
   <div><span className="logo">{NAME}</span><p>Plaster of Paris (POP) ceilings, wall designs, painting &amp; lighting for homes, offices, showrooms &amp; industries.</p></div>
   <div><strong className="ft-h">Explore</strong><a href="#/">Home</a><a href="#before-after" onClick={jumpBA}>Before &amp; After</a><a href="#/services">Services</a></div>
   <div><strong className="ft-h">Sectors</strong><span>Homes &amp; Villas</span><span>Corporate Offices</span><span>Showrooms &amp; Industries</span></div>
   <div><strong className="ft-h">Contact</strong><a className="tel" href={`tel:+${PHONE}`}><Phone size={16}/> {PHONE_DISPLAY}</a><a className="tel" href={wa()} target="_blank" rel="noreferrer"><MessageCircle size={16}/> WhatsApp Quote</a><small>© {new Date().getFullYear()} {NAME}</small></div>
  </footer>
  <a className="wa" href={wa()} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><MessageCircle/></a>
  <div className="mob-dock" aria-label="Quick contact actions">
   <a className="md-call" href={`tel:+${PHONE}`}><Phone size={17}/><span>Call</span></a>
   <button type="button" className="md-quote" onClick={()=>quote()}>Free Quote</button>
   <a className="md-wa" href={wa()} target="_blank" rel="noreferrer" aria-label="WhatsApp"><MessageCircle size={19}/></a>
  </div>
  {intro&&<Intro done={()=>setIntro(false)}/>}
  {quoteData&&<Quote initialService={quoteData.service} initialSpace={quoteData.space} close={()=>setQuoteData(null)}/>}
 </>
}
