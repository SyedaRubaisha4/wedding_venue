import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CalendarDays, ChevronDown, ChevronLeft, ChevronRight, Clock3, Heart,
  MapPin, Search, Share2, X,
} from 'lucide-react';

const gallery = Array.from({ length: 12 }, (_, i) => ({
  id: i + 1,
  src: i < 9 ? `/images/wedding-${String(i + 1).padStart(2, '0')}.jfif` : `/images/gallery-${String(i + 1).padStart(2, '0')}.jfif`,
  title: `Viva la Vida — gallery ${i + 1}`,
}));

const menus = [
  { name: 'Menu 2', price: 2000, dishes: ['Chicken Qorma Achari/Badami', 'Chicken Afghani Pulao', 'Tandoor (Assorted Naans)', 'Raita Salad', 'Soft Drink', 'Mineral Water', 'Dessert (Any One)'] },
  { name: 'Menu 6', price: 2000, dishes: ['Chicken Karahi', 'Alu Channay', 'Puri/Pathoory', 'Raita Salad', 'Soft Drink', 'Mineral Water', 'Dessert (Any One)'] },
  { name: 'Menu 1', price: 2300, dishes: ['Chicken Qorma/Karahi', 'Chicken Biryani/Pulao', 'Tandoor (Assorted Naans)', 'Raita, Salad', 'Soft Drink', 'Mineral Water', 'Dessert (Any One)'] },
  { name: 'Menu 3', price: 3450, dishes: ['Chicken Ginger Boneless', 'Mutton Amratsari Pulao', 'Tandoor (Assorted Naans)', 'Raita, Salad', 'Soft Drink', 'Mineral Water', 'Dessert (Any One)'] },
  { name: 'Menu 4', price: 3450, dishes: ['Mutton Qorma/Karahi', 'Chicken Biryani/Pulao', 'Tandoor (Assorted Naans)', 'Raita, Salad', 'Soft Drink', 'Mineral Water', 'Dessert (Any One)'] },
  { name: 'Menu 5', price: 3450, dishes: ['Mutton Kunna', 'Chicken Amratsari Pulao', 'Tandoor (Assorted Naans)', 'Raita, Salad', 'Soft Drink', 'Mineral Water', 'Dessert (Any One)'] },
];

const faqs = [
  ['What is the 2026 per-head price at Viva la Vida?', 'Per-head rates at Viva la Vida in Lahore start from Rs 2,000 per head (minimum 100 guests). Packages include banquet hall seating, stage decor, ambient lighting, and one-dish or multi-course dinner menus.'],
  ['What is the guest capacity of Viva la Vida?', 'Viva la Vida can accommodate up to 1000 guests, suitable for intimate Nikkah ceremonies as well as grand Barat and Walima receptions.'],
  ['How do I book Viva la Vida through Wedding Wala?', 'You can check live dates, request a direct quote, or message Viva la Vida on WhatsApp directly through Wedding Wala with verified price transparency.'],
  ['Where is Viva la Vida located?', 'Viva la Vida is located in Lahore, Punjab, Pakistan. Verified location, directions, and hall photos are available on Wedding Wala.'],
  ['How far in advance should I book a wedding venue in Lahore?', 'For weddings during the October–March peak season, popular venues in Lahore are often reserved several months ahead, so it is wise to start looking as early as you can. Off-season and weekday dates usually have more availability and flexibility.'],
  ['What is usually included in a venue booking?', 'This varies a lot — some venues include in-house catering, basic stage and seating, AC and a bridal room, while others rent only the bare space. Always get an itemised list so you know what you must arrange separately, such as decor, sound or generator backup.'],
  ['Is the advance refundable if we cancel or change the date?', 'Most venues take a non-refundable advance to hold the date, with cancellation and date-change terms that tighten as the event nears. Ask for the exact policy in writing before paying so there are no surprises.'],
];

const formatRs = (n: number) => `Rs ${n.toLocaleString('en-PK')}`;

function Header({ route }: { route: string }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const navItems = [
    ['Home', '/'],
    ['Wedding Plans', '/wedding-plans'],
    ['Wedding Inspiration', '/wedding-inspiration'],
    ['Wedding Menus', '/wedding-menus'],
  ];
  const navigate = (event: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    event.preventDefault();
    setMenuOpen(false);
    window.history.pushState({}, '', path);
    window.dispatchEvent(new PopStateEvent('popstate'));
  };
  return (
    <header className="site-header">
      <a className="brand" href="/" aria-label="Weddingx home" onClick={(event) => navigate(event, '/')}><span>W</span><b>Weddingx<small>WEDDING VENUE · LAHORE</small></b></a>
      <nav className={menuOpen ? 'open' : ''} aria-label="Primary navigation">
        {navItems.map(([label, href]) => {
          const active = (label === 'Home' && (route === '/' || route === '/venue/viva-la-vida'))
            || (label === 'Wedding Plans' && route === '/wedding-plans')
            || (label === 'Wedding Inspiration' && route === '/wedding-inspiration')
            || (label === 'Wedding Menus' && route === '/wedding-menus');
          return <a className={active ? 'active' : ''} href={href} key={label} onClick={(event) => navigate(event, href)}>{label}</a>;
        })}
      </nav>
      <button className="menu-btn" type="button" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? 'Close' : 'Menu'}</button>
    </header>
  );
}

function SectionTitle({ eyebrow, children }: { eyebrow?: string; children: React.ReactNode }) {
  return <div className="section-title">{eyebrow && <span>{eyebrow}</span>}<h2>{children}</h2></div>;
}

function CountUp({ to }: { to: number }) {
  const [value, setValue] = useState(0);
  const ref = React.useRef<HTMLElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    let frame = 0;
    let started = false;
    const animate = () => {
      const start = performance.now();
      const duration = 1400;
      const tick = (now: number) => {
        const progress = Math.min((now - start) / duration, 1);
        setValue(Math.round(to * (1 - Math.pow(1 - progress, 3))));
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started) {
        started = true;
        animate();
        observer.disconnect();
      }
    }, { threshold: 0.35 });
    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [to]);

  return <b ref={ref}>{value}+</b>;
}

function StoryDescription() {
  const ref = React.useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        element.classList.add('is-visible');
        observer.disconnect();
      }
    }, { threshold: 0.25 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return <p ref={ref} className="agency-story-description">Every celebration begins with a story. We listen, imagine and create a deeply personal experience for you and your guests.</p>;
}

const weddingServices = [
  {
    number: '01',
    title: 'Decor & Styling',
    copy: 'Every detail considered',
    description: 'Immersive florals, bespoke lighting and refined finishing touches shaped around your celebration.',
    image: '/images/wedding-03.jfif',
    accent: '#8a3132',
  },
  {
    number: '02',
    title: 'Vendor Management',
    copy: 'A trusted expert team',
    description: 'A carefully curated team, thoughtfully coordinated from the first fitting to the final farewell.',
    image: '/images/wedding-10.jfif',
    accent: '#9a8051',
  },
  {
    number: '03',
    title: 'Destination Weddings',
    copy: 'Celebrate anywhere',
    description: 'Seamless planning for intimate escapes and grand celebrations in Pakistan and beyond.',
    image: '/images/wedding-12.jfif',
    accent: '#315849',
  },
  {
    number: '04',
    title: 'Wedding Experiences',
    copy: 'Made uniquely yours',
    description: 'Personal rituals, meaningful details and unforgettable moments designed around your love story.',
    image: '/images/wedding-15.jfif',
    accent: '#a66f70',
  },
];

function LuxuryServiceCards({ linkPrefix = '#inquiry' }: { linkPrefix?: string }) {
  return (
    <div className="luxury-service-grid" aria-label="Wedding management services">
      {weddingServices.map((service, index) => (
        <motion.article
          className="luxury-service-card"
          key={service.title}
          style={{ '--card-accent': service.accent } as React.CSSProperties}
          initial={{ opacity: 0, y: 34 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.22 }}
          transition={{ duration: 0.72, delay: index * 0.11, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="luxury-service-image">
            <img src={service.image} alt="" loading="lazy" />
            <div className="luxury-service-image-shade" />
            <span className="luxury-service-number">{service.number}</span>
            <span className="luxury-service-ornament" aria-hidden="true">✦</span>
          </div>
          <div className="luxury-service-copy">
            <small>{service.copy}</small>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
            <a href={linkPrefix}>Learn more <span aria-hidden="true">→</span></a>
          </div>
        </motion.article>
      ))}
    </div>
  );
}

const testimonials = [
  { name:'Sarah & Ahmed', function:'Baraat Celebration', location:'Lahore', rating:'5.0', quote:'Every detail was thoughtfully arranged, and our wedding celebration turned out more beautiful than we had imagined. The entire experience was wonderful.', image:'/images/wedding-05.jfif' },
  { name:'Ayesha & Hamza', function:'Walima Celebration', location:'Lahore', rating:'5.0', quote:'The decor, food arrangements, and overall atmosphere were absolutely beautiful. Our families and guests had an unforgettable experience.', image:'/images/wedding-06.jfif' },
  { name:'Fatima & Usman', function:'Mehndi Celebration', location:'Lahore', rating:'5.0', quote:'Our Mehndi was everything we had hoped for. The traditional arrangements, vibrant decorations, and attention to detail made it truly special.', image:'/images/wedding-04.jfif' },
  { name:'Maham & Bilal', function:'Wedding Reception', location:'Lahore', rating:'5.0', quote:'The celebration felt calm, personal and beautifully considered. Every family moment was handled with warmth and genuine care.', image:'/images/wedding-10.jfif' },
];

function ClientTestimonials() {
  return (
    <section className="client-testimonials" id="testimonials">
      <div className="client-testimonials-heading">
        <div><small>CLIENT TESTIMONIALS</small><h2>A Love Story,<br /><em>Beautifully Celebrated</em></h2></div>
        <p>Every celebration leaves behind beautiful memories. Discover the experiences and heartfelt words of families who trusted us with their most special moments.</p>
      </div>
      <div className="testimonial-note"><span>Design preview</span><p>Sample placeholder testimonials. Replace with verified client feedback before publishing.</p></div>
      <div className="testimonial-marquee" aria-label="Client testimonials">
        <div className="testimonial-marquee-track">
          {[0,1].map(copy => (
            <div className="testimonial-marquee-group" key={copy} aria-hidden={copy === 1 ? true : undefined}>
              {testimonials.map(testimonial => (
                <motion.article key={`${copy}-${testimonial.name}`} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.2}} transition={{duration:.72}}>
                  <div className="testimonial-image"><img src={testimonial.image} alt="" loading="lazy" /><span aria-hidden="true">“</span></div>
                  <div className="testimonial-copy"><div className="testimonial-rating"><span aria-label="5 out of 5 stars">★★★★★</span><b>{testimonial.rating} / 5</b></div><blockquote>“{testimonial.quote}”</blockquote><div className="testimonial-client"><h3>{testimonial.name}</h3><p>{testimonial.function} · {testimonial.location}</p></div></div>
                </motion.article>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="testimonial-cta">
        <div><small>BEGIN YOUR STORY</small><h3>Your Celebration Could Be Our Next Beautiful Story</h3></div>
        <div><p>Let us help you create a wedding celebration worth remembering.</p><a href="/wedding-plans" onClick={(event) => { event.preventDefault(); window.history.pushState({}, '', '/wedding-plans'); window.dispatchEvent(new PopStateEvent('popstate')); }}>Plan Your Wedding <span>↗</span></a></div>
      </div>
    </section>
  );
}

function VenueDetail() {
  const [guests, setGuests] = useState(550);
  const [duration, setDuration] = useState(5);
  const [diesel, setDiesel] = useState(8000);
  const [acSurcharge, setAcSurcharge] = useState(25000);
  const [tax, setTax] = useState(12000);
  const [space, setSpace] = useState('Whole venue');
  const [date, setDate] = useState('');
  const [availability, setAvailability] = useState('');
  const [selectedMenu, setSelectedMenu] = useState('');
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [newsletter, setNewsletter] = useState({ email: '', status: '' });
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const calculatorTotal = diesel * duration + acSurcharge + tax;

  useEffect(() => {
    if (lightbox === null) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
      if (e.key === 'ArrowRight') setLightbox((i) => i === null ? null : (i + 1) % gallery.length);
      if (e.key === 'ArrowLeft') setLightbox((i) => i === null ? null : (i - 1 + gallery.length) % gallery.length);
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [lightbox]);

  useEffect(() => {
    const targets = document.querySelectorAll(
      '.agency-page section:not(.agency-hero) > :is(h1,h2,h3,p,a,small,blockquote), .agency-gallery-grid img, .agency-real-grid img, .agency-inspiration-row article, .agency-feature-row article'
    );
    targets.forEach((target, index) => {
      target.classList.add('agency-scroll-reveal');
      target.style.setProperty('--agency-reveal-delay', `${Math.min(index % 5, 4) * 90}ms`);
    });
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('agency-scroll-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.16, rootMargin: '0px 0px -8% 0px' });
    targets.forEach((target) => observer.observe(target));
    return () => {
      observer.disconnect();
    };
  }, []);

  const checkAvailability = () => setAvailability(date ? 'Live availability is not connected. Please contact the venue to confirm this date.' : 'Please select a date first.');

  return (
    <main className="agency-page">
      <section className="agency-hero">
        <video className="agency-hero-video" autoPlay muted loop playsInline>
          <source src="/videos/gemini_generated_video_54a2c91b.mp4" type="video/mp4" />
        </video>
        <div className="agency-hero-overlay" />
        <div className="agency-nav">
          <a className="agency-brand" href="/" aria-label="Weddingx home" onClick={(event) => { event.preventDefault(); window.history.pushState({}, '', '/'); window.dispatchEvent(new PopStateEvent('popstate')); }}><span>W</span><b>Weddingx<small>WEDDING VENUE · LAHORE</small></b></a>
          <nav aria-label="Homepage navigation">
            {[['Home','/'],['Wedding Plans','/wedding-plans'],['Wedding Inspiration','/wedding-inspiration'],['Wedding Menus','/wedding-menus']].map(([label,href]) => (
              <a href={href} key={label} onClick={(event) => { event.preventDefault(); window.history.pushState({}, '', href); window.dispatchEvent(new PopStateEvent('popstate')); }}>{label}</a>
            ))}
          </nav>
        </div>
        <div className="agency-hero-grid">
          <div className="agency-hero-copy">
            <small>EXPERIENCES · DESIGN · CELEBRATIONS</small>
            <h1 className="agency-morph-title" aria-label="Wedding Management">
              <span className="agency-morph-shape" aria-hidden="true" />
              <span className="agency-morph-line agency-morph-line-one">WEDDING</span>
              <span className="agency-morph-line agency-morph-line-two">MANAGEMENT</span>
            </h1>
            <p>Timeless celebrations, thoughtfully planned by our wedding specialists.</p><a href="#inquiry">Plan your wedding <span>↗</span></a>
          </div>
        </div>
      </section>

      <section className="agency-services" id="services">
        <div className="luxury-services-shell">
          <header className="luxury-services-header">
            <div>
              <small className="luxury-services-eyebrow"><span />The art of celebration</small>
              <h2>Full-Service Wedding <em>Management</em></h2>
            </div>
            <p>From the first inspired detail to the final graceful farewell, every element is curated, coordinated and delivered with quiet precision.</p>
          </header>
          <LuxuryServiceCards />
        </div>
      </section>

      <section className="agency-story" id="story">
        <div className="agency-story-title"><h2>Your Love Story, Our Passion</h2></div>
        <div className="agency-story-media">
          <div className="agency-story-video-wrap">
            <video className="agency-story-video" autoPlay muted loop playsInline preload="metadata" onLoadedMetadata={(e) => { e.currentTarget.playbackRate = 0.75; }}>
              <source src="/videos/story.mp4" type="video/mp4" />
            </video>
            <div className="agency-story-video-shade" />
            <StoryDescription />
          </div>
        </div>
        <div className="agency-story-stats"><div><CountUp to={250} /><span>Elite weddings</span></div><div><CountUp to={50} /><span>Venue partners</span></div><div><CountUp to={120} /><span>Annual guests</span></div><div><CountUp to={520} /><span>Happy couples</span></div></div>
      </section>

      <section className="agency-real">
        <div className="agency-real-copy">
          <small>Our wedding journal</small>
          <h2>Real Weddings,<br /><em>Real Magic</em></h2>
          <p>Explore intimate moments and joyful celebrations from weddings we have created.</p>
        </div>
        <div className="agency-real-grid">
          <motion.button
            className="agency-real-featured"
            onClick={() => setLightbox(4)}
            whileHover={{ y: -4 }}
            aria-label="Open Real Weddings featured photograph"
          >
            <img src="/images/wedding-05.jfif" alt="Wedding couple" loading="lazy" />
            <span className="agency-real-image-shade" />
            <span className="agency-real-caption"><small>01 · Featured moment</small><b>Joyful beginnings</b></span>
          </motion.button>
          <motion.button className="agency-real-secondary" onClick={() => setLightbox(5)} whileHover={{ y: -4 }} aria-label="Open wedding ceremony photograph">
            <img src="/images/wedding-06.jfif" alt="Wedding ceremony" loading="lazy" />
            <span className="agency-real-image-shade" />
            <span className="agency-real-caption"><small>02 · Ceremony</small><b>The vows</b></span>
          </motion.button>
          <motion.button className="agency-real-detail" onClick={() => setLightbox(6)} whileHover={{ y: -4 }} aria-label="Open wedding celebration photograph">
            <img src="/images/wedding-07.jfif" alt="Wedding moment" loading="lazy" />
            <span className="agency-real-image-shade" />
            <span className="agency-real-caption"><small>03 · Celebration</small><b>A moment to remember</b></span>
          </motion.button>
        </div>
      </section>

      <section className="agency-gallery" id="gallery">
        <div className="agency-gallery-title">
          <span className="agency-gallery-rule" aria-hidden="true" />
          <small>Curated celebrations · Volume I</small>
          <h2>Fascinating <em>Moments</em></h2>
        </div>
        <div className="agency-editorial-gallery">
          {[
            { photo: gallery[0], index: 0, className: 'agency-editorial-main', label: '01 / The celebration' },
            { photo: gallery[3], index: 3, className: 'agency-editorial-portrait', label: '02 / Sacred details' },
            { photo: gallery[6], index: 6, className: 'agency-editorial-landscape', label: '03 / Grand assembly' },
            { photo: gallery[9], index: 9, className: 'agency-editorial-detail', label: '04 / The setting' },
            { photo: gallery[11], index: 11, className: 'agency-editorial-small', label: '05 / Quiet magic' },
          ].map((item, position) => (
            <motion.button
              className={`agency-editorial-frame ${item.className}`}
              onClick={() => setLightbox(item.index)}
              key={item.photo.id}
              aria-label={`Open ${item.photo.title}`}
              initial={{ opacity: 0, y: 40, clipPath: 'inset(12% 8% 12% 8%)' }}
              whileInView={{ opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0%)' }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{ duration: 0.9, delay: position * 0.1, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -8, rotateY: position % 2 === 0 ? -2 : 2, scale: 1.012 }}
            >
              <img src={item.photo.src} alt={item.photo.title} loading="lazy" />
              <span className="agency-editorial-label"><i>{item.label}</i><b>View photograph ↗</b></span>
            </motion.button>
          ))}
          <span className="agency-editorial-monogram" aria-hidden="true">V</span>
          <span className="agency-editorial-year" aria-hidden="true">EST. · 2026</span>
        </div>
      </section>

      <ClientTestimonials />
      <div className="venue-detail-legacy">
      <section className="venue-hero">
        <div className="hero-media">
          <video
            className="hero-video"
            autoPlay
            muted
            loop
            playsInline
          >
            <source src="/videos/hero.mp4" type="video/mp4" />
          </video>
          <div className="hero-shade" />
        </div>
        <div className="hero-content">
          <div className="hero-kicker">Saddar · The Garden Venue · Est. Lahore</div>
          <h1>Celebrate under <em>the Lahore sky</em></h1>
          <p>A contemporary Pakistani wedding venue for intimate ceremonies and grand celebrations, from first coffee to the final dance.</p>
        </div>
        <div className="hero-booking-bar">
          <div><small>Wedding date</small><strong>Choose a date</strong></div>
          <div><small>Guests</small><strong>100–1000 guests</strong></div>
          <div><small>Ceremony</small><strong>Viva la Vida</strong></div>
          <a href="#availability">Check date <span>→</span></a>
        </div>
      </section>

      <section className="venue-shell quick-info">
        <div className="info-card"><span>Starting price</span><strong>Rs 2,000 per head</strong><p>From · 100 minimum guests</p></div>
        <div className="info-card"><span>Capacity</span><strong>100–1000 guests</strong><p>Flexible event spaces</p></div>
        <div className="info-card"><span>Parking</span><strong>300-car parking</strong><p>Garrison Golf &amp; Country Club</p></div>
        <div className="info-card"><span>Price confirmed</span><strong>18 Dec 2026</strong><p>Total moves with guest count</p></div>
      </section>

      <section className="venue-shell info-grid" aria-label="Venue information">
        {[
          ['Price basis', 'From Rs 2,000 per head.', 'Your total moves with guest count.'],
          ['Capacity', '100–1000 guests.', 'Flexible intimate and grand setups.'],
          ['Your date', 'Date selection.', 'Check availability.'],
          ['Food', 'Menus from Rs 2,000 per head.', 'Charged on top of the venue.'],
          ['Event timings', 'Events close by 10 PM.', 'Provincial legal requirement, not a house rule.'],
        ].map(([title, lead, copy]) => <article className="dimension-card" key={title}><small>{title}</small><h3>{lead}</h3><p>{copy}</p></article>)}
        <a className="dimension-card action-card" href="#availability">Prominent availability checking action →</a>
      </section>

      <section className="wedding-management">
        <div className="wedding-management-inner">
          <div className="wedding-management-heading">
            <h2>Full-Service Wedding<br />Management</h2>
            <p>One considered vision, beautifully orchestrated from beginning to end.</p>
          </div>
          <div className="management-carousel" aria-label="Wedding management services">
            <LuxuryServiceCards linkPrefix="#venue-inquiry" />
          </div>
        </div>
      </section>

      <section className="venue-shell about-grid">
        <div><SectionTitle eyebrow="Venue story">About Viva la Vida</SectionTitle><p>Viva la Vida offers a chic and contemporary venue for weddings and special occasions, located in a prime area. The venue is designed to provide a modern and elegant atmosphere, perfect for both intimate gatherings and grand celebrations. With flexible event spaces, Viva la Vida packages can be customized to suit your event style, from traditional weddings to modern parties. The Viva la Vida rates are designed to offer excellent value while maintaining high-quality service. The experienced staff ensures seamless event management and coordination, allowing you to enjoy every moment. To inquire about availability or Viva la Vida contact details, get in touch directly via their website. This venue guarantees an unforgettable experience, offering both elegance and modern appeal.</p></div>
        <aside className="amenities"><h3>Amenities included</h3>{['Bridal Room','Washroom','DJ','Guest Sitting Area','Generator Backup','No GST charged','AC and Heating charges included'].map(x => <span key={x}>✓ {x}</span>)}</aside>
      </section>

      <section className="venue-shell included">
        <SectionTitle eyebrow="Venue essentials">What's Included</SectionTitle>
        <div className="included-item">Air conditioning</div>
      </section>

      <section className="venue-shell policy-grid">
        <SectionTitle eyebrow="Before you confirm">Booking and Cancellation Terms</SectionTitle>
        <article><h3>Cancellation: Partially Refundable</h3><ul><li>50% back 35 or more days before the event.</li><li>25% back 15 to 34 days before the event.</li><li>No refund 14 days or fewer before the event.</li></ul></article>
        <article className="advance"><small>Deposit to confirm date</small><strong>50% booking advance</strong></article>
      </section>

      <section className="venue-shell calculator">
        <SectionTitle eyebrow="Transparent estimate">Marquee Hidden Charges &amp; AC Cost</SectionTitle>
        <p>Calculate generator diesel fuel, AC surcharge &amp; PRA/SRB tax estimates for Viva la Vida with our Marquee Cost Calculator.</p>
        <div className="calc-layout">
          <div className="calc-fields">
            <label>Number of guests<input type="number" value={guests} onChange={e => setGuests(Math.max(100, Number(e.target.value)))} /></label>
            <label>Event duration (hours)<input type="number" value={duration} onChange={e => setDuration(Math.max(1, Number(e.target.value)))} /></label>
            <label>Generator diesel estimate (per hour)<input type="number" value={diesel} onChange={e => setDiesel(Number(e.target.value))} /></label>
            <label>AC surcharge<input type="number" value={acSurcharge} onChange={e => setAcSurcharge(Number(e.target.value))} /></label>
            <label>PRA/SRB tax estimates<input type="number" value={tax} onChange={e => setTax(Number(e.target.value))} /></label>
          </div>
          <div className="calc-result"><small>Estimated breakdown</small><div><span>Diesel estimate</span><b>{formatRs(diesel * duration)}</b></div><div><span>AC surcharge</span><b>{formatRs(acSurcharge)}</b></div><div><span>PRA/SRB estimate</span><b>{formatRs(tax)}</b></div><hr/><strong>{formatRs(calculatorTotal)}</strong><p>Estimates only — not confirmed vendor charges.</p></div>
        </div>
      </section>

      <AnimatePresence>{lightbox !== null && (
        <motion.div className="lightbox" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <button className="close" onClick={() => setLightbox(null)} aria-label="Close"><X /></button>
          <button className="prev" onClick={() => setLightbox((lightbox - 1 + gallery.length) % gallery.length)} aria-label="Previous"><ChevronLeft /></button>
          <motion.figure key={gallery[lightbox].id} initial={{ opacity: 0, scale: .96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}>
            <img src={gallery[lightbox].src} alt={gallery[lightbox].title} />
            <figcaption><small>Wedding collection</small><b>{gallery[lightbox].title}</b></figcaption>
          </motion.figure>
          <span className="lightbox-counter">{String(lightbox + 1).padStart(2, '0')} <i>/</i> {String(gallery.length).padStart(2, '0')}</span>
          <button className="next" onClick={() => setLightbox((lightbox + 1) % gallery.length)} aria-label="Next"><ChevronRight /></button>
        </motion.div>
      )}</AnimatePresence>

      <section className="venue-shell spaces">
        <SectionTitle eyebrow="Showing prices for">Choose a venue space</SectionTitle>
        <div className="space-tabs">{['Whole venue','Garrison Hall 1','Garrison Hall 2'].map(x => <button className={space === x ? 'active' : ''} onClick={() => setSpace(x)} key={x}>{x}</button>)}</div>
        <p>{space === 'Garrison Hall 1' ? 'Garrison Hall 1 Setup / Charges — Rs 35,000 per event.' : space === 'Garrison Hall 2' ? 'Garrison Hall 2 pricing will be confirmed directly with the venue.' : 'Whole venue pricing depends on guest count and final event configuration.'}</p>
      </section>

      <section className="venue-shell packages">
        <SectionTitle eyebrow="1 package">Packages</SectionTitle>
        <article className="package-card"><div><small>Garrison Hall 1 Setup / Charges</small><h3>Rs 35,000 <span>per event</span></h3></div><div><p>Food charged separately.</p><p>Hall rent PKR 35,000.</p><p>Minimum guests to waive charges: 300.</p></div><p className="package-note">Custom hall, décor, and seating configurations are finalized with your final guest count prior to event lock.</p></article>
      </section>

      <section className="venue-shell menus">
        <SectionTitle eyebrow="Per-head catering">Menus</SectionTitle><p className="lead">Per-head catering, charged on your final guest count.</p>
        <div className="menu-grid">{menus.map(menu => <article className={selectedMenu === menu.name ? 'selected' : ''} key={menu.name}><div className="menu-head"><div><small>{menu.name}</small><h3>{formatRs(menu.price)}</h3><span>per head</span></div><b>{menu.dishes.length} dishes</b></div><ol>{menu.dishes.map(dish => <li key={dish}>{dish}</li>)}</ol><button onClick={() => setSelectedMenu(menu.name)}>{selectedMenu === menu.name ? 'Selected' : 'Select menu'}</button></article>)}</div>
      </section>

      <section id="availability" className="venue-shell availability">
        <SectionTitle eyebrow="Date and hall check">Choose your space</SectionTitle>
        <p>Pick a date to see which halls, floors and partitions are free.</p>
        <div className="availability-box"><label>Date<input type="date" value={date} onChange={e => setDate(e.target.value)} /></label><label>Hall<select defaultValue="Garrison Hall 1"><option>Whole venue</option><option>Garrison Hall 1</option><option>Garrison Hall 2</option></select></label><button onClick={checkAvailability}>Check availability</button></div>
        {availability && <div className="availability-status" role="status">{availability}</div>}
      </section>

      <section className="venue-shell guide">
        <SectionTitle eyebrow="Wedding venue guide — Lahore">Booking a wedding venue in Lahore</SectionTitle>
        <p>Choosing the right wedding venue in Lahore sets the tone for your entire barat or walima, from guest capacity to parking and catering rules. Booking early matters most during the October–March peak season, when the best halls, lawns and marquees in Lahore fill up months in advance.</p>
      </section>

      <section className="venue-shell guidelines">
        <SectionTitle eyebrow="Important guidelines">Important Guidelines for Lahore Weddings</SectionTitle>
        <div className="guideline-grid">
          {[
            ['Closing Curfew & Timings', 'Venues in Lahore adhere strictly to official 10:00 PM closing laws. Schedule stage entries and dinner buffet early to ensure a relaxed celebration.'],
            ['Generator & AC Backup', 'Confirm diesel generator fuel arrangements (typically PKR 6,000–12,000/hr) and ensure seamless AC load capacity throughout the function.'],
            ['One-Dish Rule Compliance', 'Verify that your menu complies with provincial One-Dish standards (1 meat item + 1 sweet) to avoid municipal inspection penalties.'],
            ['Dedicated Booking Manager', 'Need immediate help booking Viva la Vida? Call our concierge desk directly at 0327-4811220 for instant date checks.'],
          ].map(([title, copy]) => <article key={title}><Clock3 /><h3>{title}</h3><p>{copy}</p></article>)}
        </div>
      </section>

      <section className="venue-shell ask">
        <SectionTitle eyebrow="Before you book">What to ask Viva la Vida</SectionTitle>
        <ol>{[
          'Confirm the seated guest capacity and whether the price is per-event or has a per-head minimum, so a 400-guest walima isn’t squeezed into a 250-seat hall.',
          'Ask whether outside catering and decorators are allowed or if the venue is exclusive, since many Lahore venues charge extra or forbid bringing your own vendors.',
          'Check the load-shedding plan: is there an on-site generator with enough backup to run AC and lights through the full function without interruption?',
          'Get the advance, the cancellation and date-change policy, the booking timings (single function vs. full-day), and any rules on dhol, music volume or closing time in writing.',
        ].map(q => <li key={q}>{q}</li>)}</ol>
      </section>

      <section className="venue-shell faq">
        <SectionTitle eyebrow="Common questions">Frequently Asked Questions</SectionTitle>
        {faqs.map(([q,a], i) => <article key={q} className={openFaq === i ? 'open' : ''}><button onClick={() => setOpenFaq(openFaq === i ? null : i)}><span>{q}</span><ChevronDown /></button>{openFaq === i && <p>{a}</p>}</article>)}
        <a href="#/guides">Planning ahead? How to Choose a Wedding Venue in Pakistan →</a>
      </section>

      <section className="venue-shell related">
        <div className="section-heading-row"><SectionTitle>More wedding venues in Lahore</SectionTitle></div>
        <div className="venue-cards">{['Le Grand Chalet Marquee','Fancy Marquee','Zayan Events Complex','Delights Avenue Marquee'].map(name => <a href="#/venues" key={name}><div><img src="/images/wedding-07.jfif" alt="" loading="lazy" /></div><h3>{name}</h3><p>Lahore</p></a>)}</div>
      </section>

      <section className="venue-shell vendors">
        <SectionTitle>Other wedding vendors in Lahore</SectionTitle>
        <div>{['Wedding Photographers','Wedding Planners','Caterers','Wedding Decorators','Mehndi Artists','Bridal Makeup Artists'].map(v => <a href="#/vendors" key={v}>{v} →</a>)}</div>
      </section>

      <section className="newsletter">
        <div><SectionTitle>The Bridal Letter</SectionTitle><p>Stories, vendor edits, and real shaadi inspiration — once a week.</p><p>Hand-curated by our team. No spam, ever — just thoughtful wedding planning notes.</p></div>
        <form onSubmit={e => { e.preventDefault(); const email = newsletter.email.trim(); setNewsletter({ email, status: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? 'Subscribed successfully.' : 'Please enter a valid email address.' }); }}>
          <input type="email" value={newsletter.email} onChange={e => setNewsletter({ email: e.target.value, status: '' })} placeholder="Email address" aria-label="Email address" />
          <button>Subscribe</button>
          {newsletter.status && <p className={newsletter.status.startsWith('Please') ? 'error' : 'success'}>{newsletter.status}</p>}
        </form>
      </section>
      </div>
    </main>
  );
}

function WeddingPlansPage() {
  const services = [
    ['Wedding Design','9,000','/images/wedding-03.jfif','A complete visual language shaped through florals, lighting, colour and refined finishing details.'],
    ['Photography','8,000','/images/wedding-11.jfif','Editorial and documentary coverage that preserves atmosphere, emotion and quiet gestures.'],
    ['Catering','12,000','/images/wedding-08.jfif','Thoughtfully composed menus and gracious service experiences for intimate and grand celebrations.'],
  ];
  return (
    <main className="luxury-page plans-page">
      <section className="plans-hero"><img src="/images/wedding-10.jfif" alt="Elegant Pakistani wedding celebration" /><div className="plans-hero-shade" /><motion.div className="plans-hero-copy" initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:.9}}><small>THE WEDDING COLLECTION</small><h1>Celebrations,<br /><em>beautifully composed.</em></h1><p>Considered planning, exquisite design and gracious coordination for a celebration that feels entirely yours.</p><a href="#proposal">Request a proposal <span>↗</span></a></motion.div></section>
      <section className="plans-intro"><div><small>OUR APPROACH</small><h2>Every detail has<br />a reason to <em>be there.</em></h2></div><p>We bring visual clarity and calm to the wedding planning process, creating an experience that honours tradition while feeling distinctly personal.</p></section>
      <section className="plans-services">{services.map(([name,price,image,detail],index)=><motion.article className="plans-service-card" key={name} initial={{opacity:0,y:36}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.25}} transition={{duration:.75,delay:index*.1}}><div className="plans-service-image"><img src={image} alt={name} loading="lazy" /><span>0{index+1}</span></div><div className="plans-service-copy"><small>Signature service</small><h3>{name}</h3><p>{detail}</p><div className="plans-price"><span>Starting from</span><b>Rs {price}</b></div></div></motion.article>)}</section>
      <section className="plans-process"><div className="plans-process-heading"><small>THE EXPERIENCE</small><h2>From first conversation<br />to final farewell.</h2></div><div className="plans-process-grid">{[['01','Listen','Your story, priorities and traditions guide every decision.'],['02','Envision','We shape a clear concept with style, rhythm and atmosphere.'],['03','Create','Your celebration is thoughtfully managed and beautifully delivered.']].map(([n,title,copy])=><article key={n}><b>{n}</b><h3>{title}</h3><p>{copy}</p></article>)}</div></section>
      <section className="plans-proposal" id="proposal"><div className="plans-proposal-copy"><small>A PERSONAL BEGINNING</small><h2>Tell us what you<br />are imagining.</h2><p>Share the celebrations you have in mind. Our team will prepare a thoughtful, tailored proposal.</p></div><form className="plans-proposal-form" onSubmit={event=>event.preventDefault()}><label>Full name<input required placeholder="Your name" /></label><label>Email address<input required type="email" placeholder="you@example.com" /></label><label>Phone number<input required type="tel" placeholder="+92" /></label><label>Celebration date<input type="date" /></label><label className="plans-form-wide">Services of interest<select defaultValue=""><option value="" disabled>Select services</option><option>Wedding Design</option><option>Photography</option><option>Catering</option><option>Full wedding planning</option></select></label><label className="plans-form-wide">Tell us about your celebration<textarea rows={5} placeholder="Guest count, venue, traditions and the feeling you want to create..." /></label><button className="plans-form-wide" type="submit">Request a proposal <span>↗</span></button></form></section>
    </main>
  );
}

function WeddingInspirationPage() {
  const categories = ['All Stories','Wedding Planning','Bridal Inspiration','Wedding Decor','Mehndi Ideas','Baraat Celebrations','Wedding Photography','Wedding Trends'];
  const [activeCategory,setActiveCategory] = useState(categories[0]);
  const articles = [
    ['Wedding Planning','wedding-11.jfif','How to plan an unforgettable celebration','A graceful, practical guide to keeping every decision connected to the spirit of your wedding.'],
    ['Bridal Inspiration','wedding-14.jfif','How to choose your wedding look','Traditional craft, modern silhouettes and the details that make a bridal portrait timeless.'],
    ['Wedding Decor','wedding-13.jfif','Creating meaningful moments','How flowers, lighting and place-making turn a gathering into a layered experience.'],
    ['Mehndi Ideas','wedding-04.jfif','A modern Mehndi with soulful detail','Colour stories and intimate traditions for a joyful, personal family evening.'],
    ['Baraat Celebrations','wedding-09.jfif','The art of a grand Baraat arrival','Orchestration, atmosphere and thoughtful pauses for a memorable entrance.'],
    ['Wedding Photography','wedding-12.jfif','Portraits that feel like your story','Natural poses, beautiful light and authentic celebration moments.'],
  ];
  const visible = activeCategory === 'All Stories' ? articles : articles.filter(article=>article[0]===activeCategory);
  return (
    <main className="luxury-page inspiration-page">
      <section className="inspiration-hero"><img src="/images/wedding-05.jfif" alt="Pakistani wedding celebration" /><div className="inspiration-hero-shade" /><motion.div className="inspiration-hero-copy" initial={{opacity:0,y:28}} animate={{opacity:1,y:0}} transition={{duration:.95}}><small>THE WEDDING JOURNAL</small><h1>Wisdom &<br /><em>Inspiration</em></h1><p>Stories, thoughtful guidance and beautifully observed moments for celebrations rooted in heritage and shaped by you.</p></motion.div></section>
      <section className="inspiration-editorial"><div className="inspiration-editorial-heading"><div><small>EDITOR'S NOTE</small><h2>Ideas for a celebration<br />with feeling.</h2></div><p>Our journal explores the art of Pakistani weddings: from the first Mehndi detail to the final Walima toast.</p></div><div className="inspiration-filters">{categories.map(category=><button type="button" className={activeCategory===category?'active':''} onClick={()=>setActiveCategory(category)} key={category}>{category}</button>)}</div><motion.div className="inspiration-grid" layout><AnimatePresence mode="popLayout">{visible.map(([category,image,title,copy])=><motion.article layout key={title} className={title === 'Portraits that feel like your story' ? 'inspiration-card-right-image' : undefined} initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} exit={{opacity:0,scale:.96}}><div className="inspiration-card-image"><img src={`/images/${image}`} alt={title} loading="lazy" /></div><div className="inspiration-card-copy"><small>{category}</small><h3>{title}</h3><p>{copy}</p><a href="/wedding-inspiration">Read story <span>→</span></a></div></motion.article>)}</AnimatePresence></motion.div></section>
    </main>
  );
}

function WeddingMenusPage() {
  const packages = [
    ['Traditional Delight','Essential',1500,2000,['1 Welcome Drink','2 Starters','1 Rice Dish','1 Main Course','1 Bread Selection','Raita and Salad','1 Dessert'],'/images/wedding-02.jfif'],
    ['Royal Shaadi Feast','Popular',2000,3000,['2 Welcome Drinks','3 Starters','1 BBQ Selection','2 Rice Dishes','2 Main Courses','2 Bread Selections','Raita and Salad','2 Desserts'],'/images/wedding-07.jfif'],
    ['Mughal Grand Feast','',3000,4500,['2 Welcome Drinks','4 Starters','2 BBQ Selections','2 Rice Dishes','3 Main Courses','Premium Bread Selection','Live Food Station','3 Desserts','Traditional Tea'],'/images/wedding-10.jfif'],
    ['Royal Signature Experience','Signature',4500,6500,['Premium Welcome Drinks','5 Premium Starters','Extensive BBQ Selection','Premium Rice Selection','3–4 Premium Main Courses','Multiple Live Cooking Stations','Premium Bread Selection','Traditional Pakistani Desserts','International Dessert Selection'],'/images/wedding-12.jfif'],
  ];
  const [guests,setGuests] = useState(300);
  const [packageIndex,setPackageIndex] = useState(1);
  const [category,setCategory] = useState('Welcome & Starters');
  const [selected,setSelected] = useState<string[]>([]);
  const dishes = [
    ['Welcome & Starters','Chicken Malai Boti','Creamy, delicately spiced grilled chicken','/images/wedding-08.jfif'],
    ['Welcome & Starters','Chicken Tikka','Charred masala chicken with mint and onion','/images/wedding-09.jfif'],
    ['Welcome & Starters','Beef Seekh Kabab','Succulent hand-minced beef, smoky from the grill','/images/wedding-11.jfif'],
    ['Traditional Pakistani','Chicken Biryani','Fragrant basmati rice layered with spiced chicken','/images/wedding-02.jfif'],
    ['Traditional Pakistani','Chicken Karahi','Tomato, ginger and green chilli in a handi-style curry','/images/wedding-07.jfif'],
    ['Traditional Pakistani','Beef Nihari','Slow-cooked beef, deeply aromatic','/images/wedding-10.jfif'],
    ['BBQ & Live Stations','Malai Boti','Tender chicken in cream, yoghurt and cardamom','/images/wedding-11.jfif'],
    ['BBQ & Live Stations','Chapli Kabab','Spiced Peshawari beef kebab','/images/wedding-12.jfif'],
    ['Breads & Accompaniments','Roghni Naan','Sesame-topped naan, soft from the tandoor','/images/wedding-10.jfif'],
    ['Desserts & Sweets','Gulab Jamun','Soft milk dumplings in cardamom syrup','/images/wedding-04.jfif'],
    ['Beverages','Traditional Lassi','Creamy chilled yoghurt served sweet or salted','/images/wedding-05.jfif'],
  ];
  const categories = ['Welcome & Starters','Traditional Pakistani','BBQ & Live Stations','Breads & Accompaniments','Desserts & Sweets','Beverages'];
  const selectedPackage = packages[packageIndex] as (string|number|(string[]))[];
  const low = Number(selectedPackage[2]);
  const high = Number(selectedPackage[3]);
  const format = (n:number) => `Rs. ${n.toLocaleString('en-PK')}`;
  const toggle = (name:string) => setSelected(current=>current.includes(name)?current.filter(item=>item!==name):[...current,name]);
  const submit = (event:React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name=String(form.get('name')||'').trim();
    const phone=String(form.get('phone')||'').trim();
    const email=String(form.get('email')||'').trim();
    if(!name||!phone||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){ alert('Please complete your name, contact number and a valid email address.'); return; }
    const body=encodeURIComponent([`Name: ${name}`,`Contact: ${phone}`,`Email: ${email}`,`Function: ${form.get('function')}`,`Wedding Date: ${form.get('date')}`,`Guests: ${guests}`,`Package: ${selectedPackage[0]}`,`Selected Dishes: ${selected.join(', ')||'None'}`,`Requirements: ${form.get('requirements')}`].join('\n'));
    window.location.href=`mailto:info@weddinx.com?subject=${encodeURIComponent(`Wedding catering inquiry for ${name}`)}&body=${body}`;
  };
  return (
    <main className="luxury-page menus-page">
      <section className="menus-hero"><img src="/images/wedding-07.jfif" alt="Luxurious Pakistani wedding dining" /><div className="menus-hero-shade" /><motion.div className="menus-hero-copy" initial={{opacity:0,y:28}} animate={{opacity:1,y:0}}><small>PAKISTANI WEDDING CATERING</small><h1>A Celebration<br /><em>of Flavours</em></h1><p>From timeless Pakistani traditions to extravagant wedding feasts, discover menus crafted to make every celebration unforgettable.</p><a href="#menu-categories">Explore Our Menus <span>↓</span></a></motion.div></section>
      <section className="menu-categories" id="menu-categories"><div className="menus-section-heading"><div><small>THE WEDDING TABLE</small><h2>Discover our <em>culinary collection</em></h2></div><p>Tradition, theatre and generous hospitality—composed into a menu that reflects your celebration.</p></div><div className="menu-category-tabs">{categories.map(item=><button type="button" className={category===item?'active':''} onClick={()=>setCategory(item)} key={item}>{item}</button>)}</div><motion.div className="menu-dish-grid" layout><AnimatePresence mode="popLayout">{dishes.filter(dish=>dish[0]===category).map(([cat,name,description,image])=><motion.article layout key={name} initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} exit={{opacity:0,scale:.96}}><div className="menu-dish-image"><img src={image} alt={name} loading="lazy" /><span>{cat}</span></div><div className="menu-dish-copy"><h3>{name}</h3><p>{description}</p><button type="button" className={selected.includes(name)?'selected':''} onClick={()=>toggle(name)}>{selected.includes(name)?'Selected ✓':'Add to my menu +'}</button></div></motion.article>)}</AnimatePresence></motion.div></section>
      <section className="menus-packages"><div className="menus-section-heading light"><div><small>CELEBRATION COLLECTION</small><h2>Wedding Menus for<br /><em>Every Celebration</em></h2></div><p>Illustrative estimated planning ranges, not guaranteed current catering quotations.</p></div><div className="menus-package-grid">{packages.map((item,index)=><motion.article className={index===1?'featured':''} key={String(item[0])} initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.2}}><div className="menus-package-image"><img src={String(item[5])} alt={String(item[0])} loading="lazy" /><span>0{index+1}</span>{item[1]&&<b>{String(item[1])}</b>}</div><div className="menus-package-copy"><h3>{String(item[0])}</h3><div className="menus-package-price">Estimated: <strong>{`Rs. ${Number(item[2]).toLocaleString('en-PK')}–${Number(item[3]).toLocaleString('en-PK')}${index===3?'+':''}`}</strong><span>per person</span></div><ul>{(item[4] as string[]).map(inclusion=><li key={inclusion}>{inclusion}</li>)}</ul><button type="button" onClick={()=>{setPackageIndex(index);document.getElementById('plan-feast')?.scrollIntoView({behavior:'smooth'})}}>Plan this menu <span>↗</span></button></div></motion.article>)}</div></section>
      <section className="menus-estimator" id="plan-feast"><div className="menus-estimator-heading"><small>FEAST PLANNER</small><h2>Plan Your <em>Wedding Feast</em></h2></div><div className="menus-estimator-layout"><div className="menus-estimator-controls"><label>Number of guests<b>{guests.toLocaleString('en-PK')}</b><input type="range" min="50" max="1000" step="50" value={guests} onChange={event=>setGuests(Number(event.target.value))} /></label><label>Preferred package<select value={packageIndex} onChange={event=>setPackageIndex(Number(event.target.value))}>{packages.map((item,index)=><option value={index} key={String(item[0])}>{String(item[0])}</option>)}</select></label></div><div className="menus-estimator-result"><small>Estimated catering range</small><b>{format(low*guests)}–{format(high*guests)}{packageIndex===3?'+':''}</b><div><span>{guests.toLocaleString('en-PK')} guests</span><i>×</i><span>{low.toLocaleString('en-PK')}–{high.toLocaleString('en-PK')} per person</span></div><p>Estimated planning range only. Final costs vary by menu, venue, service style and requirements.</p><a href="#catering-inquiry">Request a Custom Menu <span>↗</span></a></div></div></section>
      <section className="menus-events"><div className="menus-section-heading"><div><small>BY CELEBRATION</small><h2>Menus for every<br /><em>wedding function</em></h2></div><p>Distinct flavours and service styles for the most meaningful moments of the shaadi.</p></div><div className="menus-event-grid">{[['Mehndi','wedding-04.jfif',['Chaat','Dahi Bhallay','Chicken Tikka','Chicken Biryani','Fresh Parathas','Jalebi','Kulfi']],['Mayun','wedding-05.jfif',['Traditional snacks','Chana Chaat','Samosas','Chicken Pulao','Kheer','Traditional drinks']],['Baraat','wedding-10.jfif',['Welcome Drinks','BBQ Starters','Mutton Biryani','Chicken Qorma','Mutton Karahi','Naan','Raita','Shahi Tukray','Gulab Jamun']],['Walima','wedding-12.jfif',['Premium Starters','BBQ Selection','Chicken Biryani','Mutton Pulao','Premium Main Course','Elegant Dessert Selection','Beverages']]].map(([name,image,eventDishes],index)=><motion.article key={String(name)} initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.25}}><div><img src={`/images/${String(image)}`} alt={`${name} wedding menu`} loading="lazy" /><span>0{index+1}</span></div><h3>{String(name)} Menu</h3><ul>{(eventDishes as string[]).map(dish=><li key={dish}>{dish}</li>)}</ul></motion.article>)}</div></section>
      {selected.length>0&&<aside className="menus-selection-bar"><div><small>Your menu selection</small><b>{selected.length} dish{selected.length===1?'':'es'} selected</b></div><div className="menus-selection-list">{selected.map(dish=><button type="button" onClick={()=>toggle(dish)} key={dish}>{dish} ×</button>)}</div><a href="#catering-inquiry">Enquire <span>↗</span></a></aside>}
      <section className="menus-inquiry" id="catering-inquiry"><div className="menus-inquiry-copy"><small>CREATE YOUR FEAST</small><h2>Let's Create Your<br /><em>Perfect Wedding Feast</em></h2><p>Tell us about your celebration and preferred dishes. We will prepare a catering conversation around your guest count and wedding function.</p></div><form className="menus-inquiry-form" onSubmit={submit}><label>Full Name<input name="name" required /></label><label>Contact Number<input name="phone" required type="tel" /></label><label>Email Address<input name="email" required type="email" /></label><label>Wedding Function<select name="function" defaultValue=""><option value="" disabled>Select function</option><option>Mehndi</option><option>Mayun</option><option>Baraat</option><option>Walima</option></select></label><label>Wedding Date<input name="date" type="date" /></label><label>Expected Number of Guests<input name="guests" type="number" min="50" value={guests} onChange={event=>setGuests(Number(event.target.value)||50)} /></label><label className="menus-form-wide">Preferred Catering Package<select value={packageIndex} onChange={event=>setPackageIndex(Number(event.target.value))}>{packages.map((item,index)=><option value={index} key={String(item[0])}>{String(item[0])}</option>)}</select></label><label className="menus-form-wide">Selected Dishes<textarea rows={3} value={selected.join(', ')||'No dishes selected'} readOnly /></label><label className="menus-form-wide">Additional Requirements<textarea name="requirements" rows={4} /></label><button className="menus-form-wide" type="submit">Request My Wedding Menu <span>↗</span></button></form></section>
    </main>
  );
}

function GenericPage({ type }: { type: string }) {
  if (type === '/gallery' || type === 'gallery') {
    return null;
  }
  if (type === '/contact') {
    return <main className="generic-page utility-page"><div className="utility-hero"><span>Wedding Wala</span><h1>Contact</h1><p>Tell us how we can help with your venue search or wedding plans.</p></div><form className="utility-form" onSubmit={e => e.preventDefault()}><label>Name<input required /></label><label>Email<input type="email" required /></label><label>Message<textarea rows={5} required /></label><button type="submit">Send message</button></form></main>;
  }
  if (type === '/complaints') {
    return <main className="generic-page utility-page"><div className="utility-hero"><span>Wedding Wala</span><h1>Complaints</h1><p>Share an issue with a listing or service. Our team will review it and respond.</p></div><form className="utility-form" onSubmit={e => e.preventDefault()}><label>Name<input required /></label><label>Email<input type="email" required /></label><label>Complaint details<textarea rows={5} required /></label><button type="submit">Submit complaint</button></form></main>;
  }
  if (type === '/how-it-works') {
    return <main className="generic-page utility-page"><div className="utility-hero"><span>Wedding Wala</span><h1>How it works</h1><p>Find, compare and enquire about wedding venues in three simple steps.</p></div><div className="utility-steps">{[['1','Discover','Browse venues and shortlist spaces that suit your date, guest count and style.'],['2','Compare','Review capacity, locations, menus and estimated costs side by side.'],['3','Connect','Contact the venue directly and confirm availability and final terms.']].map(([n,title,copy]) => <article key={n}><b>{n}</b><h2>{title}</h2><p>{copy}</p></article>)}</div></main>;
  }
  const title = type === '/' ? 'Wedding venues' : type.replaceAll('-', ' ').replace(/^\//, '');
  return <main className="generic-page"><div><span>Weddingx</span><h1>{title.replace(/\b\w/g, c => c.toUpperCase())}</h1><p>Explore this area of Weddingx. Live listings and vendor information should be supplied or connected before publication.</p></div></main>;
}

function Footer() {
  const navigate=(event:React.MouseEvent<HTMLAnchorElement>,path:string)=>{event.preventDefault();window.history.pushState({},'',path);window.dispatchEvent(new PopStateEvent('popstate'))};
  return (
    <footer className="luxury-footer">
      <div className="luxury-footer-main"><div className="luxury-footer-brand"><h2>Weddingx</h2><p>Thoughtful celebrations, elegant spaces and warm Pakistani hospitality.</p></div><div><h3>Explore</h3><a href="/" onClick={e=>navigate(e,'/')}>Home</a><a href="/wedding-plans" onClick={e=>navigate(e,'/wedding-plans')}>Wedding Plans</a><a href="/wedding-inspiration" onClick={e=>navigate(e,'/wedding-inspiration')}>Wedding Inspiration</a><a href="/wedding-menus" onClick={e=>navigate(e,'/wedding-menus')}>Wedding Menus</a></div><div><h3>Visit</h3><p>Lahore, Pakistan</p><a href="tel:+923274811220">+92 327 4811220</a><a href="mailto:info@weddinx.com">info@weddinx.com</a></div><div><h3>Follow</h3><a href="/wedding-inspiration">Instagram</a><a href="/wedding-inspiration">Facebook</a><a href="/wedding-inspiration">Pinterest</a></div></div>
      <div className="luxury-footer-bottom"><span>© 2027 Weddingx. All rights reserved.</span><span>Wedding venue · Lahore</span></div>
    </footer>
  );
}

export default function App() {
  const [route, setRoute] = useState('/venue/viva-la-vida');
  useEffect(() => {
    const update = () => {
      const nextHash = window.location.hash.slice(1);
      const knownRoutes=['/wedding-plans','/wedding-inspiration','/wedding-menus'];
      let nextRoute='/venue/viva-la-vida';
      if (knownRoutes.includes(window.location.pathname)) nextRoute=window.location.pathname;
      else if (knownRoutes.includes(nextHash)) { nextRoute=nextHash; window.history.replaceState({},'',nextHash); }
      else if (nextHash === '/' || !nextHash) nextRoute='/venue/viva-la-vida';
      setRoute(nextRoute);
      window.scrollTo({top:0,behavior:'smooth'});
    };
    window.addEventListener('hashchange', update);
    window.addEventListener('popstate', update);
    update();
    return () => { window.removeEventListener('hashchange', update); window.removeEventListener('popstate', update); };
  }, []);
  const page = route === '/wedding-plans' ? <WeddingPlansPage /> : route === '/wedding-inspiration' ? <WeddingInspirationPage /> : route === '/wedding-menus' ? <WeddingMenusPage /> : route === '/venue/viva-la-vida' || route === '/' ? <VenueDetail /> : <GenericPage type={route} />;
  return <><Header route={route} />{page}<Footer /></>;
}
