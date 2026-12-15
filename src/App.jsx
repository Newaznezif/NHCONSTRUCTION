import { useState } from 'react'
import { ArrowUpRight, ArrowRight, Menu, X, HardHat, Building2, Ruler, ShieldCheck, CheckCircle2, MapPin, Phone, Mail, Clock3, Instagram, Facebook, Linkedin, ChevronDown } from 'lucide-react'

const services = [
  { n: '01', icon: Building2, title: 'General Construction', desc: 'A coordinated approach to building delivery, from early planning through execution and handover.' },
  { n: '02', icon: Ruler, title: 'Design & Build', desc: 'Integrated design and construction coordination shaped around your brief, site and project goals.' },
  { n: '03', icon: HardHat, title: 'Renovation & Fit-out', desc: 'Thoughtful upgrades and interior works that make existing spaces work harder and last longer.' },
  { n: '04', icon: ShieldCheck, title: 'Project Management', desc: 'Clear communication, careful coordination and disciplined oversight at every project stage.' },
]

const projects = [
  { category: 'COMMERCIAL', title: 'Commercial Development', location: 'Project location to be confirmed', image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=85' },
  { category: 'RESIDENTIAL', title: 'Contemporary Residence', location: 'Project location to be confirmed', image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85' },
  { category: 'INTERIOR', title: 'Interior Transformation', location: 'Project location to be confirmed', image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85' },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', phone: '', service: 'General construction', message: '' })

  const closeMenu = () => setMenuOpen(false)
  const submit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent('Website enquiry — ' + form.service)
    const body = encodeURIComponent('Name: ' + form.name + '\nEmail: ' + form.email + '\nPhone: ' + form.phone + '\nService: ' + form.service + '\n\n' + form.message)
    window.location.href = 'mailto:CONTACT_EMAIL?subject=' + subject + '&body=' + body
    setSent(true)
  }

  return (
    <>
      <div className="announcement"><span>CONSTRUCTION • DESIGN • PROJECT DELIVERY</span><span className="announcement-right">Built on trust. Made to last.</span></div>
      <header className="header">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="NH Construction home">
          <span className="brand-mark"><span>NH</span><i /></span>
          <span className="brand-copy"><b>NH<span>.</span></b><small>CONSTRUCTION</small></span>
        </a>
        <button className="mobile-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
          <a href="#home" onClick={closeMenu}>Home</a><a href="#about" onClick={closeMenu}>About</a><a href="#services" onClick={closeMenu}>Services</a><a href="#projects" onClick={closeMenu}>Projects</a><a href="#contact" onClick={closeMenu}>Contact</a>
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Discuss a project <ArrowUpRight size={16} /></a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-image" />
          <div className="hero-shade" />
          <div className="hero-content wrap">
            <div className="eyebrow light"><span /> CONSTRUCTION WITH CONVICTION</div>
            <h1>Building with<br /><em>purpose.</em> Built to last.</h1>
            <p>We bring ideas to life through considered planning, skilled execution and a commitment to quality at every stage.</p>
            <div className="hero-actions"><a className="button button-lime" href="#projects">Explore our work <ArrowUpRight size={17} /></a><a className="text-link light-link" href="#about">Discover NH <ArrowRight size={17} /></a></div>
          </div>
          <div className="hero-bottom wrap"><span>01 — BUILT AROUND YOUR VISION</span><span>SCROLL TO EXPLORE ↓</span></div>
          <div className="hero-stamp"><span>NH</span><small>BUILDING<br />FORWARD</small></div>
        </section>

        <section className="intro section-pad" id="about">
          <div className="wrap intro-grid">
            <div><div className="eyebrow"><span /> WHO WE ARE</div><h2>Good buildings<br />start with <em>good thinking.</em></h2></div>
            <div className="intro-copy"><p className="lead">At NH Construction, we believe every successful project begins with listening — understanding the people, the place and the purpose behind the build.</p><p>Our approach brings planning, craftsmanship and project coordination together to create spaces that serve people and stand the test of time. We value clear communication, responsible delivery and the details that make a difference.</p><a className="text-link" href="#contact">Let's build something meaningful <ArrowUpRight size={17} /></a></div>
          </div>
        </section>

        <section className="values-band"><div className="wrap values-grid"><div><span className="value-number">01</span><b>Quality in every detail</b><small>Thoughtful work, carefully delivered.</small></div><div><span className="value-number">02</span><b>People-first approach</b><small>Built on communication and trust.</small></div><div><span className="value-number">03</span><b>Purposeful progress</b><small>Focused on lasting value.</small></div></div></section>

        <section className="services section-pad" id="services"><div className="wrap"><div className="section-heading"><div><div className="eyebrow"><span /> WHAT WE DO</div><h2>From first sketch<br />to <em>final handover.</em></h2></div><p>Practical expertise and coordinated delivery for projects at every stage. Tell us what you're planning — we'll help define the next step.</p></div><div className="service-grid">{services.map((s) => <article className="service-card" key={s.n}><div className="service-top"><span>{s.n}</span><s.icon size={25} strokeWidth={1.5} /></div><h3>{s.title}</h3><p>{s.desc}</p><a href="#contact" aria-label={'Enquire about ' + s.title}><ArrowUpRight size={20} /></a></article>)}</div></div></section>

        <section className="project-section section-pad" id="projects"><div className="wrap"><div className="section-heading project-heading"><div><div className="eyebrow light"><span /> SELECTED WORK</div><h2>Spaces that<br /><em>move us forward.</em></h2></div><p>Every project tells a story. This portfolio area is ready for NH Construction's verified project photography and details.</p></div><div className="project-grid">{projects.map((p, i) => <article className={'project-card project-' + i} key={p.title}><div className="project-photo" style={{ backgroundImage: 'url(' + p.image + ')' }} /><div className="project-info"><div><span>{p.category}</span><h3>{p.title}</h3><small><MapPin size={13} /> {p.location}</small></div><a href="#contact" aria-label={'Ask about ' + p.title}><ArrowUpRight /></a></div></article>)}</div><p className="portfolio-note">Portfolio imagery shown for visual direction. Replace with the company's actual completed and ongoing projects before publication.</p></div></section>

        <section className="approach section-pad"><div className="wrap approach-grid"><div className="approach-visual"><img src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=85" alt="Construction professionals reviewing a building site" /><div className="image-caption"><span>THE NH APPROACH</span><b>Plan carefully.<br />Build confidently.</b></div></div><div className="approach-copy"><div className="eyebrow"><span /> HOW WE WORK</div><h2>Clarity at every<br /><em>stage of the build.</em></h2><div className="steps"><div><span>01</span><section><b>Understand</b><p>We start with your brief, priorities, site context and desired outcome.</p></section></div><div><span>02</span><section><b>Plan</b><p>We align scope, resources, timelines and the right delivery approach.</p></section></div><div><span>03</span><section><b>Deliver</b><p>We coordinate the work, communicate progress and focus on quality.</p></section></div></div></div></div></section>

        <section className="contact section-pad" id="contact"><div className="wrap contact-grid"><div className="contact-copy"><div className="eyebrow light"><span /> START A CONVERSATION</div><h2>Have a project<br />in <em>mind?</em></h2><p>Tell us a little about what you want to build. Our team will be ready to discuss the next steps.</p><div className="contact-details"><div><Mail /><span><small>EMAIL</small><b>CONTACT_EMAIL</b></span></div><div><Phone /><span><small>PHONE</small><b>CONTACT_PHONE</b></span></div><div><MapPin /><span><small>LOCATION</small><b>COMPANY_LOCATION</b></span></div></div></div><form className="contact-form" onSubmit={submit}><div className="form-heading"><span>PROJECT ENQUIRY</span><small>Fields marked * are required</small></div><div className="form-row"><label>Your name *<input required value={form.name} onChange={e => setForm({...form, name:e.target.value})} placeholder="Full name" /></label><label>Email address *<input required type="email" value={form.email} onChange={e => setForm({...form, email:e.target.value})} placeholder="you@example.com" /></label></div><div className="form-row"><label>Phone number<input value={form.phone} onChange={e => setForm({...form, phone:e.target.value})} placeholder="+251 ..." /></label><label>I'm interested in<select value={form.service} onChange={e => setForm({...form, service:e.target.value})}><option>General construction</option><option>Design & build</option><option>Renovation & fit-out</option><option>Project management</option><option>Other</option></select></label></div><label>Tell us about your project *<textarea required rows="4" value={form.message} onChange={e => setForm({...form, message:e.target.value})} placeholder="A few details about your project..." /></label><button className="button button-lime form-submit" type="submit">Send enquiry <ArrowUpRight size={17} /></button>{sent && <p className="form-feedback">Your email application should open with your enquiry. Update the contact email before launch.</p>}<small className="form-privacy">Your information is used only to respond to this enquiry.</small></form></div></section>
      </main>

      <footer className="footer"><div className="wrap footer-main"><a className="brand footer-brand" href="#home"><span className="brand-mark"><span>NH</span><i /></span><span className="brand-copy"><b>NH<span>.</span></b><small>CONSTRUCTION</small></span></a><p>Building with purpose.<br />Built to last.</p><div className="footer-links"><a href="#about">About</a><a href="#services">Services</a><a href="#projects">Projects</a><a href="#contact">Contact</a></div><div className="socials"><a href="#contact" aria-label="Facebook"><Facebook /></a><a href="#contact" aria-label="Instagram"><Instagram /></a><a href="#contact" aria-label="LinkedIn"><Linkedin /></a></div></div><div className="wrap footer-bottom"><span>© {new Date().getFullYear()} NH Construction. All rights reserved.</span><span>Designed for purposeful progress.</span></div></footer>
    </>
  )
}

export default App