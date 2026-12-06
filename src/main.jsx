import React from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowDown, ArrowRight, ArrowUpRight, Asterisk, Check, Menu, X } from 'lucide-react';
import './styles.css';

const logoPath = `${import.meta.env.BASE_URL}logos/dewlab-red-white.webp`;
function Logo({ className = '' }) {
  return <img className={`logo ${className}`} src={logoPath} alt="DewLab" />;
}

const services = [
  ['01', 'Brand strategy', 'Find the thought, story and position that make your business unmistakably yours.'],
  ['02', 'Visual identity', 'Build a distinctive identity, from the logo to the details that make it feel alive.'],
  ['03', 'Web design & build', 'Create a thoughtful online home that turns a first look into a lasting impression.'],
  ['04', 'Creative direction', 'Bring every touchpoint together with a clear point of view and consistent craft.'],
];

const plans = [
  { number: '01', name: 'The First Spark', note: 'For a new idea ready to take shape.', items: ['Brand discovery', 'Core visual identity', 'Essential brand guide'] },
  { number: '02', name: 'The Full Picture', note: 'For a business ready to show up fully.', items: ['Brand strategy & identity', 'Custom website design', 'Responsive React build'], featured: true },
  { number: '03', name: 'The Next Chapter', note: 'For a brand ready to find its next gear.', items: ['Brand refresh', 'Creative direction', 'Ongoing design support'] },
];

function App() {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <header className="navbar">
        <a className="brand" href="#home" aria-label="DewLab home" onClick={closeMenu}><Logo /></a>
        <button className="menu-toggle" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen}>{menuOpen ? <X size={21} /> : <Menu size={21} />}</button>
        <nav className={`nav-links${menuOpen ? ' is-open' : ''}`} aria-label="Main navigation">
          <a href="#about" onClick={closeMenu}>About</a><a href="#services" onClick={closeMenu}>Services</a><a href="#plans" onClick={closeMenu}>Plans</a><a className="nav-cta" href="#contact" onClick={closeMenu}>Let’s talk <ArrowUpRight size={15} /></a>
        </nav>
      </header>

      <section className="hero" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="pulse" /> INDEPENDENT CREATIVE STUDIO <span className="eyebrow-line" /></div>
          <h1>Make your<br />next move<br /><span>matter.</span></h1>
          <div className="hero-bottom"><p>We shape standout brands and digital experiences for people with a spark.</p><a href="#about" className="hero-scroll" aria-label="Scroll to about DewLab"><ArrowDown size={17} /></a></div>
        </div>
        <div className="hero-visual" aria-label="Abstract DewLab brand artwork">
          <div className="visual-grid" /><div className="visual-orbit orbit-a" /><div className="visual-orbit orbit-b" /><div className="visual-orbit orbit-c" />
          <div className="visual-core"><Asterisk size={95} strokeWidth={0.75} /></div><div className="visual-slice slice-a" /><div className="visual-slice slice-b" />
          <span className="visual-tag tag-top">THE WORK STARTS HERE <ArrowDown size={12} /></span><span className="visual-tag tag-bottom">IDEAS WITH INTENTION · MADE TO MATTER</span><span className="visual-side">D / L&nbsp;&nbsp; 001</span>
        </div>
        <div className="hero-meta"><span>GOOD IDEAS, GIVEN FORM.</span><span>SCROLL TO EXPLORE <ArrowDown size={12} /></span><span>01 — 06</span></div>
      </section>

      <section id="about" className="about section-pad">
        <div className="section-kicker"><span>01</span><span className="kicker-rule" /> A LITTLE ABOUT US</div>
        <div className="about-grid"><h2>Curiosity<br />is our <em>starting</em><br />point.</h2><div className="about-copy"><span className="asterisk-mark"><Asterisk size={28} strokeWidth={1} /></span><p className="about-lead">We’re DewLab — an independent creative studio turning big thoughts into clear, characterful brands.</p><p>From your first idea to your next big chapter, we bring strategy, design and digital together to help your business show the world what makes it different.</p><a className="inline-link" href="#services">See what we can do <ArrowRight size={15} /></a></div></div>
        <div className="about-stamp"><span>THOUGHTFUL BY NATURE</span><span className="stamp-circle"><Asterisk size={20} /></span><span>MADE TO STAND OUT</span></div>
      </section>

      <section id="services" className="services section-pad">
        <div className="section-kicker light"><span>02</span><span className="kicker-rule" /> WHAT WE DO</div>
        <div className="services-heading"><h2>A good idea<br />deserves <em>great</em><br />design.</h2><p>Consider us your creative partner — from that first “what if?” to the finished thing out in the world.</p></div>
        <div className="service-list">{services.map(([number, title, description]) => <article className="service-item" key={number}><span className="service-number">{number}</span><h3>{title}</h3><p>{description}</p><ArrowUpRight className="service-arrow" size={20} strokeWidth={1.4} /></article>)}</div>
        <div className="services-footer"><span>THOUGHT THROUGH. MADE WITH CARE.</span><span>GOOD WORK STARTS WITH A GOOD CONVERSATION.</span></div>
      </section>

      <section id="plans" className="plans section-pad">
        <div className="section-kicker"><span>03</span><span className="kicker-rule" /> WAYS TO WORK TOGETHER</div>
        <div className="plans-heading"><h2>Find your<br /><em>starting point.</em></h2><p>Every business has its own story. Here are a few ways we can help you tell yours.</p></div>
        <div className="plan-grid">{plans.map((plan) => <article className={`plan-card${plan.featured ? ' plan-featured' : ''}`} key={plan.number}><div className="plan-top"><span>{plan.number} / DEWLAB</span>{plan.featured && <span className="popular">A GOOD PLACE TO START</span>}</div><h3>{plan.name}</h3><p className="plan-note">{plan.note}</p><div className="plan-price">Let’s scope it <span>—</span></div><ul>{plan.items.map((item) => <li key={item}><Check size={14} /> {item}</li>)}</ul><a className="plan-link" href="#contact">Explore this plan <ArrowUpRight size={16} /></a></article>)}</div>
        <p className="plans-footnote">Each project is tailored to your goals. We’ll shape the right scope together.</p>
      </section>

      <section id="contact" className="contact section-pad">
        <div className="section-kicker light"><span>04</span><span className="kicker-rule" /> YOUR TURN</div>
        <div className="contact-content"><p className="contact-overline">HAVE A GOOD ONE IN MIND?</p><h2>Let’s make<br />it <em>matter.</em></h2><p className="contact-intro">Tell us where you want to go. We’ll help you figure out the first step.</p><a className="contact-button" href="mailto:hello@dewlab.studio?subject=Let%27s%20make%20something%20matter">Start a conversation <ArrowUpRight size={17} /></a></div>
        <span className="contact-star" aria-hidden="true"><Asterisk size={198} strokeWidth={0.55} /></span>
      </section>

      <footer className="footer"><div className="footer-main"><a href="#home" className="footer-brand" aria-label="DewLab home"><Logo /></a><span className="footer-note">INDEPENDENT MINDS.<br />INTENTIONAL WORK.</span><a href="mailto:hello@dewlab.studio" className="footer-email">HELLO@DEWLAB.STUDIO <ArrowUpRight size={13} /></a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} DEWLAB STUDIO</span><span>MADE WITH INTENTION.</span><a href="#home">BACK TO TOP ↑</a></div></footer>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
