'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { FiArrowUpRight, FiArrowUp, FiArrowRight, FiArrowLeft, FiCopy, FiCheck, FiMenu, FiX, FiMapPin, FiMaximize2, FiPause, FiPlay } from 'react-icons/fi'
import { FaWhatsapp, FaLinkedin } from 'react-icons/fa'

const sitePath = process.env.NEXT_PUBLIC_SITE_BASE_PATH || ''
const email = 'mrnickfetrat@gmail.com'
const whatsapp = 'https://wa.me/989104610074'
const linkedin = 'https://www.linkedin.com/in/farshadnickfetrat/'
const youtube = 'https://www.youtube.com/channel/UCGmtxP4SwY-xAEI8dEGYLow'
const packops = 'https://packops.ir/teacher/farshad-nickfetrat/'
const announcement = 'https://www.linkedin.com/posts/farshadnickfetrat_devopsiran-aradarpanet-activity-7486704479916982272-9Y5V'
const farewell = 'https://www.linkedin.com/posts/farshadnickfetrat_alibaba-farshadnick-devops-activity-7259516913200906240-OhAm'
const outside = { target:'_blank', rel:'noopener noreferrer' }
const burst = 'polygon(' + Array.from({length:34},(_,i)=>{
  const radius = i%2 ? 42 : 50, angle = i*Math.PI/17
  return (50+radius*Math.cos(angle)).toFixed(3)+'% '+(50+radius*Math.sin(angle)).toFixed(3)+'%'
}).join(',') + ')'

const founder = 'https://www.youtube.com/watch?v=ntftRdSKFo4'
const events = [
  {"key": "linuxfest", "title": "Linux Fest", "venue": "Amirkabir University of Technology, Tehran", "date": "Oct 2026", "kind": "Talk", "text": "In my talk on automation, I shared how we used n8n to lower server costs. We also looked at where AI agents fit into the work of an operations team.", "photos": [{"file": "linuxfest-1.jpg", "alt": "Farshad speaking into a microphone at Linux Fest"}, {"file": "linuxfest-2.jpg", "alt": "The lecture hall at Amirkabir University"}, {"file": "linuxfest-3.jpg", "alt": "A slide on monitoring during the talk"}, {"file": "linuxfest-4.jpg", "alt": "Attendees talking with the speaker after the session"}, {"file": "linuxfest-5.jpg", "alt": "Speakers and attendees in the lecture hall"}, {"file": "linuxfest-6.jpg", "alt": "Participants outside the university building"}], "source": "https://packops.ir/events/linux-fest-2026/", "external": ["Watch the talk", "https://www.youtube.com/watch?v=7Q1GNRdk8f8"]},
  {"key": "talk-2", "title": "PackOps Talk 2", "venue": "Haft-o-Hasht Innovation Factory, Tehran", "date": "Dec 2026", "kind": "Community", "text": "I brought engineers from different teams together to compare how they handle real traffic with NGINX. The audience had just as many stories to share as the speakers.", "photos": [{"file": "talk-2-1.webp", "alt": "A speaker facing the PackOps Talk audience"}, {"file": "talk-2-2.webp", "alt": "Questions from the audience"}, {"file": "talk-2-3.webp", "alt": "Speakers at the front of the room"}, {"file": "talk-2-4.webp", "alt": "Meeting other community members"}, {"file": "talk-2-5.webp", "alt": "A conversation between sessions"}, {"file": "talk-2-6.webp", "alt": "The PackOps Talk 2 group photograph"}], "source": "https://packops.ir/packops-talk-2-photo-report/"},
  {"key": "webinar", "title": "DevOps in the AI era", "venue": "Online · PackOps", "date": "Dec 2026", "kind": "Talk", "text": "I joined two fellow instructors to talk about the skills new engineers need and how to review an AI agent’s suggestions before making a change.", "photos": [{"file": "webinar-1.webp", "alt": "Official PackOps webinar poster featuring the three speakers"}], "source": "https://packops.ir/events/devops-ai-webinar/"},
  {"key": "talk-1", "title": "PackOps Talk 1", "venue": "Bam-e Tehran", "date": "Nov 2026", "kind": "Community", "text": "Our first meetup started with a walk and continued around a café table. We talked about disagreements during incidents, conversations with managers and when to step away from work.", "photos": [{"file": "talk-1-1.webp", "alt": "Conversation around the café table"}, {"file": "talk-1-2.webp", "alt": "The group seated at the first meetup"}, {"file": "talk-1-3.webp", "alt": "Attendees together at Bam-e Tehran"}], "source": "https://packops.ir/events/پکاپس-تاک-شماره-۱-دورهمی-دواپسی-در-بام/"},
  {"key": "production", "title": "Production Grade DevOps", "venue": "DevOps Iran", "date": "Aug 2026", "kind": "Talk", "text": "We shared lessons from building teams, working across departments and finding a first role in operations.", "photos": [{"file": "production-1.jpg", "alt": "A presentation at the DevOps Iran seminar"}, {"file": "production-2.jpg", "alt": "A speaker on the seminar stage"}, {"file": "production-3.jpg", "alt": "The seminar group in the auditorium"}], "source": "https://packops.ir/events/سمینار-انتقال-تجربه-production-grade-devops/"},
  {"key": "monitoring", "title": "Monitoring Stack", "venue": "PackOps · Class of 2025", "date": "Oct 2025", "kind": "Community", "text": "After the course, we met to share stories about reliability and the people behind it. The group also heard how HR teams approach hiring.", "photos": [{"file": "monitoring-1.jpg", "alt": "Instructor leading the classroom discussion"}, {"file": "monitoring-2.jpg", "alt": "Participants listening to a presentation"}, {"file": "monitoring-3.jpg", "alt": "The Monitoring Stack group after the course"}], "source": "https://packops.ir/events/ایونت-دوره-monitoring-stack-2025/"},
  {"key": "guilan", "title": "University of Guilan", "venue": "Rasht, Iran", "date": "Apr 2025", "kind": "Talk", "text": "Our PackOps team took real workplace problems into the lecture hall. Students asked about team practices, career paths and what to learn first.", "photos": [{"file": "guilan-1.jpg", "alt": "Students in the University of Guilan lecture hall"}, {"file": "guilan-2.jpg", "alt": "A group photograph after the seminar"}, {"file": "guilan-3.jpg", "alt": "Participants on stage with certificates"}], "source": "https://packops.ir/events/سمینار-دانشگاه-دولتی-گیلان-دواپس/"},
  {"key": "action", "title": "Kubernetes & DevOps in Action", "venue": "PackOps · Alumni gathering", "date": "Apr 2025", "kind": "Community", "text": "We reunited after the course so participants could compare their first experiences applying what they had learned at work.", "photos": [{"file": "action-1.jpg", "alt": "The class gathered in the workshop room"}, {"file": "action-2.jpg", "alt": "Participants at the course meetup"}], "source": "https://packops.ir/events/ایونت-kubernetes-و-devops-in-action/"},
  {"key": "elecomp", "title": "Guilan ELECOMP", "venue": "Guilan, Iran", "date": "Winter 2024–25", "kind": "Talk", "text": "I joined a conversation at the exhibition about where teams lose time in delivery and what they can improve in their day-to-day operations.", "photos": [{"file": "elecomp-1.jpg", "alt": "A panel conversation on the ELECOMP stage"}, {"file": "elecomp-2.jpg", "alt": "A conversation on the exhibition floor"}], "source": "https://packops.ir/events/الکامپ-استان-گیلان/"},
  {"key": "k8s", "title": "Mastering Kubernetes", "venue": "PackOps · Group mentoring", "date": "Sep 2024", "kind": "Mentoring", "text": "We wrapped up the course with a mentoring session. Engineers from different companies brought their questions, and everyone took home a CKA book.", "photos": [{"file": "k8s-1.jpg", "alt": "Farshad addressing the mentoring group"}, {"file": "k8s-2.jpg", "alt": "The mentors at the front of the room"}, {"file": "k8s-3.jpg", "alt": "A mentor speaking at the worktable"}, {"file": "k8s-4.jpg", "alt": "A discussion around the table"}, {"file": "k8s-5.jpg", "alt": "The group with their books"}], "source": "https://www.linkedin.com/posts/farshadnickfetrat_kubernetes-cka-farshadnick-activity-7245763844613058560-C3NE"},
  {"key": "mentoring", "title": "DevOps in Action", "venue": "PackOps · Group mentoring", "date": "2024", "kind": "Mentoring", "text": "Arian Saberi and I met with the DevOps in Action students for a group mentoring session.", "photos": [{"file": "mentoring-1.jpg", "alt": "Students and mentors at the DevOps in Action meetup"}], "source": "https://packops.ir/events/devops-in-action-mentoring/"},
  {"key": "alibaba", "title": "Alibaba Travels", "venue": "Knowledge-sharing seminar", "date": "Jul 2023", "kind": "Talk", "text": "Alongside Mohammadreza Tavakoli and Sadegh Razaghi, I shared lessons from our work at Alibaba. My session explored how to weigh licensing, training and long-term support when choosing tools.", "photos": [{"file": "alibaba-1.jpg", "alt": "Farshad presenting at the Alibaba seminar"}, {"file": "alibaba-2.jpg", "alt": "A speaker in front of the presentation screen"}, {"file": "alibaba-3.jpg", "alt": "A presentation on the main stage"}, {"file": "alibaba-4.jpg", "alt": "Questions from attendees in the atrium"}, {"file": "alibaba-5.jpg", "alt": "Colleagues gathering at Alibaba"}], "source": "https://www.linkedin.com/feed/update/urn:li:activity:7088425070938726400/", "external": ["Watch my session", "https://www.linkedin.com/posts/farshadnickfetrat_alibabagroup-alibaba-%D8%B9%D9%84%DB%8C%D8%A8%D8%A7%D8%A8%D8%A7-activity-7091320241141501953-7Vsz"]},
]
// Leadership roles first, then senior specialists. Preserve source order within each level.
const recommendations = [
  {
    "name": "Amir Mohammad Moradi",
    "role": "SRE Team Lead · Snapp! Box",
    "photo": "amir-mohammad-moradi-726066243.jpg",
    "profile": "https://www.linkedin.com/in/amir-mohammad-moradi-726066243/",
    "en": "Clear, patient leadership and mentoring.",
    "fa": "رهبری و منتورینگ شفاف و صبورانه."
  },
  {
    "name": "Iman Abrehdari",
    "role": "SRE Tech Lead · MyDigipay",
    "photo": "iman-abrehdari.jpg",
    "profile": "https://www.linkedin.com/in/iman-abrehdari/",
    "en": "Supportive teaching, from fundamentals to advanced concepts.",
    "fa": "آموزش همراه با حمایت، از مبانی تا مفاهیم پیشرفته."
  },
  {
    "name": "Reza Asadi",
    "role": "Senior DevOps Engineer",
    "photo": "rez4sadi.jpg",
    "profile": "https://www.linkedin.com/in/rez4sadi/",
    "en": "Improves efficiency and supports colleagues through mentorship.",
    "fa": "بهبود بهره‌وری و حمایت از همکاران از طریق منتورینگ."
  },
  {
    "name": "Milad Darmandi",
    "role": "Senior Security Analyst",
    "photo": "miladdr70.jpg",
    "profile": "https://www.linkedin.com/in/miladdr70/",
    "en": "Explains complex systems clearly to nontechnical people.",
    "fa": "توضیح روشن سیستم‌های پیچیده برای افراد غیرفنی."
  },
  {
    "name": "Bahman Jafarzadeh",
    "role": "Back-end Developer · ADLAS",
    "photo": "bahman026.jpg",
    "profile": "https://www.linkedin.com/in/bahman026/",
    "en": "Shares knowledge and improves processes through teamwork.",
    "fa": "اشتراک دانش و بهبود فرایندها با همکاری تیمی."
  },
  {
    "name": "Ehsan Hedayatpour",
    "role": "DevOps Engineer · Rabobank",
    "photo": "ehsanhedayatpour.jpg",
    "profile": "https://www.linkedin.com/in/ehsanhedayatpour/",
    "en": "A valued Alibaba teammate with thoughtful problem-solving.",
    "fa": "همکاری ارزشمند در علی‌بابا با توان حل مسئله."
  },
  {
    "name": "Amirhossein Tahmasebi",
    "role": "IT and Infrastructure",
    "photo": "amirhosein-tahmasebi.jpg",
    "profile": "https://www.linkedin.com/in/amirhosein-tahmasebi/",
    "en": "A trusted collaborator across shared projects.",
    "fa": "همکاری قابل‌اعتماد در پروژه‌های مشترک."
  },
  {
    "name": "Ehsan Ghasemian",
    "role": "DevOps Engineer",
    "photo": "ehsan-ghasemian.jpg",
    "profile": "https://www.linkedin.com/in/ehsan-ghasemian/",
    "en": "Communicates clearly and teaches valuable lessons.",
    "fa": "بیان روشن و آموزش نکات ارزشمند."
  },
  {
    "name": "Oveis Pourhabib",
    "role": "DevOps Engineer",
    "photo": "oveis-p-16a98a21a.jpg",
    "profile": "https://www.linkedin.com/in/oveis-p-16a98a21a/",
    "en": "Values his work ethic and years of collaboration.",
    "fa": "تأکید بر اخلاق کاری و سال‌ها تجربهٔ همکاری."
  }
]

function Brand(){
  return <a className="brand" href="#home">Farshadnick</a>
}

function Header(){
  const [menu,setMenu] = useState(false)
  const trigger = useRef<HTMLButtonElement>(null)
  return <header className="wrap" onClick={e=>{if((e.target as Element).closest('a'))setMenu(false)}}
    onKeyDown={e=>{if(e.key==='Escape'){setMenu(false);trigger.current?.focus()}}}
    onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setMenu(false)}}>
    <Brand/>
    <button className="menu round" ref={trigger} aria-expanded={menu} aria-controls="navigation" aria-label={menu?'Close menu':'Open menu'} onClick={()=>setMenu(!menu)}>{menu?<FiX/>:<FiMenu/>}</button>
    <nav id="navigation" className={menu?'expanded':''} aria-label="Main">
      <a href="#experience">Experience</a><a href="#events">Events</a><a href="#mentoring">Mentoring</a><a href="#feedback">Recommendations</a>
    </nav>
    <a className="hello" href={whatsapp} {...outside} aria-label="Say hello on WhatsApp"><span>Say hello</span><FaWhatsapp aria-hidden/></a>
  </header>
}

function Hero(){
  return <section className="gridpaper" aria-labelledby="identity">
    <div className="hero">
      <Header/>
      <div className="headline">
        <div className="label">Leadership &nbsp; + &nbsp; AI transformation</div>
        <h1 id="identity"><span>Hi, I’m </span><em>Farshadnick.<svg viewBox="0 0 450 25" aria-hidden="true" fill="none" stroke="var(--orange)" strokeWidth="5" strokeLinecap="round"><path pathLength="1" d="M5 19 Q178 -4 444 9 Q272 6 136 20"/></svg></em></h1>
        <p><strong className="marker">CTO at DevOps Iran</strong> and <strong className="marker">PackOps founder</strong>.<br/>I lead teams and mentor engineers.</p>
        <a className="button" href="#business">Evaluate your business <FiArrowUpRight aria-hidden/></a>
      </div>
      <svg className="doodle" viewBox="0 0 188 122" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" aria-hidden>
        <path pathLength="1" d="M8 91Q78 111 92 69C120 2 44 26 74 64Q100 96 162 25M134 27L167 20L161 54"/>
      </svg>
      <div className="poster">
        <div className="sun" style={{clipPath:burst}}/>
        <Image priority className="portrait" src={sitePath+'/images/farshad.png'} width={1254} height={1254} alt="Farshadnick in a light suit and glasses"/>
        <a href="#events" className="sticker">See me on stage</a>
      </div>
    </div>
  </section>
}

const career = [
  ['Jul 2026 · Announced', 'Chief Technology Officer', 'DevOps Iran', 'I work with team leads to keep projects moving and customers informed. I look for places where AI can help someone make a better decision, then test the idea with the team.', announcement],
  ['Ongoing', 'Founder & Mentor', 'PackOps', 'I teach engineers, host PackOps Talk and run mentoring sessions with fellow instructors. Our starting point is a question someone has faced at work.', founder],
  ['Sep 2024 · Joined', 'DevOps Team Lead', 'ADLAS Digital Solution GmbH', 'I led the team responsible for production operations. We planned releases with product and engineering leads and made it easier to trace changes.'],
  ['Jul 2022 – Dec 2024', 'Senior DevOps Engineer', 'Alibaba Travels', 'I worked with over 200 engineers across 10 teams on 7 major projects, including a migration to more than 500 services.', farewell],
  ['Nov 2020 – Oct 2021', 'DevOps Engineer', 'ZarinPal', 'I worked on releases and recovery, testing how much demand our systems could handle before we needed to scale.'],
  ['Apr 2018 – Dec 2020', 'IT Consultant', 'PROSHAT International', 'I designed voice and network systems around the way people worked across offices.'],
  ['Feb 2015 – Jan 2016', 'IT / Network Engineer', 'Padisar Informatics', 'I helped clients deploy, maintain and troubleshoot the systems they relied on every day.'],
]
function Leadership(){
  return <section id="experience" className="leadership">
    <div className="wrap section journey">
      <div className="bio" data-reveal="">
        <div className="label">Experience</div>
        <h2>My <em>journey.</em></h2>
        <p>From my first job in IT to leading teams, I’ve learned the most from the people beside me. I founded <a href={founder} className="marker" {...outside}>PackOps</a> to bring those lessons into the classroom.</p>
        <figure>
          <Image src={sitePath+'/images/alibaba-team.jpg'} width={800} height={375} alt="The Alibaba Travels team gathered on the steps"/>
          <figcaption>With the team at Alibaba Travels</figcaption>
        </figure>
      </div>
      <ol className="timeline">
        {career.map(([date,title,org,body,url],i)=><li data-reveal="" key={org}>
          <div className="eyebrow">{date}</div>
          <h3>{title}</h3>
          {url?<a className="org" href={url} {...outside}>{org} <FiArrowUpRight aria-hidden/></a>:<strong className="org">{org}</strong>}
          {i<4 && <p>{body}</p>}
          {i>=4 && <details><summary>My work</summary><p>{body}</p></details>}
        </li>)}
      </ol>
    </div>
  </section>
}

type AlbumData = typeof events[number]
function Album({item}:{item:AlbumData}){
  const [index,setIndex] = useState(0)
  const [playing,setPlaying] = useState(false)
  const [color,setColor] = useState(false)
  const viewer = useRef<HTMLDialogElement>(null)
  const touch = useRef<number|null>(null)
  const frame = useRef<HTMLDivElement>(null)
  const count = item.photos.length
  const photo = item.photos[index]
  const move = (offset:number)=>{setPlaying(false);setIndex(i=>(i+offset+count)%count)}
  useEffect(()=>{
    if(!playing)return
    const timer=setInterval(()=>{if(!document.hidden)setIndex(i=>(i+1)%count)},4300)
    return ()=>clearInterval(timer)
  },[playing,count])
  useEffect(()=>{
    if(!frame.current || !('IntersectionObserver' in window))return
    const observer=new IntersectionObserver(([entry])=>{if(!entry.isIntersecting && !viewer.current?.open)setPlaying(false)})
    observer.observe(frame.current)
    return ()=>observer.disconnect()
  },[])
  const gestures={
    onTouchStart:(e:React.TouchEvent)=>{touch.current=e.touches[0].clientX},
    onTouchEnd:(e:React.TouchEvent)=>{
      if(touch.current===null)return
      const delta=e.changedTouches[0].clientX-touch.current
      if(Math.abs(delta)>50)move(delta>0?-1:1)
      touch.current=null
    },
    onKeyDown:(e:React.KeyboardEvent)=>{
      if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();move(e.key==='ArrowRight'?1:-1)}
    }
  }
  const image=<Image className="still" key={photo.file} src={sitePath+'/images/events/'+photo.file} alt={photo.alt} width={1100} height={730} loading="eager"/>
  const controls=<div className="film-controls">
    {count>1 && <>
      <button onClick={()=>move(-1)} aria-label="Previous photo"><FiArrowLeft/></button>
      <span aria-live={playing?'off':'polite'}>{index+1} / {count}</span>
      <button onClick={()=>move(1)} aria-label="Next photo"><FiArrowRight/></button>
      <button className="play" aria-label={playing?'Pause slideshow':'Play slideshow'} onClick={()=>setPlaying(v=>!v)}>{playing?<FiPause/>:<FiPlay/>}</button>
    </>}
    {count===1 && <span>{item.key==='webinar'?'Official poster':'Group photo'}</span>}
    <button className="colour" aria-pressed={color} onClick={()=>setColor(c=>!c)}>{color?'Black & white':'View in color'}</button>
  </div>
  return <div ref={frame} className={'album'+(color?' colored':'')} aria-label={item.title+' gallery'} role="group">
    <div {...gestures}>
      <button className="view" aria-label={'Enlarge image · '+photo.alt} onClick={()=>{setPlaying(false);viewer.current?.showModal()}}>
        {image}<span><FiMaximize2/></span>
      </button>
      {controls}
      {count>1 && <div className="strip">
        {item.photos.map((f,i)=><button key={f.file} aria-label={'Photo '+(i+1)+', '+f.alt} aria-pressed={index===i} onClick={()=>{setPlaying(false);setIndex(i)}}>
          <Image src={sitePath+'/images/events/'+f.file} width={130} height={90} alt=""/>
        </button>)}
      </div>}
    </div>
    <dialog ref={viewer} aria-label={item.title} onClose={()=>setPlaying(false)} {...gestures}>
      <div className="light-head"><strong>{item.title}</strong><button aria-label="Close gallery" onClick={()=>viewer.current?.close()}><FiX/></button></div>
      <div className="enlarged">{image}</div>
      {controls}
    </dialog>
  </div>
}
function Events(){
  const [active,setActive]=useState(0)
  const [filter,setFilter]=useState('All')
  const item=events[active]
  const subset=events.filter(e=>filter==='All'||e.kind===filter)
  const select=(next:AlbumData)=>setActive(events.indexOf(next))
  const position=subset.indexOf(item)
  return <section id="events" aria-labelledby="events-title">
    <div className="wrap section">
      <div className="archive-title" data-reveal="">
        <div><div className="label">Events &amp; photo archive</div><h2 id="events-title">On <em>stage.</em></h2></div>
        <a className="underline" href="https://packops.ir/events/" {...outside}>PackOps events <FiArrowUpRight aria-hidden/></a>
      </div>
      <div className="tabs" role="group" aria-label="Filter events">
        {['All','Talk','Community','Mentoring'].map(f=><button key={f} aria-pressed={filter===f} onClick={()=>{setFilter(f);select(events.find(e=>f==='All'||e.kind===f)!)}}>{f==='All'?'All events':f==='Talk'?'Talks':f}</button>)}
      </div>
      <div className="collection">
        <div className="event-info">
          <div className="jump">
            <button aria-label="Previous event" onClick={()=>select(subset[(position+subset.length-1)%subset.length])}><FiArrowLeft/></button>
            <select aria-label="Select event" value={active} onChange={e=>setActive(Number(e.target.value))}>
              {subset.map(ev=><option key={ev.key} value={events.indexOf(ev)}>{ev.title}</option>)}
            </select>
            <button aria-label="Next event" onClick={()=>select(subset[(position+1)%subset.length])}><FiArrowRight/></button>
          </div>
          <div key={active} className="swap event-text" aria-live="polite">
            <div className="eyebrow">{item.date} &nbsp; / &nbsp; {item.kind}</div>
            <h3>{item.title}</h3><div className="venue"><FiMapPin aria-hidden/>{item.venue}</div>
            <p>{item.text}</p>
            <div className="event-links">
              <a className="underline" href={item.source} {...outside}>{item.source.includes('linkedin')?'LinkedIn post':'Event page'} <FiArrowUpRight aria-hidden/></a>
              {item.external && <a className="underline" href={item.external[1]} {...outside}>{item.external[0]} <FiArrowUpRight aria-hidden/></a>}
            </div>
          </div>
        </div>
        <Album key={item.key} item={item}/>
      </div>
      <div className="reel" role="group" aria-label="Choose an album">
        {subset.map(ev=><button key={ev.key} aria-pressed={ev===item} onClick={()=>{
          select(ev)
          const gallery=document.querySelector('.collection')
          if(gallery && gallery.getBoundingClientRect().top<0)gallery.scrollIntoView({block:'start'})
        }}>
          <Image src={sitePath+'/images/events/'+ev.photos[0].file} width={270} height={170} alt=""/>
          <span>{ev.title}</span>
        </button>)}
      </div>
    </div>
  </section>
}
const processes = [
  ['Weekly reporting','Prepare a draft from team updates. Ask a manager to check the sources and flag decisions before the meeting.','minutes spent preparing each report and how many corrections it needs'],
  ['Customer requests','Group requests by topic and draft replies. Let a team member review each reply before it goes out.','time to first response and the share of requests reopened'],
  ['Internal approvals','Check incoming requests for missing details. Keep approval authority with the current decision maker.','time to a decision and how often requests come back incomplete'],
]
function Mentoring(){
  return <section className="wrap section mentor" id="mentoring" data-reveal="">
    <div><div className="label">Mentoring</div><h2>One question <br/><em>at a time.</em></h2>
      <p>Bring a decision you’re facing at work or a step you’re considering in your career. We’ll look at your options and pick <span className="marker">one thing to try</span> before we meet again.</p>
      <a href="https://packops.ir/services/mentoring/" className="button" {...outside}>Explore mentoring <FiArrowUpRight aria-hidden/></a>
    </div>
    <figure>
      <Image src={sitePath+'/images/events/k8s-2.jpg'} width={800} height={500} alt="Farshad and a fellow mentor speaking to a group"/>
      <figcaption>Mentoring at PackOps</figcaption>
    </figure>
  </section>
}
function Business(){
  return <section id="business"><div className="wrap section assessment">
    <div><div className="label">AI transformation</div><h2>Evaluate your <em>business.</em></h2>
    <p>Make better decisions, automate repetitive processes and give your people more room to grow.</p>
    <a className="button" href="#contact">Let’s explore the possibilities <FiArrowRight aria-hidden/></a></div>
    <div className="evaluation business-cards">{[
      ['01','Business intelligence','Connect information to the decisions that move your business forward.'],
      ['02','Process automation','Reduce repetitive work while keeping your team in control.'],
      ['03','Human capacity','Develop people, strengthen ownership and make space for meaningful work.']
    ].map(([n,title,text])=><article key={n}><small>{n}</small><h3>{title}</h3><p>{text}</p></article>)}</div>
  </div></section>
}
function ContactForm(){
 const [status,setStatus]=useState('')
 const [busy,setBusy]=useState(false)
 const enabled=process.env.NEXT_PUBLIC_CONTACT_ENABLED==='1'
 return <form className="evaluation contact-form" onSubmit={async e=>{
   e.preventDefault()
   const form=e.currentTarget
   const data=Object.fromEntries(new FormData(form))
   if(!enabled){window.location.href='mailto:'+email+'?subject='+encodeURIComponent('Website enquiry')+'&body='+encodeURIComponent(data.name+'\n'+data.email+'\n'+data.topic+'\n'+data.message);return}
   setBusy(true);setStatus('')
   try{
    const response=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)})
    const result=await response.json()
    if(!response.ok)throw Error()
    setStatus(result.notified?'Thank you. Your message has been emailed to Farshad.':'Your request has been saved. Email notification is delayed. You can also reach me on WhatsApp.')
    form.reset()
   }catch{setStatus('Your message could not be submitted. Please try again or contact me on WhatsApp.')}
   finally{setBusy(false)}
 }}>
 <label>Your name<input name="name" required maxLength={64} autoComplete="name"/></label>
 <label>Your email<input name="email" type="email" required maxLength={254} autoComplete="email"/></label>
 <label>What would you like to discuss?<select name="topic">{[['intelligence','Business intelligence'],['automation','Process automation'],['capacity','Team development'],['mentoring','Mentoring'],['speaking','Speaking invitation'],['other','Something else']].map(([value,label])=><option key={value} value={value}>{label}</option>)}</select></label>
 <label>Your message<textarea name="message" maxLength={750} rows={4}/></label>
 <div hidden><label>Website<input name="website" tabIndex={-1} autoComplete="off"/></label></div>
 <small>Your details are used to respond to your enquiry. Requests are retained for up to 90 days.</small>
 <button className="button" disabled={busy}>{busy?'Sending…':enabled?'Send message':'Open email draft'} <FiArrowUpRight aria-hidden/></button>
 <p role="status">{status}</p>
 </form>
}
function Recommendations(){
  const [persian,setPersian] = useState(false)
  const source = linkedin+'details/recommendations/'
  return <section className="gridpaper story" id="feedback" aria-labelledby="feedback-title">
    <div className="wrap section">
      <div className="feedback-title" data-reveal="">
        <div>
          <div className="label">9 LinkedIn recommendations</div>
          <h2 id="feedback-title">In their <em>words.</em></h2>
        </div>
        <div className="language" role="group" aria-label="Recommendation language">
          <button aria-pressed={!persian} onClick={()=>setPersian(false)}>English</button>
          <button lang="fa" dir="rtl" aria-pressed={persian} onClick={()=>setPersian(true)}>فارسی</button>
        </div>
      </div>
      <div className="quotes" data-reveal="" aria-live="polite">
        {recommendations.map(person=><article className="paper" key={person.name}>
          <a className="person" href={person.profile} {...outside} aria-label={person.name+' on LinkedIn'}>
            <div className="headshot">
              <Image src={sitePath+'/images/recommendations/'+person.photo} width={400} height={400} alt={person.name}/>
              <span><FaLinkedin aria-hidden/></span>
            </div>
            <div>
              <h3>{person.name}</h3>
              <p>{person.role}</p>
            </div>
          </a>
          <div key={String(persian)} className="swap" lang={persian?'fa':'en'} dir={persian?'rtl':'ltr'}>

            {persian?person.fa:person.en}
          </div>
        </article>)}
      </div>
      <div className="recommendation-source">
        <small lang={persian?'fa':'en'} dir={persian?'rtl':'ltr'}>{persian?'خلاصهٔ ۹ توصیه‌نامهٔ دریافتی لینکدین':'Summaries of all 9 received LinkedIn recommendations'}</small>
        <a className="underline" href={source} {...outside}>Read on LinkedIn <FiArrowUpRight aria-hidden/></a>
      </div>
    </div>
  </section>
}

function Contact(){
  const [message,setMessage] = useState('')
  const timer = useRef<ReturnType<typeof setTimeout>>()
  useEffect(()=>()=>clearTimeout(timer.current),[])
  async function copy(){
    clearTimeout(timer.current)
    try { await navigator.clipboard.writeText(email); setMessage('Email copied') }
    catch { setMessage('Select the email address to copy it manually.') }
    timer.current=setTimeout(()=>setMessage(''),4000)
  }
  return <footer id="contact"><div className="wrap section">
    <div data-reveal="">
      <h2>Let’s <em>connect.</em></h2>
      <p>Have a question about my work, or an invitation to speak?</p>
      <a className="button" href={whatsapp+'?text='+encodeURIComponent('Hi Farshad!')} {...outside}><FaWhatsapp aria-hidden/> Message on WhatsApp <FiArrowUpRight aria-hidden/></a>
      <div className="email"><a href={'mailto:'+email}>{email}</a>
        <button onClick={copy} aria-label="Copy email address">{message==='Email copied'?<FiCheck/>:<FiCopy/>}</button>
        <small role="status">{message}</small>
      </div>
    </div>
    <ContactForm/>
    <div className="bottom"><Brand/><div className="social">
      {[['LinkedIn',linkedin],['YouTube',youtube],['PackOps',packops]].map(([label,url])=><a key={url} href={url} {...outside}>{label} <FiArrowUpRight aria-hidden/></a>)}
    </div><a className="round" href="#home" aria-label="Back to top"><FiArrowUp aria-hidden/></a></div>
  </div></footer>
}

export default function Portfolio(){
  useEffect(()=>{
    if(!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches)return
    const observer = new IntersectionObserver(entries=>entries.forEach(entry=>{
      if(!entry.isIntersecting)return
      entry.target.classList.add('arrive')
      observer.unobserve(entry.target)
    }),{rootMargin:'0px 0px 30px 0px'})
    document.querySelectorAll('[data-reveal]').forEach(node=>observer.observe(node))
    return ()=>observer.disconnect()
  },[])
  return <div id="home">
    <a className="skip" href="#experience">Skip to experience</a>
    <main><Hero/><Leadership/><Events/><Mentoring/><Recommendations/><Business/></main>
    <Contact/>
  </div>
}
