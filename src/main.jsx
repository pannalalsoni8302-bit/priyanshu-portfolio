import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowDownRight, ArrowUpRight, Menu, X, Target, Search, Globe2,
  Clapperboard, Camera, Palette, ShoppingBag, MonitorSmartphone,
  Play, Mail, Phone, MapPin, Instagram, MessageCircle, Sparkles,
  Code2, BarChart3, Layers3
} from 'lucide-react';
import './styles.css';

const phone1 = '7014684235';
const phone2 = '9256527410';
const email = 'pannalalsoni8302@gmail.com';
const wa1 = `https://wa.me/91${phone1}`;
const wa2 = `https://wa.me/91${phone2}`;

const projects = [
  { n: '01', name: 'Sahara Tours & Travels', type: 'Travel & Tourism', work: ['Website work', 'Website SEO', 'Google Business Profile SEO'], tag: 'SEO + WEB' },
  { n: '02', name: 'Soni Bangles', type: 'Jewellery & Accessories', work: ['Meta Ads campaigns', 'Website work'], tag: 'ADS + WEB' },
  { n: '03', name: 'Roopshree Vidhya Sarees', type: 'Fashion & Retail', work: ['Meta Ads campaigns', 'E-commerce website development', 'Video creation'], tag: 'E-COMMERCE' },
  { n: '04', name: 'Jagdamba Jewellers', type: 'Jewellery', work: ['Meta Ads campaigns'], tag: 'META ADS' },
  { n: '05', name: 'Shree Ambe Jewellers', type: 'Jewellery', work: ['Meta Ads campaigns', 'Video creation'], tag: 'ADS + VIDEO' },
  { n: '06', name: 'Health Line Care Clinic', type: 'Healthcare', work: ['Meta Ads campaigns'], tag: 'META ADS' },
  { n: '07', name: 'Cash Center Freshtees', type: 'Clothing & E-commerce', work: ['Amazon marketplace work', 'Flipkart marketplace work', 'Meesho marketplace work'], tag: 'MARKETPLACES' },
];

const services = [
  { icon: Target, title: 'Meta Ads', desc: 'Facebook and Instagram campaign planning, setup and optimisation.' },
  { icon: BarChart3, title: 'Google Ads', desc: 'Paid search and campaign support focused on business goals.' },
  { icon: Search, title: 'SEO & GMB', desc: 'Website SEO and Google Business Profile optimisation.' },
  { icon: Globe2, title: 'Website Design', desc: 'Responsive, modern websites designed around your business.' },
  { icon: ShoppingBag, title: 'E-commerce', desc: 'Seller account, product listing and catalogue support.' },
  { icon: Clapperboard, title: 'Video Editing', desc: 'Short-form and promotional video editing for brands.' },
  { icon: Camera, title: 'Video Shooting', desc: 'Product, business and promotional video creation.' },
  { icon: Palette, title: 'Graphic Design', desc: 'Creative assets for digital campaigns and social media.' },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className={`nav ${scrolled ? 'nav-scrolled' : ''}`}>
        <a className="brand" href="#home" onClick={closeMenu}><span>PS</span><i>.</i></a>
        <button className="menu-toggle" aria-label="Toggle menu" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          {['About', 'Services', 'Work', 'Contact'].map(x => <a key={x} href={`#${x.toLowerCase()}`} onClick={closeMenu}>{x}</a>)}
          <a className="nav-cta" href={wa1} target="_blank" rel="noreferrer" onClick={closeMenu}>Let’s Talk <ArrowUpRight size={15}/></a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-video-wrap">
            <video className="hero-video" autoPlay muted loop playsInline poster="/hero-poster.svg">
              <source src="/hero.mp4" type="video/mp4" />
            </video>
            <div className="video-shade"/>
          </div>
          <div className="hero-grid"/>
          <div className="hero-content">
            <div className="eyebrow"><span className="pulse"/> DIGITAL MARKETING · CREATIVE · WEB</div>
            <h1>Ideas into<br/><em>digital impact.</em></h1>
            <p className="hero-copy">I’m Priyanshu Soni. I help businesses build a stronger digital presence through marketing, creativity and technology.</p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#work">Explore my work <ArrowUpRight size={17}/></a>
              <a className="btn btn-ghost" href="#contact">Let’s connect <ArrowDownRight size={17}/></a>
            </div>
            <div className="hero-foot"><span>JAIPUR, INDIA</span><span className="scroll-cue"><span/> SCROLL TO EXPLORE</span></div>
          </div>
          <div className="hero-index">PORTFOLIO / 2026</div>
        </section>

        <section className="intro section" id="about">
          <div className="section-kicker">01 / ABOUT</div>
          <div className="intro-layout">
            <h2>Marketing meets<br/><span>meaningful growth.</span></h2>
            <div className="intro-text">
              <p className="lead">I’m a digital marketing professional with <strong>4 years of experience</strong> across advertising, SEO, website work, creative production and e-commerce marketplaces.</p>
              <p>I work across the details that help a brand show up online — from campaign creatives and audience reach to search visibility and website experiences. My approach is practical, creative and focused on the needs of each business.</p>
              <a className="text-link" href="#contact">Have a project in mind? <ArrowUpRight size={16}/></a>
            </div>
          </div>
          <div className="stat-row">
            <div><strong>04<span>+</span></strong><small>YEARS EXPERIENCE</small></div>
            <div><strong>07</strong><small>PROJECTS FEATURED</small></div>
            <div><strong>08</strong><small>SERVICE AREAS</small></div>
          </div>
          <p className="micro-note">Project count refers to the client projects featured in this portfolio, not campaign results.</p>
        </section>

        <section className="services section" id="services">
          <div className="section-top"><div className="section-kicker">02 / WHAT I DO</div><p>Creative thinking. Practical execution.<br/>One connected digital presence.</p></div>
          <h2 className="section-heading">Services built around<br/><span>your next move.</span></h2>
          <div className="service-grid">
            {services.map((s, i) => { const Icon = s.icon; return <article className="service-card" key={s.title}><div className="service-card-top"><span>0{i+1}</span><Icon size={23}/></div><h3>{s.title}</h3><p>{s.desc}</p><div className="card-arrow"><ArrowUpRight size={18}/></div></article>; })}
          </div>
          <div className="marketplaces"><div><span className="mini-label">E-COMMERCE MARKETPLACES</span><h3>Marketplace support for<br/>brands selling online.</h3></div><div className="market-tags"><span>Amazon</span><span>Flipkart</span><span>Meesho</span></div></div>
        </section>

        <section className="work section" id="work">
          <div className="section-top"><div className="section-kicker">03 / SELECTED WORK</div><p>A selection of businesses and projects<br/>I’ve had the opportunity to work on.</p></div>
          <div className="work-heading"><h2 className="section-heading">Different brands.<br/><span>Different challenges.</span></h2><span className="work-count">07 / PROJECTS</span></div>
          <div className="project-list">
            {projects.map(p => <article className="project" key={p.n}>
              <span className="project-number">{p.n}</span>
              <div className="project-main"><div className="project-type">{p.type}</div><h3>{p.name}</h3><div className="project-work">{p.work.map(w => <span key={w}>{w}</span>)}</div></div>
              <span className="project-tag">{p.tag}</span><ArrowUpRight className="project-arrow" size={22}/>
            </article>)}
          </div>
          <p className="micro-note">Work descriptions are based on the services provided. No unverified performance figures or client testimonials are displayed.</p>
        </section>

        <section className="process section">
          <div className="section-kicker">04 / HOW I WORK</div>
          <h2 className="section-heading">Clear thinking.<br/><span>Thoughtful execution.</span></h2>
          <div className="process-grid">
            <div><span>01</span><h3>Understand</h3><p>Start with the business, audience and objective.</p></div>
            <div><span>02</span><h3>Plan</h3><p>Choose the right channel, message and creative direction.</p></div>
            <div><span>03</span><h3>Execute</h3><p>Build, launch and manage the agreed digital work.</p></div>
            <div><span>04</span><h3>Improve</h3><p>Review available data and refine what can be improved.</p></div>
          </div>
        </section>

        <section className="contact section" id="contact">
          <div className="section-kicker">05 / CONTACT</div>
          <div className="contact-layout">
            <div><h2>Have a good<br/><span>project in mind?</span></h2><p className="contact-copy">Let’s talk about what you’re building and how digital marketing, creative work or web development can support it.</p><a className="btn btn-primary" href={`mailto:${email}`}>Start a conversation <ArrowUpRight size={17}/></a></div>
            <div className="contact-card">
              <span className="mini-label">GET IN TOUCH</span>
              <a href={wa1} target="_blank" rel="noreferrer"><MessageCircle size={19}/><span><small>WHATSAPP / PHONE 01</small>{phone1}</span><ArrowUpRight size={17}/></a>
              <a href={wa2} target="_blank" rel="noreferrer"><MessageCircle size={19}/><span><small>WHATSAPP / PHONE 02</small>{phone2}</span><ArrowUpRight size={17}/></a>
              <a href={`mailto:${email}`}><Mail size={19}/><span><small>EMAIL</small>{email}</span><ArrowUpRight size={17}/></a>
              <div className="location"><MapPin size={18}/> Jaipur, Rajasthan, India</div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer"><a className="brand" href="#home"><span>PS</span><i>.</i></a><p>© {new Date().getFullYear()} Priyanshu Soni. Crafted with purpose.</p><a href="#home">BACK TO TOP ↑</a></footer>
      <a className="floating-wa" href={wa1} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><MessageCircle size={22}/></a>
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
