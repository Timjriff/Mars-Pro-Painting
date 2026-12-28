const phoneDisplay = '(949) 220-3176';
const phoneHref = 'tel:+19492203176';

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Manuel Painting home">
          <img className="header-logo" src="/manuel-painting-logo.webp" alt="Manuel’s Paintings" width="1658" height="832" fetchPriority="high" />
        </a>
        <nav aria-label="Main navigation">
          <a href="/" aria-current="page">Home</a>
          <a href="/services">Services</a>
          <a href="#approach">Our approach</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="button button-small" href={phoneHref}>Call for an estimate</a>
      </header>

      <section className="hero" id="top">
        <video className="hero-video" autoPlay muted loop playsInline preload="metadata" aria-label="Painter applying a fresh coat of paint to an interior wall">
          <source src="/hero-painting.mp4" type="video/mp4" />
        </video>
        <div className="video-shade" aria-hidden="true" />
        <div className="hero-copy">
          <p className="eyebrow">Manuel Painting · South Orange County</p>
          <h1>Color applied<br />with <span>integrity.</span></h1>
          <p className="hero-intro">Meticulous preparation. Clean, confident finishes. A painting experience built around your home and your peace of mind.</p>
          <div className="hero-actions">
            <a className="button" href={phoneHref}>Get a free estimate <span aria-hidden="true">↗</span></a>
            <a className="text-link" href="/services">Explore our services</a>
          </div>
          <div className="trust-row" aria-label="Service highlights">
            <span>Residential painting</span><span>Detail-first preparation</span><span>Local & responsive</span>
          </div>
        </div>
        <div className="hero-visual">
          <div className="logo-card"><strong>Manuel Painting</strong></div>
          <p className="video-credit">Painting footage: Mixkit</p>
          <div className="project-note"><span>Serving</span><strong>South Orange County</strong></div>
        </div>
      </section>

      <section className="statement" id="approach">
        <p className="eyebrow">What sets us apart</p>
        <blockquote>A fresh finish starts with careful preparation—and a painter who cares about the details.</blockquote>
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
          <a href="sms:+19492203176">Text us about your project</a>
          <p>Serving South Orange County</p>
        </div>
      </section>

      <footer>
        <a className="footer-brand" href="#top">MANUEL <span>Painting</span></a>
        <p>Careful preparation. Beautiful results.</p>
        <p>© {new Date().getFullYear()} Manuel Painting</p>
      </footer>
    </main>
  );
}
