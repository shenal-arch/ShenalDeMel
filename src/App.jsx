import React, {useEffect, useRef, useState} from 'react'
import {ArrowUpRight} from '@phosphor-icons/react/dist/csr/ArrowUpRight'
import {ArrowDown} from '@phosphor-icons/react/dist/csr/ArrowDown'
import {ArrowLeft} from '@phosphor-icons/react/dist/csr/ArrowLeft'
import {ArrowRight} from '@phosphor-icons/react/dist/csr/ArrowRight'
import {Circle} from '@phosphor-icons/react/dist/csr/Circle'
import {Plus} from '@phosphor-icons/react/dist/csr/Plus'
import {X} from '@phosphor-icons/react/dist/csr/X'
import {MagnifyingGlassPlus} from '@phosphor-icons/react/dist/csr/MagnifyingGlassPlus'
import {CopySimple} from '@phosphor-icons/react/dist/csr/CopySimple'
import links from './urls.json'

const email = 'shenalrdemel@gmail.com'
const file = path => globalThis.__files?.[path] || path
const photo = name => file('/media/' + name + '.webp')
const projects = {
  koachhub: {
    name:'KoachHub', cover:'k2', label:'Football club management',
    summary:'How grassroots teams moved attendance, match planning and player records off paper.',
    headline:'From paper records to a shared view of player progress',
    context:'Mobile & tablet', status:'Live product',
    intro:'Coaches used paper registers for attendance, fixtures and player records. Parents could see the score, but had little insight into how their child was developing.',
    ownership:'I was the sole designer on my KoachHub projects. I used feedback from pilot customers to map the workflows, built mobile prototypes for stakeholders and checked the implementation with engineers.',
    parts:[
      ['Give each role a clear starting point', 'Coaches work with a whole squad. Players and parents follow one player’s progress. I designed separate roles so families could go straight to evaluations and match records without navigating team administration.', 'k1','Role selection and player profiles'],
      ['Plan a line-up on the pitch', 'A list of names tells a coach who is playing. It takes a pitch view to see where everyone fits. I placed players in formation alongside the squad and match controls, so coaches can review positions as they plan changes.', 'k2','Formation and match controls on tablet and phone']
    ],
    outcome:'Teams now use the app to mark attendance, organise matches and keep player records. Parents and players can follow development and review past matches directly.',
    stats:[['5,000+','Users'],['7,000+','Practice sessions'],['250+','Teams'],['46','Clubs'],['13','Countries']],
    question:'What does each person need on match day?',
    examples:[
      ['Coach','Who’s available?','Check attendance, choose a line-up and place players in formation.'],
      ['Player','How am I improving?','Review past matches alongside individual evaluations and the next development goal.'],
      ['Parent','How is my child doing?','Open the linked player profile to see match records and follow progress between games.']
    ]
  },
  esana:{
    name:'Esana',cover:'e1',label:'Restaurant ordering & operations',
    summary:'How staff can track a meal from the first order to payment and pickup.',
    headline:'One order queue for WhatsApp and Uber Eats',
    context:'Web app', status:'Case study',
    intro:'An order can be accepted, still unpaid and already in preparation. A single status gives the kitchen and the cashier different answers to the same question.',
    ownership:'I designed both sides of the ordering experience, from the customer’s menu and order summary to the tools staff use to review orders across channels.',
    parts:[
      ['Make the price visible as the order changes', 'Changing a portion or adding an extra changes the cost of the meal. I kept the item options alongside a running summary so customers could check the total before confirming.', 'e1','Portions, extras and the order summary'],
      ['Separate the decisions staff need to make', 'I separated order acceptance, payment and fulfilment. Staff can check whether to prepare a meal, collect money or hand over an order without guessing what a single status means.', 'e2','Merchant dashboard with order totals and sales by channel']
    ],
    outcome:'A cashier can see that payment is due while the kitchen sees that an order is ready to prepare. I’d test this distinction during a simulated lunch rush by asking staff to flag unpaid pickups and identify which orders can go to the kitchen.',
    question:'How can one order have three states?',
    examples:[
      ['Accepted','The kitchen can start','The restaurant has confirmed the order. The customer still needs to pay.', ['Accepted','Pending','Preparing']],
      ['Paid','The cashier records payment','Payment is complete. The meal is still being prepared.', ['Accepted','Paid','Preparing']],
      ['Ready','The meal can be collected','Preparation is complete and the cashier can confirm payment at handover.', ['Accepted','Paid','Ready for pickup']]
    ]
  }
}
const others = [
  [3,'Your Medical Reports','Patient records','Website','Help patients organise test results, read a report and ask a follow-up question.'],
  [1,'Dinerra','Food ordering','Figma','Guide diners from a promotion to the menu and into their order.'],
  [0,'Cressida Resort','Resort bookings','Figma','Bring apartment selection, reservation details and payment into one mobile booking flow.'],
  [5,'Eleanor Healthcare','Healthcare services','Website','Help families compare care services and find the right person to contact.'],
  [9,'NKAR','Travel planning','Figma','Connect destination selection with the day-by-day details of a trip.'],
  [8,'MAS','Corporate website','Adobe XD','Present apparel innovation, company stories and the brand through a redesigned website.'],
  [10,'Core Being Coach','Coaching','Figma','Introduce the coaching approach and guide prospective clients towards their first session.'],
  [2,'More Shop','Mobile shopping','UI8','A mobile UI kit covering product discovery, checkout and order tracking.'],
  [4,'Foodiee','Food delivery','UI8','A mobile UI kit for saving favourite dishes, ordering meals and tracking deliveries.']
].map(([key,title,desc,dest,detail])=>({key,title,desc,dest,detail,img:'p'+key,
  type:dest==='Website'?'Websites':dest==='UI8'?'UI kits':'Prototypes'}))

const Arrow = () => <ArrowUpRight weight="bold" aria-hidden="true"/>
const Cv = ({open}) => <button className="pill" onClick={()=>open('cv')} aria-haspopup="dialog">Download CV <ArrowDown weight="bold" aria-hidden="true"/></button>

function Header({page,open,study}) {
  return <header>
    <a href="#home" className="brand"><img alt="" src={photo('shenal')}/>Shenal De Mel</a>
    <nav aria-label="Main">{['Work','About','Contact'].map(label=>{
      const id=label.toLowerCase(), current=page===id || (id==='work' && !['contact','about'].includes(page))
      return <a key={id} href={'#'+(study&&id==='contact'?study+'/':'')+id} aria-current={current?'location':undefined}>{current && <Circle aria-hidden="true" weight="fill"/>}{label}</a>
    })}</nav>
    <Cv open={open}/>
  </header>
}
function Gallery({open}){
  const [filter,setFilter]=useState('All')
  const visible=others.filter(p=>filter==='All'||filter===p.type)
  return <section id="all" tabIndex="-1">
    <div className="sectionHead"><h2>More projects</h2><a href="#work"><ArrowLeft/> Selected work</a></div>
    <div className="choices" role="group" aria-label="Filter projects">
      {['All','Prototypes','Websites','UI kits'].map(f=><button key={f} aria-pressed={f===filter} onClick={()=>setFilter(f)}>{f}</button>)}
    </div>
    <span className="sr" role="status">{visible.length} projects</span>
    <div className="gallery">{visible.map(p=>
      <button key={p.key} onClick={()=>open(p)} aria-haspopup="dialog">
        <span className="cover"><img src={photo(p.img)} alt="" loading="eager"/></span>
        <span><strong>{p.title}</strong><small>{p.desc} · {p.dest}</small></span><Plus aria-hidden="true"/>
      </button>)}</div>
  </section>
}
function Home({expanded,open}) {
  return <>
    <section className="hero">
      <h1><span className="star" aria-hidden="true"><Plus weight="bold"/><Plus weight="bold"/></span>Senior Product<br/>Designer<span>.</span></h1>
      <div><p>I designed KoachHub to help football clubs move off paper. It’s reached 5,000+ users in 13 countries.</p>
        <p className="location">Colombo, Sri Lanka <span>·</span> Open to local &amp; remote roles</p></div>
    </section>
    <section id="work" tabIndex="-1">
      <div className="sectionHead"><h2>Selected work</h2>
        <a href={expanded?'#work':'#all'}>{expanded?<>Show less <X/></>:<>View all work <ArrowRight/></>}</a>
      </div>
      <div className="grid">{Object.entries(projects).map(([id,item])=>
        <a className="project" key={id} href={'#'+id} aria-label={item.name+' — '+item.label+' case study'}>
          <div className="cover"><img src={photo(item.cover)} alt=""/></div>
          <div className="caption"><h3>{item.name} <Arrow/></h3><p>{item.label}</p></div>
          <p className="summary">{item.summary}</p>
          <span className="read">Read case study <ArrowRight/></span>
        </a>)}</div>
      {expanded && <Gallery open={open}/>}
    </section>
  </>
}
function About({open}) {
  return <section id="about" tabIndex="-1" className="split">
    <div><h2>About me</h2><img alt="Shenal De Mel" className="portrait" src={photo('shenal')} loading="lazy"/></div>
    <div><p className="lead">I’m Shenal, a designer based in Colombo. I’ve spent 11+ years working across visual design, UI and UX.</p>
    <p>I’ve designed more than five products, from tools for football coaches to healthcare and education platforms. I work with teams in Sri Lanka and Singapore, from early prototypes through design reviews with engineers.</p>
    <div className="job"><div><h3>Koach Hub</h3>UI/UX Designer · Remote</div><small>Apr 2021 – Present</small></div>
    <p>I’m the sole designer on my assigned projects. Alongside KoachHub, I led UX for SkoutHub and Tutorreels.</p>
    <div className="job"><div><h3>DXDY</h3>Senior UI/UX Designer</div><small>Nov 2019 – Present</small></div>
    <p>I managed a junior designer, assigning tasks, reviewing work and coaching them through revisions. I’ve also built design systems for healthcare and education products and worked on 15+ brand and e-commerce sites.</p>
    <Cv open={open}/></div>
  </section>
}
function Contact({study}){
  const [feedback,set]=useState('')
  async function copy(){
    try{await navigator.clipboard.writeText(email);set('Email copied')}
    catch{const r=document.createRange();r.selectNodeContents(document.getElementById('email'));const s=window.getSelection();s.removeAllRanges();s.addRange(r);set('Email selected. Use Copy.')}
    setTimeout(()=>set(''),3500)
  }
  return <footer id="contact" tabIndex="-1">
    <div className="split"><h2>Contact</h2><div>
      <p className="lead">I’m looking for a senior product design or UI/UX role in Sri Lanka or with a remote team worldwide.</p>
      <p>Colombo, Sri Lanka · UTC+5:30</p>
      <a href={'mailto:'+email} id="email">{email} <Arrow/></a>
      <div className="actions"><button onClick={copy} aria-live="polite"><CopySimple aria-hidden='true'/>{feedback||'Copy email'}</button><a href="https://www.linkedin.com/in/shenzdemel/" target="_blank" rel="noreferrer">LinkedIn <Arrow/></a></div>
    </div></div>
    <div className="end">© Shenal De Mel <a href={study?"#"+study:"#home"}>Back to top <ArrowDown/></a></div>
  </footer>
}
function Example({item}){
  const [index,choose]=useState(0)
  const [,title,copy,states]=item.examples[index]
  return <section className="example">
    <div><small>{states?'Example pickup order':'Role comparison'}</small><h2>{item.question}</h2></div>
    <div>
      <div className="choices" role="group" aria-label={states?'Example order stage':'View by role'}>
        {item.examples.map(([label],i)=><button key={label} aria-pressed={i===index} onClick={()=>choose(i)}>{label}</button>)}
      </div>
      <div aria-live="polite" aria-atomic="true"><h3>{title}</h3><p>{copy}</p>
        {states&&<dl className="states">{states.map((s,i)=><div key={i}><dt>{['Order','Payment','Kitchen'][i]}</dt><dd>{s}</dd></div>)}</dl>}
      </div>
    </div>
  </section>
}
function CaseStudy({id,open}) {
  const item=projects[id], next=id==='esana'?'koachhub':'esana'
  return <article>
    <a className="back" href="#work"><ArrowLeft/> Selected work</a>
    <h1>{item.name}<span>.</span></h1>
    <p className="headline">{item.headline}</p>
    <div className="meta">{['UI/UX Designer',item.context,item.status].map(m=><span key={m}>{m}</span>)}</div>
    {item.stats && <dl className="metrics" aria-label="KoachHub product usage">{item.stats.map(([num,label])=><div key={label}><dt>{label}</dt><dd>{num}</dd></div>)}</dl>}
    <div className="brief"><section><h2>The challenge</h2><p>{item.intro}</p></section><section><h2>My role</h2><p>{item.ownership}</p></section></div>
    {item.parts.map(([title,text,img,alt],i)=><section key={img} className="decision">
      <div><small>Design decision 0{i+1}</small><h2>{title}</h2><p>{text}</p></div>
      <figure><button onClick={()=>open({img,alt})} aria-label={'Enlarge '+alt} aria-haspopup="dialog">
        <img src={photo(img)} alt={alt} style={{aspectRatio:({k1:1374/1146,k2:1556/1012,e1:1488/1058,e2:1.5})[img]}} loading="lazy"/>
        <span className="glass"><MagnifyingGlassPlus aria-hidden="true"/></span>
      </button><figcaption>{alt}</figcaption></figure>
    </section>)}
    <Example item={item}/>
    <div className="split result"><h2>{item.stats?'What changed':'What I’d test next'}</h2><p>{item.outcome}</p></div>
    <div className="end"><a href="#all"><ArrowLeft/> More projects</a><a href={'#'+next}>Next · {projects[next].name} <ArrowRight/></a></div>
  </article>
}
function Modal({value,close}){
  const ref=useRef()
  const [zoom,setZoom]=useState(false)
  useEffect(()=>{const d=ref.current, trigger=document.activeElement;d.showModal();return ()=>{d.close();if(trigger?.isConnected)trigger.focus({preventScroll:true})}},[])
  const cv=value==='cv', preview=!cv&&value.title
  return <dialog ref={ref} aria-labelledby="dialog-title" className={cv?'cv':preview?'preview':'zoom'} onCancel={close} onClick={e=>{if(e.target===ref.current) close()}}>
    <div><div className="sectionHead"><h2 id="dialog-title">{cv?'Download CV':value.title||value.alt}</h2><button aria-label="Close" onClick={close}><X/></button></div>
    {cv?['Remote','Sri-Lanka'].map((place,i)=>{
      const pdf='Shenal-De-Mel-'+place+'.pdf'
      return <a key={place} href={file('/'+pdf)} download={pdf}><div><strong>{i?'Sri Lanka':'International remote'}</strong><small>{i?'Senior UI/UX Designer':'Senior Product Designer'} · PDF</small></div><ArrowDown/></a>
     }):preview?<><img src={photo(value.img)} alt={value.desc}/><p>{value.detail}</p>
      <a href={links[value.key]} target="_blank" rel="noreferrer">{value.dest==='Website'?'Visit website':value.dest==='UI8'?'View kit on UI8':'Open '+value.dest+' prototype'} <Arrow/><span className="sr">Opens in a new tab</span></a></>
      :<div className="pan" tabIndex={zoom?0:-1} role="region" aria-label="Project image"><button aria-label={zoom?'Zoom out':'Zoom in'} aria-pressed={zoom} onClick={()=>setZoom(!zoom)}><img src={photo(value.img)} alt={value.alt}/></button></div>}</div>
  </dialog>
}
function hash(){return typeof location==="undefined"?"home":location.hash.slice(1)||'home'}
export function App(){
  const [route,change]=useState(hash),[modal,open]=useState(null)
  const [root,anchor]=route.split('/')
  const study=Object.hasOwn(projects,root)?root:null
  const page=anchor||root
  useEffect(()=>{
    const navigate=()=>{open(null);change(hash())}
    window.addEventListener('hashchange',navigate)
    return ()=>window.removeEventListener('hashchange',navigate)
  },[])
  useEffect(()=>{
    document.title=(study?projects[study].name+' — ':'')+'Shenal De Mel — Senior Product Designer'
    const dest=document.getElementById(study&&!anchor?'home':page)||document.getElementById('home')
    if(location.hash)dest?.focus({preventScroll:true})
    dest?.scrollIntoView()
  },[route])
  return <div id="home" tabIndex="-1">
    <a className="skip" href={study?'#'+study+'/main':'#main'}>Skip to content</a>
    <Header study={study} page={page} open={open}/>
    <main id="main" tabIndex="-1">{study?<CaseStudy key={study} id={study} open={open}/>:<><Home open={open} expanded={page==='all'}/><About open={open}/></>}</main>
    <Contact study={study}/>
    {modal && <Modal value={modal} close={()=>open(null)}/>}
  </div>
}
