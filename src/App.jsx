import { useState, useRef } from 'react'
import { ArrowUpRight, ArrowRight, Menu, X, Building2, HardHat, Ruler, ShieldCheck, MapPin, Phone, Mail, Clock3, CheckCircle2, Droplets, Truck, GraduationCap, Leaf, FileText, Users, BriefcaseBusiness } from 'lucide-react'

const services = [
  { n: '01', icon: Building2, title: 'Building Construction', desc: 'Commercial complexes, institutional facilities, educational campuses, healthcare centers and residential developments.' },
  { n: '02', icon: Ruler, title: 'Civil & Road Infrastructure', desc: 'Urban road networks, drainage systems, culverts, bridges and site earthworks.' },
  { n: '03', icon: Droplets, title: 'Water & Sanitation Works', desc: 'Community water supply networks, reservoirs and sustainable utility infrastructure.' },
  { n: '04', icon: HardHat, title: 'Renovation & Structural Upgrades', desc: 'Modernization and structural reinforcement of existing public and commercial facilities.' },
]

const projects = [
  { n: '01', category: 'COMMERCIAL & MIXED-USE', title: 'Abba Jifar Commercial & Office Plaza', location: 'Merkato Area, Jimma City, Oromia', client: 'Jimma Urban Commercial Development Group', status: 'Completed · 2025', detail: 'Construction of a 6-story reinforced concrete commercial building featuring retail spaces, modern office floors, basement parking and full electromechanical installations. Delivered on schedule with zero lost-time safety incidents.', image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=85' },
  { n: '02', category: 'INSTITUTIONAL & PUBLIC INFRASTRUCTURE', title: 'Jimma Zone Technical & Secondary Campus Expansion', location: 'Hermata Mentina, Jimma Zone, Oromia', client: 'Oromia Education & Infrastructure Bureau', status: 'Completed · 2024', detail: 'Turnkey construction of modern classroom blocks, science laboratories, administrative offices and accessible sanitation facilities designed to serve over 1,200 students and staff daily.', image: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1400&q=85' },
  { n: '03', category: 'CIVIL & ROAD INFRASTRUCTURE', title: 'Kochi–Seto Semero Urban Access Road & Drainage Network', location: 'Jimma City, Oromia', client: 'Jimma City Administration Road Authority', status: 'Ongoing · Expected completion 2027', detail: '4.2 km of earthworks, sub-base stabilization, asphalt and cobblestone paving, and reinforced concrete stormwater drainage channels aimed at improving urban mobility and flood resilience.', image: 'https://images.unsplash.com/photo-1545459720-aac8509eb02d?auto=format&fit=crop&w=1400&q=85' },
]

const values = [
  { title: 'Integrity & Transparency', desc: 'We honor our commitments, maintain clear communication with stakeholders and uphold ethical business practices on every contract.' },
  { title: 'Engineering Excellence', desc: 'We apply proven construction methodologies, rigorous material testing and modern equipment to support structural durability.' },
  { title: 'Safety First', desc: 'Every worker, engineer and visitor deserves a safe workplace. We make occupational health and safety a priority.' },
  { title: 'Local Empowerment', desc: 'We invest in Jimma’s workforce through local hiring, skills development and responsible sourcing.' },
]


function InteractiveModel() {
  const [floors, setFloors] = useState(6)
  const [rotation, setRotation] = useState({ x: -8, y: -28 })
  const drag = useRef(null)
  const startDrag = (e) => {
    drag.current = { x: e.clientX, y: e.clientY, rotation }
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  const moveDrag = (e) => {
    if (!drag.current) return
    const dx = e.clientX - drag.current.x
    const dy = e.clientY - drag.current.y
    setRotation({ x: Math.max(-25, Math.min(18, drag.current.rotation.x - dy * 0.35)), y: drag.current.rotation.y + dx * 0.55 })
  }
  const stopDrag = () => { drag.current = null }
  return <section className="model-section section-pad" aria-label="Interactive 3D building model">
    <div className="wrap model-layout">
      <div className="model-copy">
        <div className="eyebrow"><span /> INTERACTIVE BUILDING MODEL</div>
        <h2>See the structure<br/><em>from every angle.</em></h2>
        <p>Explore a conceptual commercial building model inspired by the scale of our construction work. Drag to rotate the structure, or change the number of floors to explore different building configurations.</p>
        <label className="floor-control">BUILDING HEIGHT <strong>{floors} FLOORS</strong><input type="range" min="3" max="9" value={floors} onChange={e => setFloors(Number(e.target.value))}/><span><small>3 floors</small><small>9 floors</small></span></label>
        <button className="model-reset" onClick={() => setRotation({ x: -8, y: -28 })}>Reset view <ArrowUpRight size={15}/></button>
      </div>
      <div className="model-stage" onPointerDown={startDrag} onPointerMove={moveDrag} onPointerUp={stopDrag} onPointerCancel={stopDrag} role="img" aria-label={floors + '-storey conceptual 3D building. Drag to rotate.'}>
        <div className="model-hint"><span>↔</span> DRAG TO ROTATE</div>
        <div className="model-ground"></div>
        <div className="model-rotator" style={{ transform: 'rotateX(' + rotation.x + 'deg) rotateY(' + rotation.y + 'deg)' }}>
          <div className="model-building" style={{ height: (floors * 31) + 'px' }}>
            <div className="model-front"><div className="model-roofline"></div>{Array.from({length:floors},(_,i)=><div className="model-floor" key={i}><i/><i/><i/><i/></div>)}<div className="model-entry"><i/><i/></div></div>
            <div className="model-side">{Array.from({length:floors},(_,i)=><div className="model-side-floor" key={i}><i/><i/></div>)}</div>
            <div className="model-roof"></div>
          </div>
          <div className="model-base"></div>
        </div>
        <div className="model-ground-label">NC / CONCEPTUAL STRUCTURE</div>
      </div>
    </div>
  </section>
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', phone: '', service: 'Building construction', message: '' })
  const [sent, setSent] = useState(false)
  const closeMenu = () => setMenuOpen(false)
  const submit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent('Project enquiry — ' + form.service)
    const body = encodeURIComponent('Name: ' + form.name + '\nEmail: ' + form.email + '\nPhone: ' + form.phone + '\nService: ' + form.service + '\n\nProject details:\n' + form.message)
    window.location.href = 'mailto:info@ncconstruction.et?subject=' + subject + '&body=' + body
    setSent(true)
  }

  return <>
    <div className="announcement"><span>NC CONSTRUCTION <i>•</i> JIMMA, ETHIOPIA</span><span className="announcement-right">Building the foundations of tomorrow</span></div>
    <header className="header">
      <a className="brand" href="#home" onClick={closeMenu} aria-label="NC Construction home"><span className="brand-mark"><span>NC</span><i /></span><span className="brand-copy"><b>NC<span>.</span></b><small>CONSTRUCTION</small></span></a>
      <button className="mobile-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X /> : <Menu />}</button>
      <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
        <a href="#home" onClick={closeMenu}>Home</a><a href="#about" onClick={closeMenu}>About</a><a href="#services" onClick={closeMenu}>Services</a><a href="#projects" onClick={closeMenu}>Projects</a><a href="#quality" onClick={closeMenu}>Quality & HSE</a><a href="#contact" onClick={closeMenu}>Contact</a><a className="nav-cta" href="#contact" onClick={closeMenu}>Work with us <ArrowUpRight size={16} /></a>
      </nav>
    </header>

    <main>
      <section className="hero" id="home">
        <div className="hero-image" /><div className="hero-shade" />
        <div className="hero-content wrap">
          <div className="eyebrow light"><span /> JIMMA · OROMIA · ETHIOPIA</div>
          <h1>Building the<br /><em>foundations</em> of tomorrow.</h1>
          <p>NC Construction is a licensed general construction and civil engineering enterprise headquartered in Jimma, Ethiopia. We partner with public institutions, private developers and local communities to deliver durable infrastructure, modern commercial landmarks and sustainable public works.</p>
          <div className="hero-actions"><a className="button button-lime" href="#projects">Explore our projects <ArrowUpRight size={17} /></a><a className="text-link light-link" href="#about">Discover NC <ArrowRight size={17} /></a></div>
        </div>
        <div className="hero-bottom wrap"><span>GRADE 3 LICENSED GENERAL CONTRACTOR</span><span>OPERATING ACROSS ETHIOPIA ↓</span></div>
        <div className="hero-stamp"><span>NC</span><small>BUILT IN<br />JIMMA</small></div>
      </section>

      <section className="stats-band"><div className="wrap stats-grid"><div><b>Grade 3</b><span>Licensed general contractor</span></div><div><b>35+</b><span>Completed & active projects</span></div><div><b>100%</b><span>Commitment to code compliance</span></div><div><b>Jimma</b><span>Serving Oromia & nationwide</span></div></div></section>

      <section className="intro section-pad" id="about"><div className="wrap intro-grid">
        <div><div className="eyebrow"><span /> ABOUT NC CONSTRUCTION</div><h2>Built on trust.<br /><em>Driven by community.</em></h2></div>
        <div className="intro-copy"><p className="lead">Founded in Jimma, NC Construction is a construction and engineering firm dedicated to advancing physical infrastructure and urban development in Ethiopia.</p><p>Built on integrity, technical precision and reliable execution, we work with government agencies, NGOs, commercial enterprises and private investors. From our headquarters in Jimma, we combine modern engineering standards with deep local expertise. Every project is guided by quality assurance, workplace safety and a commitment to lasting economic value for the communities we serve.</p><a className="text-link" href="#contact">Start a conversation <ArrowUpRight size={17} /></a></div>
      </div></section>

      <section className="purpose-section"><div className="wrap purpose-grid"><article><div className="eyebrow"><span /> OUR VISION</div><h3>To be one of Ethiopia’s most respected and reliable construction brands.</h3><p>Recognized for engineering excellence, workplace safety and transformative community impact.</p></article><article><div className="eyebrow"><span /> OUR MISSION</div><h3>Deliver high-standard projects safely, on schedule and within budget.</h3><p>We aim to empower local talent and uphold environmental responsibility in the way we design, manage and execute our work.</p></article></div></section>

      <section className="services section-pad" id="services"><div className="wrap"><div className="section-heading"><div><div className="eyebrow"><span /> OUR CAPABILITIES</div><h2>Infrastructure for<br /><em>everyday progress.</em></h2></div><p>From buildings and roads to water systems and structural upgrades, our capabilities support essential places and services.</p></div><div className="service-grid">{services.map(s => <article className="service-card" key={s.n}><div className="service-top"><span>{s.n}</span><s.icon size={25} strokeWidth={1.5} /></div><h3>{s.title}</h3><p>{s.desc}</p><a href="#contact" aria-label={'Enquire about ' + s.title}><ArrowUpRight size={20} /></a></article>)}</div></div></section>

      <InteractiveModel />

      <section className="project-section section-pad" id="projects"><div className="wrap"><div className="section-heading project-heading"><div><div className="eyebrow light"><span /> OUR PROJECTS</div><h2>Work that makes<br /><em>a lasting difference.</em></h2></div><p>We measure success by the durability of our structures and the positive impact they bring to daily life in Jimma and across the region.</p></div><div className="project-list">{projects.map(p => <article className="case-study" key={p.n}><div className="case-image" style={{backgroundImage:'url(' + p.image + ')'}}><span>{p.n}</span></div><div className="case-content"><span className="case-category">{p.category}</span><h3>{p.title}</h3><div className="case-meta"><span><MapPin size={13}/>{p.location}</span><span><CheckCircle2 size={13}/>{p.status}</span></div><p>{p.detail}</p><small>Client: {p.client}</small></div></article>)}</div><p className="portfolio-note">Project information is presented as supplied by NC Construction. Photography is illustrative and should be replaced with approved project photographs before final publication.</p></div></section>

      <section className="leadership section-pad"><div className="wrap leadership-grid"><div className="leadership-visual"><img src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=85" alt="Construction team working on a building site"/><div className="image-caption"><span>TECHNICAL CAPACITY</span><b>Local expertise.<br/>Professional delivery.</b></div></div><div className="leadership-copy"><div className="eyebrow"><span/> LEADERSHIP & CAPACITY</div><h2>Experience that<br/><em>moves projects forward.</em></h2><p>Operations at NC Construction are led by civil engineers, project managers, quantity surveyors and site supervisors with over a decade of field experience across diverse terrains and project scales.</p><p>Supported by an owned fleet of earthmoving machinery, concrete mixers and transport vehicles, the company maintains operational control from groundbreaking to final handover.</p><div className="capacity-points"><span><Truck/> Construction equipment & transport</span><span><Users/> Engineering and site teams</span><span><Ruler/> Project planning & supervision</span></div></div></div></section>

      <section className="quality-section section-pad" id="quality"><div className="wrap"><div className="section-heading"><div><div className="eyebrow"><span/> QUALITY, SAFETY & SUSTAINABILITY</div><h2>Built responsibly.<br/><em>Built to endure.</em></h2></div><p>Quality assurance, safe work practices and environmental responsibility guide our construction activities.</p></div><div className="quality-grid"><article><ShieldCheck/><h3>Quality assurance & compliance</h3><p>NC Construction states that it operates in accordance with the Ethiopian Building Code Standards (EBCS) and applicable regulatory frameworks. Quality control is applied throughout construction, including soil and concrete compressive-strength testing and structural inspections.</p></article><article><HardHat/><h3>Health, safety & environment</h3><p>Our site priorities include mandatory personal protective equipment, daily toolbox safety briefings, continuous hazard assessments, proper waste management, dust control and protection of surrounding waterways and green spaces.</p></article><article><Leaf/><h3>Community impact</h3><p>We prioritize local employment, practical internship opportunities for civil engineering and TVET students in Jimma, and support for school renovations, clean-water access and public environmental greening initiatives.</p></article></div></div></section>

      <section className="values-section"><div className="wrap"><div className="eyebrow light"><span/> WHAT GUIDES US</div><h2>Our values are<br/><em>how we build.</em></h2><div className="values-grid">{values.map((v,i)=><article key={v.title}><span>0{i+1}</span><h3>{v.title}</h3><p>{v.desc}</p></article>)}</div></div></section>

      <section className="opportunities section-pad"><div className="wrap opportunity-grid"><article><div className="eyebrow"><span/> SUPPLIERS & SUBCONTRACTORS</div><h2>Let's build<br/><em>strong partnerships.</em></h2><p>We welcome qualified material suppliers, equipment lessors and specialized subcontractors to register in our vendor database. Please send your company profile, valid trade license and tax clearance.</p><a className="button button-dark" href="mailto:procurement@ncconstruction.et">Contact procurement <ArrowUpRight size={17}/></a></article><article><div className="eyebrow"><span/> CAREERS AT NC</div><h2>Build your<br/><em>career with us.</em></h2><p>Join a team where your engineering skills help build community landmarks. We recruit civil engineers, site supervisors, quantity surveyors, heavy machinery operators and safety officers.</p><a className="button button-dark" href="mailto:careers@ncconstruction.et">Send your CV <ArrowUpRight size={17}/></a></article></div></section>

      <section className="contact section-pad" id="contact"><div className="wrap contact-grid"><div className="contact-copy"><div className="eyebrow light"><span/> CONTACT NC CONSTRUCTION</div><h2>Let's build<br/>what comes <em>next.</em></h2><p>Contact our Jimma head office for project enquiries, tenders, partnerships and general information.</p><div className="contact-details"><div><MapPin/><span><small>HEAD OFFICE</small><b>Near Jimma City Commercial Center, 3rd Floor, Jimma, Oromia, Ethiopia</b></span></div><div><Phone/><span><small>PHONE</small><b>+251 47 111 4820 / +251 91 780 4512</b></span></div><div><Mail/><span><small>GENERAL INQUIRIES</small><b>info@ncconstruction.et</b></span></div><div><Clock3/><span><small>WORKING HOURS</small><b>Monday – Saturday, 8:00 AM – 5:30 PM</b></span></div></div></div>
        <form className="contact-form" onSubmit={submit}><div className="form-heading"><span>PROJECT ENQUIRY</span><small>Fields marked * are required</small></div><div className="form-row"><label>Your name *<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Full name"/></label><label>Email address *<input required type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="you@example.com"/></label></div><div className="form-row"><label>Phone number<input value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} placeholder="+251 ..."/></label><label>I'm interested in<select value={form.service} onChange={e=>setForm({...form,service:e.target.value})}><option>Building construction</option><option>Civil & road infrastructure</option><option>Water & sanitation</option><option>Renovation & structural upgrades</option><option>Tenders & partnerships</option><option>Careers</option><option>Other</option></select></label></div><label>Tell us about your enquiry *<textarea required rows="4" value={form.message} onChange={e=>setForm({...form,message:e.target.value})} placeholder="Share a few details about your project or enquiry..."/></label><button className="button button-lime form-submit" type="submit">Send enquiry <ArrowUpRight size={17}/></button>{sent&&<p className="form-feedback">Your email application should open with your enquiry. If it does not, email info@ncconstruction.et directly.</p>}<small className="form-privacy">Your information is used to respond to your enquiry.</small></form>
      </div></section>
    </main>

    <footer className="footer"><div className="wrap footer-main"><a className="brand footer-brand" href="#home"><span className="brand-mark"><span>NC</span><i/></span><span className="brand-copy"><b>NC<span>.</span></b><small>CONSTRUCTION</small></span></a><p>Building the foundations<br/>of tomorrow in Ethiopia.</p><div className="footer-links"><a href="#about">About</a><a href="#services">Services</a><a href="#projects">Projects</a><a href="#quality">Quality & HSE</a><a href="#contact">Contact</a></div><div className="footer-contact"><a href="mailto:info@ncconstruction.et">info@ncconstruction.et</a><a href="mailto:projects@ncconstruction.et">Tenders & partnerships</a><a href="mailto:media@ncconstruction.et">Media & press</a></div></div><div className="wrap footer-bottom"><span>© {new Date().getFullYear()} NC Construction. All rights reserved.</span><span>Jimma, Oromia, Ethiopia</span></div></footer>
  </>
}

export default App