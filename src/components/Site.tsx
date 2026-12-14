'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Instagram, Menu, Play, X, Youtube } from 'lucide-react';
import { defaultMessage, phone, prettyPhone, socials, whatsappBase, whatsappLink } from '@/data/site';
import { photo } from '@/data/media';
import { portfolio, type PortfolioItem } from '@/data/portfolio';

const nav = [['Home','/'],['About','/about'],['Services','/services'],['Portfolio','/portfolio'],['Films','/films'],['Contact','/contact']];

export function Brand({ light = false }: { light?: boolean }) {
  return <Link className={`brand ${light ? 'brand-light' : ''}`} href="/" aria-label="Mukesh Production home"><span className="brand-mark"><img src="/mukesh-production-mark.svg" alt=""/></span><span className="brand-name">MUKESH <b>PRODUCTION</b><small>WEDDING FILMS & PHOTOGRAPHY</small></span></Link>;
}

export function Header() {
  const [open, setOpen] = useState(false);
  return <header className="header"><div className="nav-wrap"><Brand/><nav className="desktop-nav">{nav.map(([label, href]) => <Link href={href} key={label}>{label}</Link>)}</nav><a href={whatsappLink} className="nav-book">Book your date <ArrowUpRight size={14}/></a><button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button></div><AnimatePresence>{open && <motion.nav className="mobile-nav" initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}} exit={{height:0,opacity:0}}>{nav.map(([label, href]) => <Link onClick={() => setOpen(false)} href={href} key={label}>{label}<ArrowUpRight size={16}/></Link>)}<a href={whatsappLink}>Book your date <ArrowUpRight size={16}/></a></motion.nav>}</AnimatePresence></header>;
}

export function Footer() {
  return <footer className="footer"><div className="footer-main"><div><Brand/><p className="footer-note">We turn the fleeting into the forever. Thoughtful photography and cinematic films for the days that matter most.</p><div className="socials"><a href={socials.instagram} aria-label="Instagram"><Instagram size={17}/></a><a href={socials.youtube} aria-label="YouTube"><Youtube size={18}/></a></div></div><div><h4>Explore</h4>{nav.slice(0,5).map(([l,h])=><Link href={h} key={l}>{l}</Link>)}</div><div><h4>Get in touch</h4><a href={`tel:${phone}`}>{prettyPhone}</a><a href={whatsappLink}>WhatsApp us</a><Link href="/contact">Enquire about your date <ArrowUpRight size={13}/></Link></div></div><div className="footer-bottom"><span>© 2026 Mukesh Production. All Rights Reserved.</span><span>Made for the moments that matter.</span></div></footer>;
}

export function FloatingWhatsApp() { return <a className="floating-wa" href={whatsappLink} aria-label="Chat with Mukesh Production on WhatsApp"><span>Let’s talk</span><span className="wa-icon">◉</span></a>; }

export function SectionTitle({ eyebrow, title, text, centered = false }: { eyebrow: string; title: string; text?: string; centered?: boolean }) {
 return <div className={`section-title ${centered ? 'centered' : ''}`}><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}</div>;
}

export function ImageCard({ item, onClick, index = 0 }: { item: PortfolioItem; onClick: () => void; index?: number }) {
 return <motion.button className={`image-card ${item.shape ?? ''}`} onClick={onClick} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.1}} transition={{duration:.55,delay:index*.04}}><Image src={photo(item.image)} alt={`${item.title} — Mukesh Production photography`} width={1200} height={900} sizes="(max-width: 700px) 100vw, 50vw"/><span className="card-shade"/><span className="image-meta"><span><small>{item.category}</small><b>{item.title}</b></span><span className="round-arrow">{item.kind === 'video' ? <Play size={16} fill="currentColor"/> : <ArrowUpRight size={18}/>}</span></span></motion.button>;
}

export function FeaturedStories() { return <div className="featured-grid">{portfolio.slice(0,4).map((item,i)=><motion.div key={item.title} className={i===0?'featured-large':''} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.1}}><Link href="/portfolio" className="image-card"><Image src={photo(item.image)} alt={`${item.title} — Mukesh Production photography`} width={1200} height={900} sizes="(max-width: 700px) 100vw, 50vw"/><span className="card-shade"/><span className="image-meta"><span><small>{item.category}</small><b>{item.title}</b></span><span className="round-arrow">{item.kind === 'video' ? <Play size={16} fill="currentColor"/> : <ArrowUpRight size={18}/>}</span></span></Link></motion.div>)}</div>; }

export function Gallery({ items = portfolio }: { items?: PortfolioItem[] }) {
 const cats = ['All','Weddings','Pre-Wedding','Engagement','Cinematic Films','Events','Birthday'];
 const [active, setActive] = useState('All'); const [selected, setSelected] = useState<number | null>(null);
 const filtered = active === 'All' ? items : items.filter(x=>x.category===active);
 function move(dir: number) { if(selected === null) return; setSelected((selected+dir+filtered.length)%filtered.length); }
 return <><div className="filters">{cats.map(c=><button key={c} className={active===c?'active':''} onClick={()=>{setActive(c);setSelected(null)}}>{c}</button>)}</div><div className="gallery-grid">{filtered.map((item,i)=><ImageCard key={`${item.title}-${i}`} item={item} index={i} onClick={()=>setSelected(i)}/>)}</div><AnimatePresence>{selected !== null && filtered[selected] && <motion.div className="lightbox" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>setSelected(null)}><button className="modal-close" aria-label="Close" onClick={()=>setSelected(null)}><X/></button><button className="modal-prev" aria-label="Previous image" onClick={e=>{e.stopPropagation();move(-1)}}><ArrowLeft/></button><div className="lightbox-content" onClick={e=>e.stopPropagation()}><img src={photo(filtered[selected].image,1800)} alt={filtered[selected].title}/><p>{filtered[selected].title} <span>— {filtered[selected].category}</span></p></div><button className="modal-next" aria-label="Next image" onClick={e=>{e.stopPropagation();move(1)}}><ArrowRight/></button></motion.div>}</AnimatePresence></>;
}

export function VideoModal({ onClose, src = '' }: { onClose: () => void; src?: string }) { const embed = src.includes('youtube.com') || src.includes('youtu.be') || src.includes('vimeo.com'); return <motion.div className="lightbox video-lightbox" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={onClose}><button className="modal-close" aria-label="Close video" onClick={onClose}><X/></button><div className="video-frame" onClick={e=>e.stopPropagation()}>{src ? embed ? <iframe src={src} title="Mukesh Production film" allow="autoplay; fullscreen; picture-in-picture" allowFullScreen/> : <video src={src} controls autoPlay playsInline/> : <div className="video-placeholder"><div className="play-button"><Play fill="currentColor"/></div><p>Add your film to the portfolio</p><small>Set a YouTube, Vimeo or MP4 URL in <code>src/data/portfolio.ts</code>.</small></div>}</div></motion.div>; }

export function Showreel({ image = 'photo-1511285560929-80b456fea0bc', src = '' }: { image?: string; src?: string }) { const [playing,setPlaying]=useState(false); return <><button onClick={()=>setPlaying(true)} className="showreel" style={{backgroundImage:`url(${photo(image,1800)})`}}><span className="reel-overlay"/><span className="play-button"><Play fill="currentColor"/></span><span className="reel-label">PLAY OUR SHOWREEL <span>02:18</span></span></button><AnimatePresence>{playing&&<VideoModal src={src} onClose={()=>setPlaying(false)}/>}</AnimatePresence></>; }

export function EnquiryForm() {
 const [error,setError]=useState('');
 function submit(e: React.FormEvent<HTMLFormElement>) { e.preventDefault(); const fd=new FormData(e.currentTarget); const name=String(fd.get('name')||'').trim(), mobile=String(fd.get('phone')||'').trim(), email=String(fd.get('email')||'').trim(), event=String(fd.get('event')||''), date=String(fd.get('date')||''), location=String(fd.get('location')||'').trim(), message=String(fd.get('message')||'').trim(); if(!name||!mobile||!email||!event||!date||!location){setError('Please complete all required fields.');return} if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){setError('Please enter a valid email address.');return} if(!/^[+\d][\d\s()-]{7,}$/.test(mobile)){setError('Please enter a valid phone number.');return} setError(''); const body=`Hello Mukesh Production, I would like to enquire about your services.\n\nName: ${name}\nPhone: ${mobile}\nEmail: ${email}\nEvent: ${event}\nDate: ${date}\nLocation: ${location}\nMessage: ${message||'—'}`; window.open(`${whatsappBase}?text=${encodeURIComponent(body)}`,'_blank','noopener,noreferrer'); }
 return <form className="enquiry-form" onSubmit={submit} noValidate><div className="form-grid"><label>Full name *<input name="name" placeholder="Your name" required/></label><label>Phone number *<input name="phone" placeholder="+91" required/></label><label>Email address *<input name="email" type="email" placeholder="you@example.com" required/></label><label>Event type *<select name="event" defaultValue="" required><option value="" disabled>Select event</option>{['Wedding','Pre-wedding','Engagement','Birthday','Anniversary','Other event'].map(x=><option key={x}>{x}</option>)}</select></label><label>Event date *<input name="date" type="date" required/></label><label>Event location *<input name="location" placeholder="City or venue" required/></label><label className="full">Tell us a little more<textarea name="message" rows={4} placeholder="The details, the feeling, anything you have in mind…"/></label></div>{error&&<p className="form-error" role="alert">{error}</p>}<button type="submit" className="button button-gold">Send enquiry on WhatsApp <ArrowUpRight size={16}/></button><small className="form-note">Your details open in WhatsApp so you can send the enquiry directly.</small></form>;
}

export function StoryPlanner() {
 const moments = ['Getting ready','First look','Wedding ceremony','Family portraits','Couple portraits','The speeches','The first dance','Dance floor'];
 const [selected,setSelected] = useState<string[]>([]);
 function toggle(moment: string) { setSelected(current => current.includes(moment) ? current.filter(x=>x!==moment) : [...current,moment]); }
 const message = selected.length ? `Hello Mukesh Production, I am planning an event and would love to discuss coverage for these moments:\n${selected.map(x=>`• ${x}`).join('\n')}\n\nPlease share more details.` : defaultMessage;
 return <section className="story-planner"><span className="eyebrow">MAKE IT YOURS</span><h3>What moments matter most?</h3><p>Choose the parts of the day you want us to keep close. We’ll add them to your WhatsApp message.</p><div className="moment-options">{moments.map(x=><button type="button" key={x} className={selected.includes(x)?'selected':''} aria-pressed={selected.includes(x)} onClick={()=>toggle(x)}>{x}<span>{selected.includes(x)?'✓':'+'}</span></button>)}</div><a className="text-link" href={`${whatsappBase}?text=${encodeURIComponent(message)}`} target="_blank" rel="noreferrer">{selected.length ? `Discuss ${selected.length} selected ${selected.length===1?'moment':'moments'}` : 'Start a WhatsApp enquiry'} <ArrowUpRight size={15}/></a></section>;
}

export function QuickEnquiry() {
 function submit(e: React.FormEvent<HTMLFormElement>) { e.preventDefault(); const data=new FormData(e.currentTarget); const event=String(data.get('event')), date=String(data.get('date')), place=String(data.get('place')).trim(); const message=`Hello Mukesh Production, I would like to check availability for my ${event.toLowerCase()} on ${date}. The event will be in ${place}. Please share more details.`; window.open(`${whatsappBase}?text=${encodeURIComponent(message)}`,'_blank','noopener,noreferrer'); }
 return <section className="quick-enquiry"><div className="quick-enquiry-title"><span className="eyebrow">SAVE YOUR DATE</span><h2>Have a date in mind?</h2><p>Start with the basics. We’ll take it from there.</p></div><form onSubmit={submit}><label>Celebration<select name="event" defaultValue="Wedding">{['Wedding','Pre-wedding','Engagement','Birthday','Anniversary','Other event'].map(x=><option key={x}>{x}</option>)}</select></label><label>Event date<input type="date" name="date" required/></label><label>Event location<input type="text" name="place" placeholder="City or venue" required/></label><button className="button button-gold" type="submit">Check availability <ArrowUpRight size={15}/></button></form></section>;
}

export { defaultMessage };
