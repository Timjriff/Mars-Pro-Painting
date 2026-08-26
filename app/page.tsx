const phoneDisplay = '(949) 993-5300';
const phoneHref = 'tel:+19499935300';
const email = 'MARSProPaint@marspropainting.com';

const services = [
  { number: '01', title: 'Interior Painting', copy: 'Careful prep, crisp lines, and a smooth finish that makes every room feel renewed.' },
  { number: '02', title: 'Exterior Painting', copy: 'Durable, weather-ready finishes designed to protect and elevate your home’s curb appeal.' },
  { number: '03', title: 'Cabinets & Details', copy: 'A refined refresh for cabinets, trim, doors, and the details that pull a space together.' },
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Mars Pro Painting home">
          <img src="/mars-pro-painting-logo.png" alt="Mars Pro Painting" />
          <span>MARS <em>Pro Painting</em></span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#services">Services</a>
          <a href="#approach">Our approach</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="button button-small" href={phoneHref}>Call for an estimate</a>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">San Juan Capistrano’s trusted painting team</p>
          <h1>Color applied<br />with <span>integrity.</span></h1>
          <p className="hero-intro">Meticulous preparation. Clean, confident finishes. A painting experience built around your home and your peace of mind.</p>
          <div className="hero-actions">
            <a className="button" href={phoneHref}>Get a free estimate <span aria-hidden="true">↗</span></a>
            <a className="text-link" href="#services">Explore our work <span aria-hidden="true">↓</span></a>
          </div>
          <div className="trust-row" aria-label="Service highlights">
            <span>Residential painting</span><span>Detail-first preparation</span><span>Local & responsive</span>
          </div>
        </div>
        <div className="hero-visual">
          <video className="hero-video" autoPlay muted loop playsInline preload="metadata" aria-label="Painter applying a fresh coat of paint to an interior wall">
            <source src="/hero-painting.mp4" type="video/mp4" />
          </video>
          <div className="video-shade" aria-hidden="true" />
          <div className="logo-card"><img src="/mars-pro-painting-logo.png" alt="Mars Pro Painting — Your Vision. Our Integrity. Every Brush Stroke Counts." /></div>
          <p className="video-credit">Painting footage: Mixkit</p>
          <div className="project-note"><span>Serving</span><strong>South Orange County</strong></div>
        </div>
      </section>

      <section className="statement" id="approach">
        <p className="eyebrow">What sets us apart</p>
        <blockquote>“Every brush stroke counts” isn’t just our motto—it’s how we approach every wall, cabinet, and detail.</blockquote>
      </section>

      <section className="services" id="services">
        <div className="section-heading">
          <div><p className="eyebrow">Our services</p><h2>Made to look right.<br />Built to last.</h2></div>
          <p>From a single-room refresh to a complete exterior transformation, we bring disciplined preparation and a sharp eye to every project.</p>
        </div>
        <div className="service-grid">
          {services.map((service) => (
            <article className="service-card" key={service.number}>
              <span className="service-number">{service.number}</span><div className="color-chip" aria-hidden="true" />
              <h3>{service.title}</h3><p>{service.copy}</p>
              <a href={phoneHref} aria-label={`Ask about ${service.title}`}>Ask about this service <span aria-hidden="true">→</span></a>
            </article>
          ))}
        </div>
      </section>

      <section className="process">
        <div className="process-copy">
          <p className="eyebrow light">A better painting experience</p>
          <h2>Clear from the first call to the final walkthrough.</h2>
          <p>Good work starts with good communication. We keep the process straightforward and respect your time, property, and expectations.</p>
          <a className="button button-light" href={phoneHref}>Talk about your project</a>
        </div>
        <ol className="steps">
          <li><span>01</span><div><strong>Walk the space</strong><p>We listen, look closely, and understand what you want to change.</p></div></li>
          <li><span>02</span><div><strong>Prepare with care</strong><p>We protect the area and build the clean foundation a lasting finish needs.</p></div></li>
          <li><span>03</span><div><strong>Paint precisely</strong><p>Every coat, edge, and detail gets our full attention.</p></div></li>
          <li><span>04</span><div><strong>Leave it spotless</strong><p>We walk the finished project with you and clean up thoroughly.</p></div></li>
        </ol>
      </section>

      <section className="contact" id="contact">
        <div><p className="eyebrow">Ready when you are</p><h2>Let’s put a fresh coat on your vision.</h2></div>
        <div className="contact-actions">
          <a className="contact-phone" href={phoneHref}>{phoneDisplay} <span aria-hidden="true">↗</span></a>
          <a href={`mailto:${email}`}>{email}</a>
          <address>31878 Del Obispo St. #118-117<br />San Juan Capistrano, CA 92675</address>
        </div>
      </section>

      <footer>
        <a className="footer-brand" href="#top">MARS <span>Pro Painting</span></a>
        <p>Your Vision. Our Integrity. Every Brush Stroke Counts.</p>
        <p>© {new Date().getFullYear()} Mars Pro Painting</p>
      </footer>
    </main>
  );
}

