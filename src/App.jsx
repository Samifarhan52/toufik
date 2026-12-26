import {useState,useEffect,useRef} from 'react'
import {Menu,X,Phone,Wrench,CheckCircle2,Sparkles,Gem,Home as HomeIcon,Building2,Store,Factory,ChevronLeft,ChevronRight,ArrowUpRight,MoveHorizontal,Calculator,Clock,ShieldCheck} from 'lucide-react'

// Edit these for the real client
const NAME='Aurum Interiors', PHONE='916360163185', PHONE_DISPLAY='+91 63601 63185'
const DEFAULT_WA_MSG=`Hello ${NAME},\n\nI visited your website and would like to inquire about your Plaster of Paris (POP) ceiling, wall design, painting, and lighting services.\n\nCould you please share more details and arrange a free site visit & quotation?\n\nThank you!`
const wa=(t=DEFAULT_WA_MSG)=>`https://wa.me/${PHONE}?text=${encodeURIComponent(t)}`
const img=name=>`/images/${name}.jpg`
const BACKUP=img('hero')

// Official WhatsApp brand icon
const WaIcon=({size=22})=>(
 <svg width={size} height={size} viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
  <path d="M16.01 3C8.83 3 3 8.83 3 16.01c0 2.29.6 4.53 1.74 6.5L3 29l6.68-1.75a12.97 12.97 0 0 0 6.33 1.62h.01C23.18 28.87 29 23.04 29 15.86 29 8.83 23.18 3 16.01 3Zm0 23.67h-.01a10.7 10.7 0 0 1-5.46-1.5l-.39-.23-3.96 1.04 1.06-3.86-.25-.4a10.73 10.73 0 0 1-1.64-5.71c0-5.93 4.82-10.75 10.76-10.75 2.87 0 5.57 1.12 7.6 3.15a10.67 10.67 0 0 1 3.15 7.6c0 5.93-4.82 10.66-10.86 10.66Zm5.9-8.04c-.32-.16-1.91-.94-2.2-1.05-.3-.11-.51-.16-.73.16-.22.32-.84 1.05-1.03 1.27-.19.22-.38.24-.7.08-.32-.16-1.36-.5-2.6-1.6-.96-.86-1.61-1.92-1.8-2.24-.19-.32-.02-.5.14-.66.15-.15.32-.38.49-.57.16-.19.21-.32.32-.54.11-.22.05-.41-.03-.57-.08-.16-.73-1.76-1-2.41-.26-.63-.53-.55-.73-.56h-.62c-.22 0-.57.08-.87.41-.3.32-1.14 1.11-1.14 2.71s1.16 3.14 1.33 3.36c.16.22 2.29 3.5 5.55 4.9.77.33 1.38.53 1.85.68.78.25 1.48.21 2.04.13.62-.09 1.91-.78 2.18-1.54.27-.76.27-1.41.19-1.54-.08-.14-.3-.22-.62-.38Z"/>
 </svg>
)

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
  desc:'Exposed ceiling conduits and bare cement walls transformed into a stepped POP tray ceiling, glowing champagne-gold coves, smooth wall punning, wainscot moldings, and marble flooring.'},
 {id:'office',tab:'Corporate Office',title:'Bare Commercial Floor to Executive POP Bays',
  before:'ba-office-before',after:'ba-office-after',service:'Commercial & Industrial POP',
  space:'Office / Workspace',
  desc:'Open raw concrete slab and cable trays converted into razor-sharp commercial POP drop bays, recessed linear LED profiles, smooth painted columns, and warm executive polish.'}]

const estTiers=[
 {id:'flat',label:'Flat POP',full:'Clean Flat / Basic POP',min:75,max:95,note:'Level GI-framed false ceiling with crisp joints'},
 {id:'cove',label:'Tray & Cove',full:'Tray & Cove Lighting',min:105,max:135,note:'Multi-layer trays with hidden LED cove channels'},
 {id:'designer',label:'Designer + Paint',full:'Designer Moldings + Painting',min:145,max:195,note:'Custom moldings, arches, punning & finishing coat'}]

const sectors=[
 [HomeIcon,'Homes & Villas','Living rooms, bedrooms, kitchens, pooja rooms, arches & fluted TV walls.'],
 [Building2,'Corporate Offices','Workstations, boardrooms, reception lobbies & clean drop ceiling grids.'],
 [Store,'Showrooms & Retail','Boutiques, jewelry stores, auto showrooms & spotlight display ceilings.'],
 [Factory,'Hotels & Industries','Banquet halls, restaurants, clinics, schools & large commercial spans.']]

const services=[
 ['POP False Ceilings','Custom-cast Plaster of Paris ceilings built on rigid GI framing for level, crack-resistant results.','service-worker',['Single & multi-layer tray designs','Curved, circular & coffered ceilings','Clean AC vent & curtain pelmet recesses']],
 ['POP Designer & Moldings','Architectural Plaster of Paris detailing that turns plain rooms and halls into statement spaces.','service-designer',['Cornices, beading & ceiling roses','3D feature walls, arches & niches','Custom site-cast patterns & logos']],
 ['Wall Punning & Styling','Seamless Plaster of Paris wall leveling and decorative styling before your final paint coat.','gallery-moldings',['Mirror-smooth POP wall punning','Undulation & crack correction','Minimal, modern & classic styling']],
 ['Painting & Surface Finish','Clean, even coating systems that protect POP work and deliver sharp, durable color.','gallery-painting',['Alkali-resistant primer & putty prep','Matte, silk & washable emulsions','Covered floors & sharp edge taping']],
 ['Cove & Light Fixing','Integrated lighting installation planned alongside the ceiling for glare-free ambience.','gallery-lighting',['Warm LED strip coves & profile lights','Recessed downlights & spot tracks','Chandelier & pendant hook reinforcement']],
 ['Commercial & Industrial POP','Scalable teams equipped for large-area false ceilings, lobbies, clinics, and fast-track handovers.','gallery-office',['High-speed framing & gang casting','Offices, showrooms, hospitals & halls','Schedule-committed turnkey execution']]]

const process=[
 ['01','Site Visit','Free measurement of ceiling height, wiring & layout.'],
 ['02','Design & Quote','Clear POP design options with transparent pricing.'],
 ['03','GI Frame & POP','Sturdy channels, wire mesh & pure POP casting.'],
 ['04','Paint & Lights','Clean finish coat, light cutouts & spotless handover.']]

const points=[
 [Wrench,'Fully Equipped','Complete GI framing, laser-leveling & finishing tools.'],
 [CheckCircle2,'Start to Finish','Bare slab to POP, painting & lights under one team.'],
 [Sparkles,'Clean Execution','Masked floors, sharp edges & neat daily cleanup.'],
 [Gem,'Pure POP Grade','Smooth, crack-resistant Plaster of Paris strength.']]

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
const stats=[['Pure POP','Gypsum finish'],['12+ Styles','Home to banquet'],['6 Services','Slab to light'],['Free Visit','Instant quote']]
const inr=n=>`₹${Math.round(n).toLocaleString('en-IN')}`

const Motes=()=><div className="motes" aria-hidden="true">{Array.from({length:14},(_,i)=><i key={i} style={{'--x':`${(i*7.3+4)%96}%`,'--s':`${2+(i%3)}px`,'--t':`${10+(i%5)*3}s`,'--dl':`-${i*1.3}s`}}/>)}</div>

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

function Estimator(){
 const [space,setSpace]=useState('Home')
 const [tier,setTier]=useState(1)
 const [area,setArea]=useState(450)
 const t=estTiers[tier]
 const adj=space==='Home'?1:0.94
 const lo=area*t.min*adj, hi=area*t.max*adj
 const days=area<=300?'2–4 days':area<=800?'4–7 days':area<=2000?'1–2 weeks':'2–4 weeks'
 const msg=`Hello ${NAME},\n\nI used the Quick Estimate Calculator on your website and would like to schedule a free site visit.\n\n• Space Type: ${space}\n• Estimated Area: ${area} sq. ft.\n• Finish Style: ${t.full}\n• Indicative Range: ${inr(lo)} – ${inr(hi)}\n• Approx. Timeline: ${days}\n\nPlease share your availability for a final measurement & quotation. Thank you!`
 return <section id="estimator" className="est-sec">
  <div className="head reveal">
   <div><span className="eyebrow">Instant Calculator</span><h2>Quick POP Estimate</h2></div>
   <p>Slide your area for an instant indicative range before a free site visit.</p>
  </div>
  <div className="est-card reveal spot">
   <div className="est-controls">
    <div className="est-group">
     <span className="est-lbl">Space Type</span>
     <div className="seg">{['Home','Office','Commercial'].map(s=><button key={s} type="button" className={space===s?'seg-btn on':'seg-btn'} onClick={()=>setSpace(s)}>{s}</button>)}</div>
    </div>
    <div className="est-group">
     <span className="est-lbl">POP Finish Style</span>
     <div className="seg">{estTiers.map((et,i)=><button key={et.id} type="button" className={tier===i?'seg-btn on':'seg-btn'} onClick={()=>setTier(i)}>{et.label}</button>)}</div>
     <small className="est-note">{t.note}</small>
    </div>
    <div className="est-group">
     <div className="est-row-lbl"><span className="est-lbl">Approx. Ceiling / Wall Area</span><strong>{area.toLocaleString('en-IN')} sq. ft.</strong></div>
     <input type="range" className="est-slider" min="100" max="3000" step="50" value={area} onChange={e=>setArea(Number(e.target.value))} aria-label="Area in square feet"/>
     <div className="est-scale"><span>100 sq. ft.</span><span>1,500 sq. ft.</span><span>3,000 sq. ft.</span></div>
    </div>
   </div>
   <div className="est-result">
    <span className="est-tag"><Calculator size={14}/> Indicative Estimate</span>
    <div className="est-price">{inr(lo)} <span>–</span> {inr(hi)}</div>
    <div className="est-meta">
     <span><Clock size={14}/> {days}</span>
     <span><ShieldCheck size={14}/> Free site visit</span>
    </div>
    <a className="btn gold" href={wa(msg)} target="_blank" rel="noreferrer"><WaIcon size={18}/> Send Estimate on WhatsApp</a>
    <small className="est-disc">Final pricing confirmed after free laser measurement at your site.</small>
   </div>
  </div>
 </section>
}

function BeforeAfter({quote}){
 const [active,setActive]=useState(0)
 const [pos,setPos]=useState(50)
 const [hinted,setHinted]=useState(false)
 const touched=useRef(false)
 const boxRef=useRef(null)
 const item=transformations[active]

 useEffect(()=>{
  const el=boxRef.current
  if(!el||hinted||matchMedia?.('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver' in window))return
  let raf=0, timer=0
  const io=new IntersectionObserver(([e])=>{
   if(!e.isIntersecting)return
   io.disconnect();setHinted(true)
   const start=performance.now(), dur=1900
   const anim=now=>{
    if(touched.current)return
    const p=Math.min(1,(now-start)/dur)
    const v=p<.33?50-(24*Math.sin((p/.33)*Math.PI/2)):p<.7?26+(48*Math.sin(((p-.33)/.37)*Math.PI/2)):74-(24*Math.sin(((p-.7)/.3)*Math.PI/2))
    setPos(v)
    if(p<1)raf=requestAnimationFrame(anim);else setPos(50)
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
    <div><h3>{item.title}</h3><p>{item.desc}</p></div>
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
    <div><span className="eyebrow lb-eye">{badge} · {index+1} / {items.length}</span><h3>{t}</h3></div>
    <button className="btn gold" onClick={()=>{close();quote(svc)}}>Quote this design <ArrowUpRight size={16}/></button>
   </div>
  </div>
 </div>
}

function Quote({close,initialService,initialSpace}){
 const [f,set]=useState({name:'',space:initialSpace||spaceTypes[0],service:initialService||services[0][0],area:'',place:''})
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
   const areaLine=f.area.trim()?`\n• Approx. Area: ${f.area.trim()} sq. ft.`:''
   const msg=`Hello ${NAME},\n\nI would like to request a free site visit & quotation for my project.\n\n• Name: ${f.name.trim()}\n• Space Type: ${f.space}\n• Service Required: ${f.service}${areaLine}\n• Location: ${f.place.trim()}\n\nLooking forward to hearing from you. Thank you!`
   window.open(wa(msg),'_blank','noopener,noreferrer')
   close()
  }}>
   <button type="button" className="x" onClick={close} aria-label="Close"><X/></button>
   <span className="eyebrow modal-eye">Free Site Measurement</span>
   <h3 id="quote-title">Request a free quote</h3>
   <label>Your name<input required autoComplete="name" enterKeyHint="next" placeholder="Your full name" value={f.name} onChange={up('name')}/></label>
   <div className="f-row">
    <label>Space type<select value={f.space} onChange={up('space')}>{spaceTypes.map(s=><option key={s}>{s}</option>)}</select></label>
    <label>Area (optional)<input inputMode="numeric" placeholder="e.g. 500 sq.ft" value={f.area} onChange={up('area')}/></label>
   </div>
   <label>Service needed<select value={f.service} onChange={up('service')}>{services.map(s=><option key={s[0]}>{s[0]}</option>)}</select></label>
   <label>Area or city<input required enterKeyHint="send" placeholder="Locality, area or city" value={f.place} onChange={up('place')}/></label>
   <button className="btn gold"><WaIcon size={18}/> Send Request on WhatsApp</button>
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

const Points=()=><section className="points-sec">
 <div className="points">{points.map(([I,t,d],i)=><div key={t} className="reveal spot pt-card" style={{'--d':`${i*70}ms`}}>
  <div className="pt-top"><span className="ico-ring"><I/></span><span className="pt-num">0{i+1}</span></div>
  <h3>{t}</h3><p>{d}</p>
 </div>)}</div>
</section>

const Faq=()=><section className="faq-sec">
 <div className="faq-grid">
  <div className="faq-side reveal">
   <span className="eyebrow">Common Questions</span>
   <h2>Everything about our POP work</h2>
   <p className="faq-lead">Clear, honest answers before we measure your space—whether it’s a home, office, showroom, or commercial hall.</p>
   <div className="faq-card spot">
    <span className="faq-card-eye">Need a direct answer?</span>
    <h3>Talk to our POP specialist</h3>
    <p>Share a quick photo or floor plan for fast guidance and a free site visit.</p>
    <div className="faq-actions">
     <a className="btn gold" href={wa()} target="_blank" rel="noreferrer"><WaIcon size={17}/> WhatsApp Us</a>
     <a className="btn" href={`tel:+${PHONE}`}><Phone size={15}/> {PHONE_DISPLAY}</a>
    </div>
   </div>
  </div>
  <div className="faqs reveal">{faqs.map(([q,a],i)=><details key={q} open={i===0}>
   <summary><span className="fq-idx">0{i+1}</span><span className="fq-q">{q}</span><span className="fq-plus" aria-hidden="true"/></summary>
   <p>{a}</p>
  </details>)}</div>
 </div>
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
   <div className="sectors">{sectors.map(([I,t,d],i)=><div key={t} className="sector reveal spot" style={{'--d':`${i*70}ms`}}>
    <div className="pt-top"><span className="ico-ring"><I/></span><span className="pt-num">0{i+1}</span></div>
    <h3>{t}</h3><p>{d}</p>
   </div>)}</div>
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

  <Estimator/>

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
   <div className="steps">{process.map(([n,t,d],i)=><div key={n} className="step reveal spot" style={{'--d':`${i*70}ms`}}><span className="num">{n}</span><div className="step-txt"><h3>{t}</h3><p>{d}</p></div></div>)}</div>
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
  <div className="shot"><Pic id={id} alt={t}/><i className="corners" aria-hidden="true"/><span className="tag">0{i+1}</span></div>
  <div className="info">
   <h2>{t}</h2>
   <p>{d}</p>
   <ul className="mini">{items.map(it=><li key={it}>{it}</li>)}</ul>
   <button className="link" onClick={()=>quote(t)}>Get a quote for {t} <ArrowUpRight size={15}/></button>
  </div>
 </article>)}</section>
 <Estimator/>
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
 const jump=(e,id)=>{
  e.preventDefault();setMenu(false)
  if(page!=='home'){location.hash='#/';setTimeout(()=>document.getElementById(id)?.scrollIntoView({behavior:'smooth'}),90)}
  else document.getElementById(id)?.scrollIntoView({behavior:'smooth'})
 }
 return <>
  <div className="scroll-bar" aria-hidden="true"/>
  <nav className={`${solid||menu?'solid':''} nav-in`.trim()}>
   <a className="logo" href="#/" onClick={()=>setMenu(false)}>{NAME}<small>POP &amp; INTERIORS</small></a>
   <button type="button" className="burger" onClick={()=>setMenu(!menu)} aria-label="Menu" aria-expanded={menu} aria-controls="main-nav">{menu?<X/>:<Menu/>}</button>
   <div id="main-nav" className={menu?'links open':'links'}>
    <a className={page==='home'?'on':''} href="#/" onClick={()=>setMenu(false)}>Home</a>
    <a href="#before-after" onClick={e=>jump(e,'before-after')}>Before &amp; After</a>
    <a href="#estimator" onClick={e=>jump(e,'estimator')}>Estimate</a>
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
   <span className="ft-watermark" aria-hidden="true">{NAME}</span>
   <div className="ft-grid">
    <div><span className="logo">{NAME}</span><p>Plaster of Paris (POP) ceilings, wall designs, painting &amp; lighting for homes, offices, showrooms &amp; industries.</p></div>
    <div><strong className="ft-h">Explore</strong><a href="#/">Home</a><a href="#before-after" onClick={e=>jump(e,'before-after')}>Before &amp; After</a><a href="#estimator" onClick={e=>jump(e,'estimator')}>Quick Estimate</a><a href="#/services">Services</a></div>
    <div><strong className="ft-h">Sectors</strong><span>Homes &amp; Villas</span><span>Corporate Offices</span><span>Showrooms &amp; Industries</span></div>
    <div><strong className="ft-h">Contact</strong><a className="tel" href={`tel:+${PHONE}`}><Phone size={16}/> {PHONE_DISPLAY}</a><a className="tel wa-link" href={wa()} target="_blank" rel="noreferrer"><WaIcon size={17}/> WhatsApp Quote</a><small>© {new Date().getFullYear()} {NAME}</small></div>
   </div>
  </footer>
  <a className="wa" href={wa()} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><WaIcon size={30}/></a>
  <div className="mob-dock" aria-label="Quick contact actions">
   <a className="md-call" href={`tel:+${PHONE}`}><Phone size={16}/><span>Call</span></a>
   <button type="button" className="md-quote" onClick={()=>quote()}>Free Quote</button>
   <a className="md-wa" href={wa()} target="_blank" rel="noreferrer" aria-label="WhatsApp"><WaIcon size={23}/></a>
  </div>
  {intro&&<Intro done={()=>setIntro(false)}/>}
  {quoteData&&<Quote initialService={quoteData.service} initialSpace={quoteData.space} close={()=>setQuoteData(null)}/>}
 </>
}
