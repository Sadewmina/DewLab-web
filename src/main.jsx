import React from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowDown, ArrowRight, ArrowUpRight, Asterisk, Check, Menu, X } from 'lucide-react';
import './styles.css';
import './additions.css';

const logoPath = `${import.meta.env.BASE_URL}logos/dewlab-red-white.webp`;
const heroPhrases = ['online.', 'to life.', 'forward.'];
function Logo({ className = '' }) {
  return <img className={`logo ${className}`} src={logoPath} alt="DewLab" />;
}

const services = [
  ['01', 'Websites for your business', 'A welcoming, easy-to-use website that helps customers find and understand what you offer.'],
  ['02', 'Custom online tools', 'Helpful tools designed around the way your business and customers work.'],
  ['03', 'Design that fits you', 'A clear, memorable look that feels right for your business and the people you serve.'],
  ['04', 'Ongoing care', 'Updates, improvements and scheduled maintenance to keep everything running smoothly.'],
  ['05', 'Thoughtful security', 'We follow sensible security practices and take care with your site and customer information.'],
];

const plans = [
  { number: '01', name: 'Starter Website', note: 'A simple, professional home for your business.', items: ['Plan the pages together', 'Clear and memorable design', 'Ready for phones and computers'] },
  { number: '02', name: 'Business Website', note: 'A complete website built around your customers.', items: ['Personal design for your business', 'Helpful features and contact options', 'Testing before launch'], featured: true },
  { number: '03', name: 'Custom Web App', note: 'A useful online tool made for the way you work.', items: ['Understand your needs first', 'Custom features for your idea', 'Ongoing care available'] },
];

function App() {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [phraseIndex, setPhraseIndex] = React.useState(0);
  const [typedPhrase, setTypedPhrase] = React.useState('');
  const [isDeleting, setIsDeleting] = React.useState(false);
  const closeMenu = () => setMenuOpen(false);

  React.useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTypedPhrase(heroPhrases[0]);
      return;
    }
    const phrase = heroPhrases[phraseIndex];
    let delay;
    if (!isDeleting && typedPhrase === phrase) {
      delay = 850;
      const timer = window.setTimeout(() => setIsDeleting(true), delay);
      return () => window.clearTimeout(timer);
    }
    if (isDeleting && typedPhrase === '') {
      delay = 180;
      const timer = window.setTimeout(() => {
        setPhraseIndex((phraseIndex + 1) % heroPhrases.length);
        setIsDeleting(false);
      }, delay);
      return () => window.clearTimeout(timer);
    }
    delay = isDeleting ? 42 : 82;
    const timer = window.setTimeout(() => {
      setTypedPhrase(isDeleting ? typedPhrase.slice(0, -1) : phrase.slice(0, typedPhrase.length + 1));
    }, delay);
    return () => window.clearTimeout(timer);
  }, [isDeleting, phraseIndex, typedPhrase]);

  return (
    <main>
      <header className="navbar">
        <a className="brand" href="#home" aria-label="DewLab home" onClick={closeMenu}><Logo /></a>
        <button className="menu-toggle" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen}>{menuOpen ? <X size={21} /> : <Menu size={21} />}</button>
        <nav className={`nav-links${menuOpen ? ' is-open' : ''}`} aria-label="Main navigation">
          <a href="#about" onClick={closeMenu}>About</a><a href="#services" onClick={closeMenu}>Services</a><a href="#work" onClick={closeMenu}>Websites & apps</a><a href="#process" onClick={closeMenu}>How it works</a><a href="#tools" onClick={closeMenu}>Tools</a><a href="#plans" onClick={closeMenu}>Plans</a><a className="nav-cta" href="#contact" onClick={closeMenu}>Let’s talk <ArrowUpRight size={15} /></a>
        </nav>
      </header>

      <section className="hero" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="pulse" /> WE MAKE WEBSITES & WEB APPS <span className="eyebrow-line" /></div>
          <h1>Bring your<br />business<br /><span className="type-line" aria-label={heroPhrases[phraseIndex]}>{typedPhrase}<span className="type-caret" aria-hidden="true" /></span></h1>
          <div className="hero-bottom"><p>We design and build websites and web apps that help your business reach more people.</p><a href="#about" className="hero-scroll" aria-label="Scroll to about DewLab"><ArrowDown size={17} /></a></div>
        </div>
        <div className="hero-meta"><span>SIMPLE IDEAS. STRONG FIRST IMPRESSIONS.</span><span>SCROLL TO EXPLORE <ArrowDown size={12} /></span><span>DEWLAB</span></div>
      </section>

      <section id="about" className="about section-pad">
        <div className="section-kicker"><span>01</span><span className="kicker-rule" /> A LITTLE ABOUT US</div>
        <div className="about-grid"><h2>Your plans,<br />made <em>real.</em></h2><div className="about-copy"><span className="asterisk-mark"><Asterisk size={28} strokeWidth={1} /></span><p className="about-lead">Tell us what you have in mind. We’ll help you turn it into a website or app, without the hassle.</p><p>We talk through your needs, explain your options in plain language, then design and build the right solution for you. Our team works with customers around the world, and the web apps we’ve made are still in use today.</p><a className="inline-link" href="#process">See how it works <ArrowRight size={15} /></a></div></div>
        <div className="about-stamp"><span>THOUGHTFUL BY NATURE</span><span className="stamp-circle"><Asterisk size={20} /></span><span>MADE TO STAND OUT</span></div>
      </section>

      <section id="services" className="services section-pad">
        <div className="section-kicker light"><span>02</span><span className="kicker-rule" /> WHAT WE DO</div>
        <div className="services-heading"><h2>Helpful websites.<br /><em>Thoughtful</em><br />web apps.</h2><p>From your first conversation to launch day, we’ll make the process clear and keep you in the loop.</p></div>
        <div className="service-list">{services.map(([number, title, description]) => <article className="service-item" key={number}><span className="service-number">{number}</span><h3>{title}</h3><p>{description}</p><ArrowUpRight className="service-arrow" size={20} strokeWidth={1.4} /></article>)}</div>
        <div className="services-footer"><span>MADE FOR REAL PEOPLE.</span><span>BUILT AROUND WHAT YOUR BUSINESS NEEDS.</span></div>
      </section>

      <section id="work" className="work section-pad">
        <div className="section-kicker"><span>03</span><span className="kicker-rule" /> WEBSITES & WEB APPS</div>
        <div className="work-heading"><h2>Easy to use.<br /><em>Made for you.</em></h2><p>Your website should look great and work beautifully on a phone, tablet or computer. Here’s a glimpse of what we can build.</p></div>
        <div className="work-grid">
          <article className="work-card"><div className="work-image"><img src="/images/responsive-site.svg" alt="Example business website shown on a laptop and phone" /></div><div className="work-card-copy"><span>WEBSITES</span><h3>A lovely first impression, wherever people find you.</h3><p>Clear pages, helpful information and a design that feels like your business.</p></div></article>
          <article className="work-card"><div className="work-image"><img src="/images/web-app.svg" alt="Example web app shown as a simple business dashboard" /></div><div className="work-card-copy"><span>WEB APPS</span><h3>Useful online tools that make work easier.</h3><p>Features built around your team, your customers and the way you work.</p></div></article>
        </div>
      </section>

      <section id="process" className="process section-pad">
        <div className="section-kicker light"><span>04</span><span className="kicker-rule" /> HOW WE’LL WORK TOGETHER</div>
        <div className="process-heading"><h2>Six simple steps.<br /><em>No guesswork.</em></h2><p>We listen first, explain your options in plain language and agree on the plan before we begin.</p></div>
        <div className="steps-grid">
          <article className="step-card"><span>01</span><h3>Plan together</h3><p>Tell us your idea. We’ll listen, share advice and talk through the best way to get started.</p></article>
          <article className="step-card"><span>02</span><h3>Understand your needs</h3><p>We’ll review your brief, ask the right questions and agree on what your website or app should do.</p></article>
          <article className="step-card"><span>03</span><h3>Design your site</h3><p>We’ll plan the pages and create a look that suits your business and the people who’ll use it.</p></article>
          <article className="step-card"><span>04</span><h3>Build it</h3><p>Once you’re happy with the design, we’ll bring it to life as a working website or app.</p></article>
          <article className="step-card"><span>05</span><h3>Check everything</h3><p>We test the main features on phones and computers, review important security settings and fix issues before launch.</p></article>
          <article className="step-card"><span>06</span><h3>Keep it running</h3><p>We can take care of scheduled maintenance, updates and improvements after launch.</p></article>
        </div>
        <p className="process-note">We agree on timing and budget with you before work begins, and keep you updated along the way.</p>
      </section>

      <section id="tools" className="tools section-pad">
        <div className="section-kicker"><span>05</span><span className="kicker-rule" /> TOOLS WE BUILD WITH</div>
        <div className="tools-heading"><h2>The right tools<br />for <em>your idea.</em></h2><p>We choose the right tools for each project to build a website or app that’s ready to grow with your business.</p></div>
        <div className="tools-grid">
          <article className="tool-card"><span className="tool-logo html-mark"><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 4h32l-3 35-13 5-13-5L8 4Z" fill="currentColor"/><path d="M16 13h18l-.5 5H21l.4 4.5h11.7l-1.2 12-8 2.7-7.7-2.5-.5-6h5l.2 2.5 3 .9 3.1-1 .3-3.9H16L16 13Z" fill="#080808"/></svg></span><span><strong>HTML</strong><small>The building blocks of your website</small></span></article>
          <article className="tool-card"><span className="tool-logo css-mark"><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 4h32l-3 35-13 5-13-5L8 4Z" fill="currentColor"/><path d="M15 13h20l-.5 5H21l.4 3h12.7l-1.3 13-8.8 3-8.2-2.7-.5-6.1h5.2l.2 2.6 3.2 1 3.6-1.2.4-4.2H16l-1-13.4Z" fill="#080808"/></svg></span><span><strong>CSS</strong><small>The colors, layout and look</small></span></article>
          <article className="tool-card"><span className="tool-logo js-mark"><svg viewBox="0 0 48 48" aria-hidden="true"><rect x="5" y="5" width="38" height="38" rx="5" fill="currentColor"/><path d="M19.4 33.2c.7 1.2 1.5 2 3.2 2 1.4 0 2.3-.7 2.3-1.8 0-1.3-.9-1.7-2.5-2.4l-.9-.4c-2.6-1.1-4.4-2.5-4.4-5.4 0-2.7 2-4.8 5.1-4.8 2.2 0 3.8.8 4.9 2.9l-2.7 1.7c-.6-1.1-1.2-1.5-2.2-1.5-1 0-1.6.6-1.6 1.5 0 1.1.7 1.5 2.1 2.2l.9.4c3.1 1.3 4.9 2.7 4.9 5.7 0 3.3-2.6 5.1-6 5.1-3.3 0-5.5-1.6-6.5-3.7l3.4-1.5Zm13.6.2c.6 1 1.1 1.8 2.4 1.8 1.2 0 1.9-.5 1.9-2.3V20.7h3.8v12.2c0 4-2.3 5.9-5.6 5.9-3 0-4.7-1.6-5.6-3.6l3.1-1.8Z" fill="#080808"/></svg></span><span><strong>JavaScript</strong><small>Making your pages interactive</small></span></article>
          <article className="tool-card"><span className="tool-logo react-mark"><svg viewBox="0 0 48 48" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2"><ellipse cx="24" cy="24" rx="20" ry="8"/><ellipse cx="24" cy="24" rx="20" ry="8" transform="rotate(60 24 24)"/><ellipse cx="24" cy="24" rx="20" ry="8" transform="rotate(120 24 24)"/></g><circle cx="24" cy="24" r="3" fill="currentColor"/></svg></span><span><strong>React</strong><small>Creating smooth, responsive websites</small></span></article>
          <article className="tool-card"><span className="tool-logo dotnet-mark"><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 5 4 16v16l20 11 20-11V16L24 5Zm0 5.4 14.8 8.1L24 26.7 9.2 18.5 24 10.4Zm-15 12 12.5 6.9v8.1L9 30.7v-8.3Zm18.5 15v-8.1L40 22.4v8.3l-12.5 6.7Z" fill="currentColor"/></svg></span><span><strong>.NET</strong><small>Building powerful web applications</small></span></article>
        </div>
      </section>

      <section id="plans" className="plans section-pad">
        <div className="section-kicker"><span>06</span><span className="kicker-rule" /> WAYS TO WORK TOGETHER</div>
        <div className="plans-heading"><h2>Find your<br /><em>starting point.</em></h2><p>Choose the kind of help you need. We’ll talk through the details and make a plan that fits your business.</p></div>
        <div className="plan-grid">{plans.map((plan) => <article className={`plan-card${plan.featured ? ' plan-featured' : ''}`} key={plan.number}><div className="plan-top"><span>{plan.number} / DEWLAB</span>{plan.featured && <span className="popular">A GOOD PLACE TO START</span>}</div><h3>{plan.name}</h3><p className="plan-note">{plan.note}</p><div className="plan-price">Let’s scope it <span>—</span></div><ul>{plan.items.map((item) => <li key={item}><Check size={14} /> {item}</li>)}</ul><a className="plan-link" href="#contact">Explore this plan <ArrowUpRight size={16} /></a></article>)}</div>
        <p className="plans-footnote">No one-size-fits-all prices. We’ll agree on the work and cost together before we begin.</p>
      </section>

      <section id="contact" className="contact section-pad">
        <div className="section-kicker light"><span>07</span><span className="kicker-rule" /> YOUR TURN</div>
        <div className="contact-content"><p className="contact-overline">HAVE AN IDEA?</p><h2>Let’s make<br />it <em>matter.</em></h2><p className="contact-intro">Tell us a little about your business. We’ll help you figure out what to do next.</p><a className="contact-button" href="mailto:hello@dewlab.studio?subject=Let%27s%20make%20something%20matter">Let’s talk <ArrowUpRight size={17} /></a></div>
        <span className="contact-star" aria-hidden="true"><Asterisk size={198} strokeWidth={0.55} /></span>
      </section>

      <footer className="footer"><div className="footer-main"><a href="#home" className="footer-brand" aria-label="DewLab home"><Logo /></a><span className="footer-note">INDEPENDENT MINDS.<br />INTENTIONAL WORK.</span><a href="mailto:hello@dewlab.studio" className="footer-email">HELLO@DEWLAB.STUDIO <ArrowUpRight size={13} /></a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} DEWLAB STUDIO</span><span>MADE WITH INTENTION.</span><a href="#home">BACK TO TOP ↑</a></div></footer>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
