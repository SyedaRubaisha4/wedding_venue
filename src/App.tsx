import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Building2, CalendarDays, ChevronDown, ChevronLeft, ChevronRight, Clock3, Heart,
  MapPin, Menu, Palette, Plane, Search, Share2, Sparkles, Users, X,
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

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <a className="brand" href="#/" aria-label="Viva la Vida home"><span>V</span><b>Viva la Vida<small>WEDDING VENUE · LAHORE</small></b></a>
      <nav className={open ? 'open' : ''}>
        <a href="#availability">The spaces</a><a href="#packages">Packages</a><a href="#menus">Menus</a><a href="#gallery">Gallery</a><a href="#availability">Dates</a>
      </nav>
      <div className="header-actions">
        <a className="outline-btn" href="#availability">Book a tour</a>
        <button className="menu-btn" onClick={() => setOpen(!open)} aria-label="Menu">{open ? <X /> : <Menu />}</button>
      </div>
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
          <source src="/videos/hero.mp4" type="video/mp4" />
        </video>
        <div className="agency-hero-overlay" />
        <div className="agency-nav"><a className="agency-brand" href="#/">Weddin<em>x</em></a></div>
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
        <div className="agency-section-head"><h2>Full-Service Wedding <span>Management</span></h2></div>
        <div className="agency-service-row">
          <div className="agency-service-track">
            {[0, 1].map((set) => (
              <div className="agency-service-set" key={set} aria-hidden={set === 1 ? true : undefined}>
                {[
            ['H', '💍', 'Venue Selection', 'Find the perfect setting', 'Explore spaces that reflect your celebration style.'],
            ['✦', '💐', 'Decor & Styling', 'Every detail considered', 'Thoughtful florals, colors and finishing touches.'],
            ['◇', '🤝', 'Vendor Management', 'A trusted expert team', 'We coordinate trusted professionals from start to finish.'],
            ['⌂', '✈️', 'Destination Weddings', 'Celebrate anywhere', 'Beautiful celebrations planned across memorable places.'],
            ['W', '🥂', 'Wedding Experiences', 'Made uniquely yours', 'Personal moments designed around your love story.'],
                ].map(([icon,emoji,title,copy,description]) => <article key={`${set}-${title}`}><div className="agency-service-card-head"><i><small>{emoji}</small>{icon}</i><h3>{title}</h3></div><p>{copy}<br />{description}</p><a href="#inquiry" tabIndex={set === 1 ? -1 : undefined}>Learn more ↗</a></article>)}
              </div>
            ))}
          </div>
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
        <div><small>FROM OUR JOURNAL</small><h2>Real Weddings,<br />Real Magic</h2><p>Explore intimate moments and joyful celebrations from weddings we have created.</p><a href="#gallery">Explore full gallery ↗</a></div>
        <div className="agency-real-grid"><img src="/images/wedding-05.jfif" alt="Wedding couple" /><img src="/images/wedding-06.jfif" alt="Wedding ceremony" /><img src="/images/wedding-07.jfif" alt="Wedding moment" /></div>
      </section>

      <section className="agency-gallery" id="gallery">
        <div className="agency-section-title"><h2>Fascinating Moments</h2><a href="#gallery">View all moments ↗</a></div>
        <div className="agency-gallery-grid">{gallery.slice(0,8).map(photo => <img src={photo.src} alt={photo.title} key={photo.id} />)}</div>
      </section>

      <section className="agency-testimonial">
        <div className="agency-testimonial-copy"><small>COUPLE STORIES</small><h2>Words from the<br />Heart</h2><blockquote>“Every detail felt effortless and beautifully ours.”</blockquote><p>Every moment was handled with care, creativity and genuine warmth.</p><b>Sarah &amp; Ayaan</b></div>
      </section>

      <section className="agency-features">
        <img src="/images/wedding-07.jfif" alt="Elegant wedding reception" />
        <div className="agency-feature-marquee">
          <div className="agency-feature-track">
            {[0,1].map(set => (
              <div className="agency-feature-set" key={set} aria-hidden={set === 1 ? true : undefined}>
                {[
                  ['01','Personal Wedding Planning','A thoughtful plan shaped around you'],
                  ['02','Budget Planning','Clear and considered investments'],
                  ['03','Coordination','Calm, seamless event delivery'],
                  ['04','Floral Experiences','Flowers that feel like art'],
                ].map(([n,title,copy]) => <article key={`${set}-${n}`}><div className="agency-feature-card-heading"><b>{n}</b><h3>{title}</h3></div><p>{copy}</p></article>)}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="agency-plans" id="plans">
        <div><small>TAILORED TO YOU</small><h2>Wedding Plans</h2>{[['Wedding design','Rs 9,000'],['Photography','Rs 8,000'],['Catering','Rs 12,000']].map(([name,price]) => <div className="agency-plan" key={name}><span>{name}</span><b>{price}</b></div>) }<a href="#inquiry">Ask for a proposal ↗</a></div>
        <img src="/images/wedding-10.jfif" alt="Wedding couple" />
      </section>

      <section className="agency-inspiration">
        <div className="agency-section-title"><h2>Wedding Wisdom <span>&amp;</span> Inspiration</h2></div>
        <div className="agency-inspiration-row">
          {[['wedding-11.jfif','Wedding planning','How to plan an unforgettable celebration'],['wedding-14.jfif','Style notes','How to choose your wedding look'],['wedding-13.jfif','Celebrations','Creating meaningful moments']].map(([img,title,copy]) => <article key={title}><img src={`/images/${img}`} alt={title} /><small>{title}</small><h3>{copy}</h3></article>)}
        </div>
        <div className="agency-inquiry" id="inquiry"><div><small>LET'S CREATE SOMETHING BEAUTIFUL</small><h2>Book a consultation with our team</h2></div><a href="mailto:info@weddinx.com">Make an inquiry <span>↗</span></a></div>
      </section>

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
            <div className="management-seal" aria-label="Luxury wedding services">
              <span>FULL SERVICE • ALL IN ONE •</span>
              <b>W</b>
            </div>
          </div>
          <div className="management-carousel" aria-label="Wedding management services">
            {[
              { title: 'Venue Selection', Icon: Building2 },
              { title: 'Decor & Styling', Icon: Palette },
              { title: 'Vendor Management', Icon: Users },
              { title: 'Destination Weddings', Icon: Plane, active: true },
              { title: 'Customized Wedding Experiences', Icon: Sparkles },
            ].map(({ title, Icon, active }) => (
              <article className={`management-card${active ? ' active' : ''}`} key={title}>
                <div className="management-icon"><Icon /></div>
                <h3>{title}</h3>
                <a href="#venue-inquiry">Learn More <span>↗</span></a>
              </article>
            ))}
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

      <section className="gallery-section">
        <div className="venue-shell"><SectionTitle eyebrow="Explore the venue">Gallery</SectionTitle></div>
        <div className="venue-shell gallery-grid">
          {gallery.map((photo, i) => <motion.button layout key={photo.id} onClick={() => setLightbox(i)} aria-label={photo.title}><img src={photo.src} alt={photo.title} loading="lazy" /><span>{photo.title}</span></motion.button>)}
        </div>
      </section>

      <AnimatePresence>{lightbox !== null && (
        <motion.div className="lightbox" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <button className="close" onClick={() => setLightbox(null)} aria-label="Close"><X /></button>
          <button className="prev" onClick={() => setLightbox((lightbox - 1 + gallery.length) % gallery.length)} aria-label="Previous"><ChevronLeft /></button>
          <motion.img key={gallery[lightbox].id} initial={{ opacity: 0, scale: .96 }} animate={{ opacity: 1, scale: 1 }} src={gallery[lightbox].src} alt={gallery[lightbox].title} />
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
        <div className="section-heading-row"><SectionTitle>More wedding venues in Lahore</SectionTitle><a href="#/venues">View all in Lahore</a></div>
        <div className="venue-cards">{['Le Grand Chalet Marquee','Fancy Marquee','Zayan Events Complex','Delights Avenue Marquee'].map(name => <a href="#/venues" key={name}><div><img src="/images/wedding-07.jfif" alt="" loading="lazy" /></div><h3>{name}</h3><p>Lahore</p></a>)}</div>
      </section>

      <section className="venue-shell vendors">
        <SectionTitle>Other wedding vendors in Lahore</SectionTitle>
        <div>{['Wedding Photographers','Wedding Planners','Caterers','Wedding Decorators','Mehndi Artists','Bridal Makeup Artists'].map(v => <a href="#/vendors" key={v}>{v} →</a>)}</div>
        <a className="browse" href="#/venues">Browse more wedding venues in Lahore</a>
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

function GenericPage({ type }: { type: string }) {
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
  return <main className="generic-page"><div><span>Wedding Wala</span><h1>{title.replace(/\b\w/g, c => c.toUpperCase())}</h1><p>Explore this area of Wedding Wala. Live listings and vendor information should be supplied or connected before publication.</p></div></main>;
}

function Footer() {
  return <footer>
    <h2 className="footer-only-brand">Weddinx</h2>
  </footer>;
}

export default function App() {
  const [route, setRoute] = useState(window.location.hash.slice(1) || '/venue/viva-la-vida');
  useEffect(() => {
    const update = () => setRoute(window.location.hash.slice(1) || '/venue/viva-la-vida');
    window.addEventListener('hashchange', update);
    return () => window.removeEventListener('hashchange', update);
  }, []);
  return <><Header />{route === '/venue/viva-la-vida' || route === '/' ? <VenueDetail /> : <GenericPage type={route} />}<Footer /></>;
}
