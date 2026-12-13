import React, { useMemo, useState } from 'react'
import { Search, Sparkles, ArrowUpRight, CalendarDays, Clock3, Globe2, FolderKanban, Trophy, PartyPopper, DoorOpen, UserRound, Menu, X, ChevronRight, Languages, ShieldCheck, FileText, Plus, Bookmark, ExternalLink } from 'lucide-react'

const categories = [
  { id:'all', label:'ყველა', en:'Discover', icon:Sparkles },
  { id:'projects', label:'პროექტები', en:'Projects', icon:FolderKanban },
  { id:'open-days', label:'ღია კარის დღეები', en:'Open Days', icon:DoorOpen },
  { id:'exchange', label:'გაცვლითი პროგრამები', en:'Exchange Programs', icon:Globe2 },
  { id:'competitions', label:'კონკურსები და სხვა', en:'Competitions & More', icon:Trophy },
  { id:'leaving-today', label:'LEAVING TODAY', en:'Leaving Today', icon:Clock3 },
  { id:'other', label:'სხვა', en:'Other', icon:PartyPopper },
]

const sample = [
  {id:1,title:'Youth Innovation Challenge',category:'competitions',org:'Youth Innovation Network',location:'საქართველო / ონლაინ',deadline:todayISO(),description:'გუნდური კონკურსი ახალგაზრდებისთვის, რომლებსაც ახალი იდეების შექმნა აინტერესებთ.',tags:['ინოვაცია','გუნდური მუშაობა','ონლაინ'],url:'https://example.com',verified:false},
  {id:2,title:'Future Leaders Project',category:'projects',org:'Future Leaders',location:'თბილისი',deadline:daysFromNow(8),description:'საგანმანათლებლო პროექტი ლიდერობისა და საზოგადოებრივი ჩართულობის შესახებ.',tags:['ლიდერობა','განათლება'],url:'https://example.com',verified:false},
  {id:3,title:'University Open Day',category:'open-days',org:'University Information Center',location:'თბილისი',deadline:daysFromNow(2),description:'გაიცანი სასწავლო პროგრამები, სტუდენტები და უნივერსიტეტის გარემო.',tags:['უნივერსიტეტი','ღია კარის დღე'],url:'https://example.com',verified:false},
  {id:4,title:'International Youth Exchange',category:'exchange',org:'Youth Exchange Hub',location:'ევროპა',deadline:daysFromNow(18),description:'საერთაშორისო საგანმანათლებლო გაცვლითი შესაძლებლობა ახალგაზრდებისთვის.',tags:['გაცვლა','საერთაშორისო'],url:'https://example.com',verified:false},
  {id:5,title:'Creative Meetup & Party',category:'other',org:'Community Events',location:'თბილისი',deadline:daysFromNow(5),description:'ახალგაზრდების შეხვედრა, ახალი ნაცნობობა და შემოქმედებითი აქტივობები.',tags:['შეხვედრა','სოციალური ღონისძიება'],url:'https://example.com',verified:false},
]
function todayISO(){return new Date().toLocaleDateString('en-CA')}
function daysFromNow(n){const d=new Date();d.setDate(d.getDate()+n);return d.toLocaleDateString('en-CA')}
function isToday(s){return s===todayISO()}
function prettyDate(s){return new Date(s+'T12:00:00').toLocaleDateString('ka-GE',{day:'numeric',month:'long',year:'numeric'})}

export default function App(){
  const [lang,setLang]=useState('ka')
  const [active,setActive]=useState('all')
  const [query,setQuery]=useState('')
  const [mobile,setMobile]=useState(false)
  const [showAuth,setShowAuth]=useState(false)
  const [showPortfolio,setShowPortfolio]=useState(false)
  const [saved,setSaved]=useState([])
  const [profile,setProfile]=useState({first:'',last:'',email:'',about:''})
  const [notice,setNotice]=useState('')
  const en=lang==='en'
  const t=(ka,eng)=>en?eng:ka
  const live=sample.filter(x=>x.deadline>=todayISO())
  const filtered=useMemo(()=>live.filter(x=>{
    const matchCat=active==='all'||(active==='leaving-today'?isToday(x.deadline):x.category===active)
    const q=query.trim().toLowerCase()
    const matchQuery=!q||[x.title,x.org,x.description,x.location,...x.tags].join(' ').toLowerCase().includes(q)
    return matchCat&&matchQuery
  }),[active,query,live])
  const leaving=live.filter(x=>isToday(x.deadline)).length
  function save(id){setSaved(s=>s.includes(id)?s.filter(x=>x!==id):[...s,id])}
  function submitProfile(e){e.preventDefault();setNotice(t('პროფილის მონაცემები ამ დემო ვერსიაში მხოლოდ ამ სესიაში ინახება. რეალური ანგარიშისთვის Supabase-ის კონფიგურაციაა საჭირო.','In this demo, profile details are kept only in this session. Configure Supabase for real accounts.'))}
  return <div className="app">
    <header className="topbar">
      <a className="brand" href="#" onClick={()=>setActive('all')} aria-label="CEPCOM home"><span>CEP</span><b>COM</b><i>.</i></a>
      <nav className="desktop-nav">{categories.slice(1).map(c=><button key={c.id} className={active===c.id?'nav-link active':'nav-link'} onClick={()=>setActive(c.id)}>{en?c.en:c.label}</button>)}</nav>
      <div className="top-actions"><button className="lang" onClick={()=>setLang(en?'ka':'en')}><Languages size={16}/>{en?'EN':'ქარ'}</button><button className="login" onClick={()=>setShowAuth(true)}>{t('შესვლა','Sign in')}</button><button className="menu-btn" onClick={()=>setMobile(!mobile)} aria-label="Menu">{mobile?<X/>:<Menu/>}</button></div>
    </header>
    {mobile&&<div className="mobile-nav">{categories.map(c=><button key={c.id} onClick={()=>{setActive(c.id);setMobile(false)}}>{en?c.en:c.label}</button>)}</div>}
    <main>
      <section className="hero">
        <div className="hero-copy"><div className="eyebrow"><span className="sparkle"><Sparkles size={14}/></span>{t('შენი შემდეგი შესაძლებლობა აქ იწყება','YOUR NEXT OPPORTUNITY STARTS HERE')}</div>
          <h1>{t('აღმოაჩინე.','Discover.')}<br/><em>{t('განვითარდი.','Grow.')}</em> {t('შექმენი მომავალი.','Shape your future.')}</h1>
          <p>{t('პროექტები, გაცვლითი პროგრამები, კონკურსები და ახალგაზრდული ღონისძიებები — ერთ სივრცეში.','Projects, exchange programs, competitions and youth events — all in one place.')}</p>
          <div className="searchbox"><Search size={20}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder={t('რა გაინტერესებს? სცადე „ლიდერობა“ ან „გაცვლა“','What are you looking for? Try “leadership” or “exchange”')}/><button onClick={()=>setActive('all')}><Sparkles size={17}/>{t('ძიება','Explore')}</button></div>
          <div className="hero-note"><ShieldCheck size={15}/>{t('შესაძლებლობები წყაროს გადამოწმებით ქვეყნდება','Opportunities should be published with source verification')}</div>
        </div>
        <div className="hero-art"><div className="orb orb-pink"></div><div className="orb orb-blue"></div><div className="floating-card fc-one"><span className="mini-icon pink"><Trophy size={18}/></span><div><b>{t('ახალი შესაძლებლობები','New opportunities')}</b><small>{t('შენი შემდეგი ნაბიჯი','Your next step')}</small></div><ArrowUpRight size={17}/></div><div className="floating-card fc-two"><span className="mini-icon blue"><Globe2 size={18}/></span><div><b>Exchange programs</b><small>Explore the world</small></div></div><div className="hero-stamp"><Sparkles size={26}/><span>MAKE<br/>IT<br/>HAPPEN</span></div><div className="art-caption">CEPCOM / 2026</div></div>
      </section>
      <section className="stats"><div><b>{live.length.toString().padStart(2,'0')}</b><span>{t('აქტიური შესაძლებლობა','Active opportunities')}</span></div><div><b>{categories.length-1}</b><span>{t('კატეგორია','Categories')}</span></div><div className="urgent-stat"><b>{leaving.toString().padStart(2,'0')}</b><span>{t('დღეს იწურება','Deadlines today')}</span></div><button className="portfolio-shortcut" onClick={()=>setShowPortfolio(true)}><UserRound size={18}/>{t('ჩემი პორტფოლიო','My portfolio')}<ArrowUpRight size={16}/></button></section>
      <section className="opportunities" id="opportunities">
        <div className="section-heading"><div><div className="eyebrow">{t('შეარჩიე შენი გზა','FIND YOUR PATH')}</div><h2>{active==='leaving-today'?'Leaving Today':t('შესაძლებლობები','Opportunities')}<span>.</span></h2><p>{t('იპოვე ის, რაც შენს ინტერესებსა და მიზნებს შეესაბამება.','Find what matches your interests and goals.')}</p></div><button className="text-link" onClick={()=>{setActive('all');setQuery('')}}>{t('ყველას ნახვა','View all')} <ArrowUpRight size={16}/></button></div>
        <div className="category-pills">{categories.map(c=><button key={c.id} onClick={()=>setActive(c.id)} className={active===c.id?'pill selected':'pill'}>{React.createElement(c.icon,{size:15})}{en?c.en:c.label}{c.id==='leaving-today'&&leaving>0&&<span className="count">{leaving}</span>}</button>)}</div>
        {active==='leaving-today'&&<div className="urgent-banner"><Clock3 size={18}/><div><b>{t('ბოლო შანსი — რეგისტრაცია დღეს სრულდება','Last chance — applications close today')}</b><span>{t('აქ ჩანს მხოლოდ ის შესაძლებლობები, რომელთა ბოლო ვადა დღევანდელი თარიღია.','Only opportunities with a deadline of today appear here.')}</span></div></div>}
        <div className="cards">{filtered.map((item,i)=><article className="op-card" key={item.id}><div className="card-top"><span className={'category-tag tag-'+item.category}>{categories.find(c=>c.id===item.category)?.label}</span><button className={saved.includes(item.id)?'save saved':'save'} onClick={()=>save(item.id)} aria-label="Save"><Bookmark size={17} fill={saved.includes(item.id)?'currentColor':'none'}/></button></div><div className="card-symbol">{item.category==='exchange'?<Globe2/>:item.category==='competitions'?<Trophy/>:item.category==='open-days'?<DoorOpen/>:item.category==='other'?<PartyPopper/>:<FolderKanban/>}</div><h3>{item.title}</h3><div className="org">{item.org} · {item.location}</div><p>{item.description}</p><div className="tags">{item.tags.map(tag=><span key={tag}>{tag}</span>)}</div><div className="card-footer"><span className={isToday(item.deadline)?'deadline today':'deadline'}><CalendarDays size={15}/>{isToday(item.deadline)?t('დღეს იწურება','Due today'):prettyDate(item.deadline)}</span><a href={item.url} target="_blank" rel="noreferrer">{t('დეტალები','Details')} <ExternalLink size={14}/></a></div>{!item.verified&&<div className="demo-note">{t('სადემონსტრაციო ჩანაწერი — გადაამოწმე წყარო','Sample listing — verify source')}</div>}</article>)}</div>
        {filtered.length===0&&<div className="empty"><Sparkles size={28}/><h3>{t('შესაბამისი შესაძლებლობა ვერ მოიძებნა','No matching opportunities found')}</h3><p>{t('სცადე სხვა საძიებო სიტყვა ან კატეგორია.','Try another search term or category.')}</p></div>}
      </section>
      <section className="ai-strip"><div className="ai-icon"><Sparkles size={25}/></div><div><span className="eyebrow">CEPCOM AI</span><h2>{t('შენი ინტერესები. სწორი შესაძლებლობები.','Your interests. The right opportunities.')}</h2><p>{t('AI დაგეხმარება მოძიებაში, კატეგორიზაციასა და CV-ის მომზადებაში.','AI can help with discovery, categorization and CV preparation.')}</p></div><button onClick={()=>setNotice(t('AI ასისტენტი გააქტიურდება Supabase Edge Function-ისა და AI API-ის კონფიგურაციის შემდეგ.','The AI assistant becomes active after configuring the Supabase Edge Function and AI API.'))}>{t('გაიგე მეტი','Learn more')} <ArrowUpRight size={17}/></button></section>
      <section className="portfolio-promo"><div><span className="eyebrow">{t('შენი პირადი სივრცე','YOUR PERSONAL SPACE')}</span><h2>{t('შექმენი პორტფოლიო, რომელიც შენს ამბავს ჰყვება.','Build a portfolio that tells your story.')}</h2><p>{t('შეაგროვე მიღწევები, სერტიფიკატები და გამოცდილება ერთ ადგილას. შემდეგ შექმენი CV შენი პორტფოლიოს საფუძველზე.','Bring achievements, certificates and experience together. Then build a CV from your portfolio.')}</p><button className="primary" onClick={()=>setShowPortfolio(true)}>{t('პორტფოლიოს შექმნა','Create portfolio')} <ChevronRight size={17}/></button></div><div className="portfolio-visual"><div className="profile-sheet"><div className="avatar"><UserRound size={28}/></div><div className="sheet-lines"><i></i><i></i><i></i></div><div className="certificate"><FileText size={21}/><span>Certificate<br/><small>Achievement unlocked</small></span></div></div><div className="pink-dot"></div></div></section>
    </main>
    <footer><a className="brand" href="#"><span>CEP</span><b>COM</b><i>.</i></a><span>{t('შესაძლებლობები ყველასთვის.','Opportunities for everyone.')}</span><small>© 2026 CEPCOM</small></footer>
    {notice&&<div className="toast" onClick={()=>setNotice('')}>{notice}<button><X size={16}/></button></div>}
    {showAuth&&<div className="modal-backdrop" onClick={()=>setShowAuth(false)}><div className="modal" onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setShowAuth(false)}><X/></button><span className="eyebrow">CEPCOM ACCOUNT</span><h2>{t('შემოგვიერთდი','Join CEPCOM')}</h2><p>{t('რეგისტრაცია და უსაფრთხო ავტორიზაცია Supabase-ის დაკავშირების შემდეგ ჩაირთვება.','Sign-up and secure login will be enabled after Supabase is connected.')}</p><div className="form-hint"><ShieldCheck size={18}/> {t('საჭიროა ელფოსტა, სახელი, გვარი და პაროლი.','Email, first name, last name and password are required.')}</div><button className="primary full" onClick={()=>{setShowAuth(false);setNotice(t('ჯერ საჭიროა Supabase-ის კონფიგურაცია — იხილე README.','Supabase setup is required first — see README.'))}}>{t('გასაგებია','Got it')}</button></div></div>}
    {showPortfolio&&<div className="modal-backdrop" onClick={()=>setShowPortfolio(false)}><div className="modal portfolio-modal" onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setShowPortfolio(false)}><X/></button><span className="eyebrow">MY CEPCOM</span><h2>{t('ჩემი პორტფოლიო','My portfolio')}</h2><p>{t('მოგვიყევი შენ შესახებ. სრული შენახვა და სერტიფიკატების ატვირთვა ჩაირთვება ანგარიშის გააქტიურების შემდეგ.','Tell us about yourself. Persistent storage and certificate uploads will be enabled after account setup.')}</p><form onSubmit={submitProfile}><div className="two-fields"><input required placeholder={t('სახელი','First name')} value={profile.first} onChange={e=>setProfile({...profile,first:e.target.value})}/><input required placeholder={t('გვარი','Last name')} value={profile.last} onChange={e=>setProfile({...profile,last:e.target.value})}/></div><input required type="email" placeholder="Email" value={profile.email} onChange={e=>setProfile({...profile,email:e.target.value})}/><textarea placeholder={t('მომიყევი შენს ინტერესებზე, გამოცდილებასა და მიღწევებზე...','Tell us about your interests, experience and achievements...')} value={profile.about} onChange={e=>setProfile({...profile,about:e.target.value})}/><button className="primary full" type="submit">{t('შენახვა','Save profile')} <ArrowUpRight size={16}/></button></form><div className="form-hint"><FileText size={17}/>{t('CV Builder და PDF ექსპორტი შემდეგი ინტეგრაციის ეტაპია.','CV Builder and PDF export are part of the next integration stage.')}</div></div></div>}
  </div>
}
