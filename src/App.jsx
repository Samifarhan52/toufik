import {useState,useEffect,useRef} from 'react'
import {MessageCircle,Menu,X,Phone,Wrench,CheckCircle2,Sparkles,Gem} from 'lucide-react'

// Edit these for the real client
const NAME='Aurum Interiors', PHONE='917676808068', PHONE_DISPLAY='+91 76768 08068'
const wa=(t='Hello, I would like a free quote.')=>`https://wa.me/${PHONE}?text=${encodeURIComponent(t)}`
const img=(id,w=1200)=>`https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`
const BACKUP=img('1600210492486-724fe5c67fb0',900)
const Pic=({id,alt,sizes='(max-width:640px) 100vw, (max-width:900px) 50vw, 33vw'})=>
 <img src={img(id,960)} srcSet={`${img(id,480)} 480w, ${img(id,960)} 960w, ${img(id,1440)} 1440w`} sizes={sizes} alt={alt} loading="lazy" decoding="async" onError={e=>{e.target.onerror=null;e.target.srcset='';e.target.src=BACKUP}}/>

const gallery=[
 ['1600607687939-ce8a6c25118c','Modern false ceilings','wide'],
 ['1513694203232-719a280e022f','Decorative lighting','tall'],
 ['1618221195710-dd6b41faaea6','Living room finishing',''],
 ['1616486338812-3dadae4b4ace','Feature walls',''],
 ['1562259949-e8e7689d7828','Wall painting',''],
 ['1616137466211-f939a420be84','Bedroom ceilings','wide'],
 ['1600566753086-00f18fb6b3ea','Complete interiors','wide'],
 ['1600607687920-4e2a09cf159d','Open-plan spaces','']]
const services=[
 ['POP Worker','Professional POP installation and ceiling work.','1589939705384-5185137a7f0f'],
 ['POP Designer','Creative POP designs and decorative ceiling concepts.','1503387762-592deb58ef4e'],
 ['POP Styler','Modern interior styling and finishing.','1615874959474-d609969a20ed'],
 ['Painting','Neat, clean and professional painting.','1562259949-e8e7689d7828'],
 ['Light Fixing','Ceiling lights, decorative lighting and installation.','1524758631624-e2822e304c36']]
const points=[[Wrench,'Fully equipped','All necessary tools and equipment available.'],
 [CheckCircle2,'Start to finish','Complete service execution.'],
 [Sparkles,'Clean work','Neat and clean workmanship.'],
 [Gem,'Quality first','Care taken over every edge and joint.']]

function Quote({close}){
 const [f,set]=useState({name:'',service:services[0][0],place:''})
 const up=k=>e=>set({...f,[k]:e.target.value})
 useEffect(()=>{
  const k=e=>e.key==='Escape'&&close()
  const prev=document.body.style.overflow
  document.body.style.overflow='hidden'
  addEventListener('keydown',k)
  return()=>{document.body.style.overflow=prev;removeEventListener('keydown',k)}
 },[close])
 return <div className="modal" role="dialog" aria-modal="true" aria-labelledby="quote-title" onClick={close}>
  <form onClick={e=>e.stopPropagation()} onSubmit={e=>{e.preventDefault();window.open(wa(`Hello, I'm ${f.name.trim()}. I need a quote for ${f.service} at ${f.place.trim()}.`),'_blank','noopener,noreferrer');close()}}>
   <button type="button" className="x" onClick={close} aria-label="Close"><X/></button>
   <h3 id="quote-title">Get a free quote</h3>
   <label>Your name<input required autoComplete="name" enterKeyHint="next" value={f.name} onChange={up('name')}/></label>
   <label>Service<select value={f.service} onChange={up('service')}>{services.map(s=><option key={s[0]}>{s[0]}</option>)}</select></label>
   <label>Area or locality<input required enterKeyHint="send" value={f.place} onChange={up('place')}/></label>
   <button className="btn gold">Send on WhatsApp</button>
  </form>
 </div>
}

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
   <span className="intro-sub">Ceilings · Finishing · Light</span>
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
  }),{threshold:.12,rootMargin:'0px 0px -40px 0px'})
  els.forEach(e=>io.observe(e))
  return()=>io.disconnect()
 },[key])
}

const Points=()=><section className="points">{points.map(([I,t,d],i)=><div key={t} className="reveal" style={{'--d':`${i*70}ms`}}><I/><h3>{t}</h3><p>{d}</p></div>)}</section>

function Home({quote,intro}){return <>
 <header className="hero">
  <div className="bg" style={{backgroundImage:`url(${img('1600210492486-724fe5c67fb0',1800)})`}}/>
  <div className="hero-copy">
   <h1 className={intro?'enter d1':'enter e1'}>Transforming Spaces. Perfecting Every Detail.</h1>
   <p className={intro?'enter d2':'enter e2'}>Quality POP ceilings and interior finishing for homes, offices and showrooms.</p>
   <div className={intro?'row enter d3':'row enter e3'}><button className="btn gold" onClick={()=>document.getElementById('work')?.scrollIntoView({behavior:'smooth'})}>Explore Our Work</button>
   <button className="btn" onClick={quote}>Get a Free Quote</button></div>
  </div>
 </header>
 <section id="work"><div className="head reveal"><h2>Ceilings that set the room</h2><p>Design inspiration for your next space.</p></div>
  <div className="gallery">{gallery.map(([id,t,c],i)=><figure key={t} className={`${c} reveal`.trim()} style={{'--d':`${(i%4)*70}ms`}}><Pic id={id} alt={t} sizes={c==='wide'?'(max-width:900px) 100vw, 50vw':'(max-width:640px) 50vw, 25vw'}/><figcaption>{t}</figcaption></figure>)}</div>
 </section>
 <section className="craft"><div className="frame reveal"><Pic id="1600210491892-03d54c0aaf87" alt="Finished interior" sizes="(max-width:900px) 100vw, 55vw"/></div>
  <div className="reveal" style={{'--d':'110ms'}}><h2>The finish is in the details</h2><p>Level surfaces, crisp edges, even light and a clean site when we leave.</p><a className="btn" href="#/services">View our services</a></div>
 </section>
 <Points/>
</>}

function Services({quote,intro}){return <>
 <header className="page-head"><div className="bg" style={{backgroundImage:`url(${img('1600607687939-ce8a6c25118c',1600)})`}}/>
  <div className="hero-copy"><h1 className={intro?'enter d1':'enter e1'}>One team, from ceiling to final coat</h1><p className={intro?'enter d2':'enter e2'}>POP, painting and lighting, handled together.</p></div></header>
 <section className="services">{services.map(([t,d,id],i)=><article key={t} className="reveal" style={{'--d':`${(i%3)*80}ms`}}><div className="shot"><Pic id={id} alt={t} sizes="(max-width:640px) 100vw, (max-width:900px) 50vw, 33vw"/></div>
  <div className="info"><h2>{t}</h2><p>{d}</p><button className="link" onClick={quote}>Ask for a quote</button></div></article>)}</section>
 <Points/>
</>}

export default function App(){
 const get=()=>location.hash==='#/services'?'services':'home'
 const [page,setPage]=useState(get),[menu,setMenu]=useState(false),[q,setQ]=useState(false),[solid,setSolid]=useState(false),[intro,setIntro]=useState(true)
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
 const quote=()=>setQ(true)
 return <>
  <nav className={`${solid||menu?'solid':''} nav-in`.trim()}><a className="logo" href="#/" onClick={()=>setMenu(false)}>{NAME}</a>
   <button type="button" className="burger" onClick={()=>setMenu(!menu)} aria-label="Menu" aria-expanded={menu} aria-controls="main-nav">{menu?<X/>:<Menu/>}</button>
   <div id="main-nav" className={menu?'links open':'links'}><a className={page==='home'?'on':''} href="#/" onClick={()=>setMenu(false)}>Home</a><a className={page==='services'?'on':''} href="#/services" onClick={()=>setMenu(false)}>Services</a>
    <button className="btn gold small" onClick={()=>{setMenu(false);quote()}}>Get a Quote</button></div></nav>
  {menu&&<div className="backdrop" aria-hidden="true" onClick={()=>setMenu(false)}/>}
  <main>{page==='home'?<Home quote={quote} intro={first.current}/>:<Services quote={quote} intro={first.current}/>}</main>
  <section className="cta reveal"><h2>Ready to lift your ceiling?</h2><p>Tell us about your space and we’ll talk it through.</p><button className="btn gold" onClick={quote}>Get a Free Quote</button></section>
  <footer><div><span className="logo">{NAME}</span><p>POP ceilings, painting and lighting.</p></div>
   <div><a href="#/">Home</a><a href="#/services">Services</a></div>
   <div><a className="tel" href={wa()} target="_blank" rel="noreferrer"><Phone size={16}/> {PHONE_DISPLAY}</a><small>© {new Date().getFullYear()} {NAME}</small></div></footer>
  <a className="wa" href={wa()} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><MessageCircle/></a>
  {intro&&<Intro done={()=>setIntro(false)}/>}
  {q&&<Quote close={()=>setQ(false)}/>}
 </>
}
