import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Painting & Pressure Washing Services | Manuel Painting',
  description: 'Commercial painting, residential painting, and pressure washing in South Orange County. Call (949) 220-3176 to discuss your project.',
};

const phoneHref = 'tel:+19492203176';
const services = [
  {
    id: 'commercial-painting',
    title: 'Commercial Painting',
    intro: 'A professional finish for the spaces where you do business.',
    copy: 'Refresh your commercial property with careful surface preparation and clean, consistent paintwork. We discuss your space, priorities, and scheduling needs before work begins.',
    details: ['Interior and exterior painting', 'Offices, retail spaces, and commercial properties', 'Preparation, protection, and a clean finish'],
  },
  {
    id: 'residential-painting',
    title: 'Residential Painting',
    intro: 'Bring a fresh look to the place you call home.',
    copy: 'From refreshing a room to updating your home’s exterior, we focus on the preparation and details that make a finish look right. Tell us about your vision and the areas you want to transform.',
    details: ['Interior and exterior house painting', 'Walls, ceilings, doors, and trim', 'Careful protection of your home and belongings'],
  },
  {
    id: 'pressure-washing',
    title: 'Pressure Washing',
    intro: 'A cleaner exterior starts at the surface.',
    copy: 'Refresh outdoor surfaces by removing built-up dirt and grime. We assess the surface and discuss a suitable cleaning approach, whether you want a standalone clean or preparation for a painting project.',
    details: ['Driveways, walkways, and patios', 'Exterior surface cleaning', 'Surface preparation before painting'],
  },
];

export default function ServicesPage() {
  return (
    <main className="services-page">
      <header className="site-header">
        <a className="brand" href="/" aria-label="Manuel Painting home">
          <img className="header-logo" src="/manuel-painting-logo.webp" alt="Manuel’s Paintings" width="1658" height="832" fetchPriority="high" />
        </a>
        <nav aria-label="Main navigation">
          <a href="/" aria-current="page">Home</a>
          <a href="/services">Services</a>
          <a href="/#approach">Our approach</a>
          <a href="/#contact">Contact</a>
        </nav>
        <a className="button button-small" href={phoneHref}>Call for an estimate</a>
      </header>
      <section className="services-intro">
        <a className="back-home" href="/">Home</a>
        <p className="eyebrow">Our services · South Orange County</p>
        <h1>A fresh finish.<br /><span>A cleaner start.</span></h1>
        <p>Commercial painting, residential painting, and pressure washing—with careful preparation and attention to the details.</p>
        <div className="service-jump-links" aria-label="Choose a service">
          {services.map(service => <a href={`#${service.id}`} key={service.id}>{service.title}</a>)}
        </div>
      </section>
      <div className="service-details">
        {services.map(service => (
          <section className="service-detail" id={service.id} key={service.id} aria-labelledby={`${service.id}-title`}>
            <div>
              <p className="eyebrow">Manuel Painting</p>
              <h2 id={`${service.id}-title`}>{service.title}</h2>
              <p className="service-lead">{service.intro}</p>
            </div>
            <div className="service-detail-copy">
              <p>{service.copy}</p>
              <ul>{service.details.map(detail => <li key={detail}>{detail}</li>)}</ul>
              <a className="button" href={phoneHref}>Request an estimate</a>
            </div>
          </section>
        ))}
      </div>
      <section className="services-cta">
        <p className="eyebrow">Let’s talk about your project</p>
        <h2>Ready for a refresh?</h2>
        <p>Tell us what you have in mind. We’ll help you plan the next step.</p>
        <a className="button" href={phoneHref}>Call (949) 220-3176</a>
      </section>
      <footer>
        <a className="footer-brand" href="/">MANUEL <span>Painting</span></a>
        <p>Careful preparation. Beautiful results.</p>
        <p>© {new Date().getFullYear()} Manuel Painting</p>
      </footer>
    </main>
  );
}
