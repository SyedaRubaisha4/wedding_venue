import React, { lazy, Suspense, useState, useEffect, useRef } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
} from 'framer-motion';
import {
  Menu,
  X,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Phone,
  Mail,
  Sparkles,
  Check,
  Calendar,
  Users,
  Heart,
  Play,
  Maximize2,
} from 'lucide-react';

const VenueScene = lazy(() => import('./VenueScene'));

/**
 * ============================================================================
 * DESIGN SYSTEM & EDITORIAL PHOTOGRAPHY CURATION
 * Brand: THE IVORY ESTATE
 * Palette:
 * - Primary Ivory: #F3EBDD
 * - Alternate Ivory: #E7D8C2
 * - Champagne Gold: #C6A66B
 * - Midnight Navy: #263B4A
 * - Lighter Navy: #3A5062
 * ============================================================================
 */

interface CelebrationItem {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  description: string;
  details: string[];
  buttonLabel: string;
  image: string;
  secondaryImage: string;
  orientation: 'portrait' | 'landscape';
}

interface GalleryPhoto {
  id: number;
  src: string;
  title: string;
  category: 'Nikah' | 'Mehndi' | 'Baraat' | 'Walima' | 'Estate';
  aspect: 'tall' | 'wide' | 'square';
  caption: string;
}

interface Testimonial {
  id: number;
  couple: string;
  ceremony: string;
  quote: string;
  image: string;
  location: string;
}

// Curated authentic South Asian & Muslim luxury wedding imagery (Verified Unsplash IDs, zero duplicates)
const HERO_VIDEO_SOURCES = [
  '/videos/hero.mp4',
];

const WEDDING_IMAGES = Array.from(
  { length: 15 },
  (_, index) => `/images/wedding-${String(index + 1).padStart(2, '0')}.jfif`,
);
const HERO_IMAGE = WEDDING_IMAGES[0];

const INTRO_IMAGE = WEDDING_IMAGES[1];

const CELEBRATIONS: CelebrationItem[] = [
  {
    id: 'mehndi',
    tag: '01 / FESTIVITIES & COLOR',
    title: 'MEHNDI',
    subtitle: 'Marigold Courtyards & Midnight Dholki',
    description:
      'A celebration of color, laughter, music, and cherished traditions, where every moment is filled with joy. Beneath canopies of jasmine and marigold, families gather for rhythmic folk songs, intricate henna artistry, and candlelit courtyard feasts.',
    details: [
      'Open-air sunken courtyard draped in fresh jasmine & marigold garlands',
      'Custom low-seating takht lounges with handwoven silk bolsters',
      'Artisanal chai bars, chaat stations & acoustic qawwali acoustics',
    ],
    buttonLabel: 'EXPLORE MEHNDI',
    image: WEDDING_IMAGES[2],
    secondaryImage: WEDDING_IMAGES[3],
    orientation: 'portrait',
  },
  {
    id: 'nikah',
    tag: '02 / SACRED COVENANT',
    title: 'NIKAH',
    subtitle: 'Serene Ivory Pavilions & Sacred Vows',
    description:
      'A beautiful beginning, honoring the sacred bond of marriage in a setting filled with elegance, grace, and meaning. Framed by limestone arches, white garden roses, and gentle morning light, the Qubool Hai echoes across tranquil reflecting pools.',
    details: [
      'Bespoke floral phoolon ki chadar & carved marble Nikah pavilion',
      'Intimate acoustic clarity for Imam blessings & family duas',
      'Custom calligraphy Nikah Nama signing table with heirloom styling',
    ],
    buttonLabel: 'EXPLORE NIKAH',
    image: WEDDING_IMAGES[4],
    secondaryImage: WEDDING_IMAGES[5],
    orientation: 'landscape',
  },
  {
    id: 'baraat',
    tag: '03 / ROYAL PROCESSION',
    title: 'BARAAT',
    subtitle: 'Grand Processions & Crimson Heritage',
    description:
      'An unforgettable celebration of family, tradition, and the beginning of a new journey. Along our cypress-lined promenade, the arrival of the groom in a classic sherwani meets the timeless radiance of crimson zardozi couture and rose-petal showers.',
    details: [
      'Quarter-mile private estate avenue for ceremonial Baraat entrances',
      'Grand Milni portico with brass percussion & rosewater welcome',
      'Architectural amphitheater seating up to 600 distinguished guests',
    ],
    buttonLabel: 'EXPLORE BARAAT',
    image: WEDDING_IMAGES[6],
    secondaryImage: WEDDING_IMAGES[7],
    orientation: 'portrait',
  },
  {
    id: 'walima',
    tag: '04 / GRACEFUL BANQUET',
    title: 'WALIMA',
    subtitle: 'Candlelit Chandeliers & Champagne Gold',
    description:
      'A graceful gathering celebrating love, togetherness, and the beginning of a lifetime. Beneath vaulted ceilings and cascading white orchids, our culinary masters present a multi-course royal banquet designed for warm conversation and timeless elegance.',
    details: [
      'Grand Ballroom with crystal chandeliers & custom champagne drapery',
      'Bespoke Halal royal Dastarkhwan tasting menus by executive chefs',
      'Elevated floral stage & editorial portrait lighting throughout',
    ],
    buttonLabel: 'EXPLORE WALIMA',
    image: WEDDING_IMAGES[8],
    secondaryImage: WEDDING_IMAGES[9],
    orientation: 'landscape',
  },
];

const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 1,
    src: WEDDING_IMAGES[0],
    title: 'Crimson Zardozi Bridal Portrait',
    category: 'Baraat',
    aspect: 'tall',
    caption: 'Hand-embroidered bridal couture beneath the main limestone archway.',
  },
  {
    id: 2,
    src: WEDDING_IMAGES[1],
    title: 'Sacred Morning Nikah',
    category: 'Nikah',
    aspect: 'wide',
    caption: 'Ivory florals and soft morning light framing an intimate Nikah ceremony.',
  },
  {
    id: 3,
    src: WEDDING_IMAGES[2],
    title: 'Heirloom Henna & Gold',
    category: 'Mehndi',
    aspect: 'tall',
    caption: 'Intricate bridal mehndi paired with ancestral kundan and polki bangles.',
  },
  {
    id: 4,
    src: WEDDING_IMAGES[3],
    title: 'Champagne & White Orchid Walima',
    category: 'Walima',
    aspect: 'wide',
    caption: 'Candlelit banquet tables styled in warm ivory, brass, and white orchids.',
  },
  {
    id: 5,
    src: WEDDING_IMAGES[4],
    title: 'Quiet Moments Together',
    category: 'Nikah',
    aspect: 'tall',
    caption: 'First portraits in the cypress garden immediately following the Nikah.',
  },
  {
    id: 6,
    src: WEDDING_IMAGES[5],
    title: 'Marigold & Jasmine Courtyard',
    category: 'Mehndi',
    aspect: 'square',
    caption: 'Vibrant sunset festivities filled with music, laughter, and floral garlands.',
  },
  {
    id: 7,
    src: WEDDING_IMAGES[6],
    title: 'Heritage Bridal Veil',
    category: 'Baraat',
    aspect: 'tall',
    caption: 'Delicate dupatta draping and antique jadau jewelry before the Baraat entrance.',
  },
  {
    id: 8,
    src: WEDDING_IMAGES[7],
    title: 'The Grand Hall Chandeliers',
    category: 'Estate',
    aspect: 'wide',
    caption: 'Architectural symmetry and warm ambient glow inside The Grand Hall.',
  },
  {
    id: 9,
    src: WEDDING_IMAGES[13],
    title: 'Floral Stage & Dastarkhwan',
    category: 'Walima',
    aspect: 'wide',
    caption: 'Suspended floral installations over an intimate family reception.',
  },
  {
    id: 10,
    src: '/images/gallery-10.jfif',
    title: 'Celebration Archive 01',
    category: 'Estate',
    aspect: 'wide',
    caption: 'A celebration moment from The Ivory Estate.',
  },
  {
    id: 11,
    src: '/images/gallery-11.jfif',
    title: 'Celebration Archive 02',
    category: 'Estate',
    aspect: 'tall',
    caption: 'A celebration moment from The Ivory Estate.',
  },
  {
    id: 12,
    src: '/images/gallery-12.jfif',
    title: 'Celebration Archive 03',
    category: 'Estate',
    aspect: 'wide',
    caption: 'A celebration moment from The Ivory Estate.',
  },
  {
    id: 13,
    src: '/images/gallery-13.jfif',
    title: 'Celebration Archive 04',
    category: 'Estate',
    aspect: 'tall',
    caption: 'A celebration moment from The Ivory Estate.',
  },
  {
    id: 14,
    src: '/images/gallery-14.jfif',
    title: 'Celebration Archive 05',
    category: 'Estate',
    aspect: 'wide',
    caption: 'A celebration moment from The Ivory Estate.',
  },
  {
    id: 15,
    src: '/images/gallery-15.jfif',
    title: 'Celebration Archive 06',
    category: 'Estate',
    aspect: 'tall',
    caption: 'A celebration moment from The Ivory Estate.',
  },
];

const EXPERIENCES = [
  {
    number: 'I',
    title: 'Bespoke Floral & Architectural Styling',
    subtitle: 'ARTISTRY IN EVERY PETAL',
    description:
      'From cascading white jasmine curtains for your Nikah to lush marigold installations for Mehndi and sculptural champagne roses for Walima, our in-house floral atelier transforms each estate space into a living editorial composition.',
    highlights: ['Custom Nikah Pavilions', 'Heirloom Brass & Candlelight', 'Bespoke Stage Scenography'],
    image: WEDDING_IMAGES[8],
  },
  {
    number: 'II',
    title: 'Royal Halal Culinary & Guest Hospitality',
    subtitle: 'THE ART OF GENEROUS HOSTING',
    description:
      'Rooted in the South Asian tradition of warm mehmaan-nawazi, our culinary team curates 100% Zabihah Halal multi-course banquets—blending slow-cooked royal heritage recipes with contemporary plated artistry, artisanal chai lounges, and attentive concierge care.',
    highlights: ['100% Zabihah Halal Royal Menus', 'Private Bridal & Family Suites', 'Dedicated Valet & Elder Concierge'],
    image: WEDDING_IMAGES[9],
  },
  {
    number: 'III',
    title: 'Multi-Day Ceremonial Choreography',
    subtitle: 'SEAMLESS TRANSITIONS ACROSS EVERY EVENT',
    description:
      'Whether hosting an intimate 80-guest Nikah brunch or a three-day destination wedding spanning Mehndi, Baraat, and Walima, our estate planners orchestrate every prayer break, procession timing, and golden-hour portrait session with effortless grace.',
    highlights: ['Dedicated Prayer & Wudu Suites', 'Golden-Hour Estate Portrait Access', 'Exclusive Full-Estate Buyouts'],
    image: WEDDING_IMAGES[10],
  },
];

const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    couple: 'Zoya & Tariq',
    ceremony: 'NIKAH & WALIMA • AUTUMN',
    quote:
      'Walking beneath the limestone arches for our morning Nikah felt like stepping into a timeless painting. The Ivory Estate honored every single tradition our families hold dear while making all 400 of our guests feel personally welcomed.',
    image: WEDDING_IMAGES[11],
    location: 'Three-Day Estate Celebration',
  },
  {
    id: 2,
    couple: 'Amina & Hamza',
    ceremony: 'MEHNDI, BARAAT & WALIMA • SPRING',
    quote:
      'From the marigold-draped courtyard on Mehndi night to the candlelit Grand Hall for our Walima, each evening had its own distinct soul. Our photographs look straight out of an international bridal editorial.',
    image: WEDDING_IMAGES[12],
    location: 'Full Estate Buyout',
  },
  {
    id: 3,
    couple: 'Sana & Bilal',
    ceremony: 'INTIMATE GARDEN NIKAH • SUMMER',
    quote:
      'The tranquility of the Reflecting Pavilion during our Qubool Hai is a memory our parents still talk about with tears in their eyes. Every detail—from the rosewater welcome to the royal banquet—was executed with quiet perfection.',
    image: WEDDING_IMAGES[14],
    location: 'Garden Pavilion Celebration',
  },
];

const FINAL_CTA_VIDEO_SOURCES = [
  '/videos/your-story.mp4',
];

const FINAL_CTA_IMAGE = WEDDING_IMAGES[13];

/**
 * Reusable Editorial Fade-In Animation Wrapper
 */
const EditorialReveal: React.FC<{
  children: React.ReactNode;
  delay?: number;
  className?: string;
  yOffset?: number;
}> = ({ children, delay = 0, className = '', yOffset = 28 }) => (
  <motion.div
    initial={{ opacity: 0, y: yOffset }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-70px' }}
    transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
    className={className}
  >
    {children}
  </motion.div>
);

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeGalleryFilter, setActiveGalleryFilter] = useState<string>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [selectedCelebrationModal, setSelectedCelebrationModal] =
    useState<CelebrationItem | null>(null);
  const [videoFailed, setVideoFailed] = useState(false);

  // Contact form state
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    weddingDate: '',
    eventType: 'Nikah',
    guestCount: '',
    message: '',
  });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'submitted'>('idle');

  const heroRef = useRef<HTMLDivElement>(null);
  const heroPerspectiveRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroParallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.25]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setIsLoading(false);
      return;
    }
    const timer = window.setTimeout(() => setIsLoading(false), 1500);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const cursor = cursorRef.current;
    if (!cursor) return;
    const moveCursor = (event: PointerEvent) => {
      cursor.style.transform = `translate3d(${event.clientX - 10}px, ${event.clientY - 10}px, 0)`;
      const interactive = (event.target as Element)?.closest('a, button, input, textarea, select');
      cursor.classList.toggle('is-active', Boolean(interactive));
    };
    window.addEventListener('pointermove', moveCursor, { passive: true });
    return () => window.removeEventListener('pointermove', moveCursor);
  }, []);

  // Monitor scroll for sticky header transformation
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 60);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu, lightbox, or celebration modal is open
  useEffect(() => {
    if (mobileMenuOpen || lightboxIndex !== null || selectedCelebrationModal) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen, lightboxIndex, selectedCelebrationModal]);

  // Keyboard support for Lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev !== null ? (prev + 1) % filteredGallery.length : null
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev !== null
            ? (prev - 1 + filteredGallery.length) % filteredGallery.length
            : null
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  });

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const filteredGallery =
    activeGalleryFilter === 'All'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((item) => item.category === activeGalleryFilter);

  const validateForm = () => {
    const errors: Record<string, string> = {};
    if (!formData.fullName.trim()) errors.fullName = 'Please enter your full name.';
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!formData.phone.trim()) errors.phone = 'Please provide a contact telephone number.';
    if (!formData.weddingDate) errors.weddingDate = 'Please select a preferred date.';
    if (!formData.guestCount.trim())
      errors.guestCount = 'Please enter an estimated guest count.';
    return errors;
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors = validateForm();
    setFormErrors(errors);
    if (Object.keys(errors).length > 0) return;

    setFormStatus('submitting');
    setTimeout(() => {
      setFormStatus('submitted');
    }, 900);
  };

  const handleInquireAboutEvent = (eventTitle: string) => {
    setSelectedCelebrationModal(null);
    const normalized =
      eventTitle.charAt(0).toUpperCase() + eventTitle.slice(1).toLowerCase();
    setFormData((prev) => ({
      ...prev,
      eventType: ['Mehndi', 'Nikah', 'Baraat', 'Walima'].includes(normalized)
        ? normalized
        : 'Other',
      message: `We would love to inquire about hosting our ${normalized} celebration at The Ivory Estate.`,
    }));
    scrollToSection('contact');
  };

  return (
    <div className="min-h-screen bg-[#F3EBDD] text-[#263B4A] selection:bg-[#C6A66B]/30 selection:text-[#263B4A] overflow-x-hidden">
      <div ref={cursorRef} className="estate-cursor" aria-hidden="true" />
      <AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[100] bg-[#263B4A] text-[#F3EBDD] flex items-center justify-center"
          >
            <div className="text-center px-6">
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="font-serif-editorial text-3xl sm:text-5xl tracking-[0.22em]"
              >
                THE IVORY ESTATE
              </motion.p>
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
                className="h-px w-64 max-w-[70vw] mx-auto mt-8 origin-left bg-gradient-to-r from-transparent via-[#C6A66B] to-transparent"
              />
              <p className="font-sans-editorial text-[9px] tracking-[0.38em] uppercase text-[#F3EBDD]/60 mt-5">
                Entering the Estate
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Google Fonts Import for Cormorant Garamond & Montserrat */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400;1,500&family=Montserrat:wght@300;400;500;600&display=swap');
        
        .font-serif-editorial {
          font-family: 'Cormorant Garamond', Georgia, serif;
        }
        .font-sans-editorial {
          font-family: 'Montserrat', -apple-system, BlinkMacSystemFont, sans-serif;
        }
        html {
          scroll-behavior: smooth;
          -webkit-text-size-adjust: 100%;
        }
        body {
          margin: 0;
          min-width: 0;
          overflow-x: hidden;
        }
        @keyframes slowKenBurns {
          0% { transform: scale(1.02) translate3d(0, 0, 0); }
          50% { transform: scale(1.09) translate3d(-1%, -1%, 0); }
          100% { transform: scale(1.02) translate3d(0, 0, 0); }
        }
        .animate-ken-burns {
          animation: slowKenBurns 26s ease-in-out infinite;
        }
        .writing-vertical {
          writing-mode: vertical-rl;
        }
        .estate-cursor {
          position: fixed;
          left: 0;
          top: 0;
          width: 20px;
          height: 20px;
          border: 1px solid rgba(198, 166, 107, 0.9);
          border-radius: 999px;
          pointer-events: none;
          z-index: 110;
          transition: width 240ms ease, height 240ms ease, margin 240ms ease, background 240ms ease;
          mix-blend-mode: difference;
        }
        .estate-cursor.is-active {
          width: 38px;
          height: 38px;
          margin: -9px 0 0 -9px;
          background: rgba(198, 166, 107, 0.18);
        }
        @media (pointer: coarse), (prefers-reduced-motion: reduce) {
          .estate-cursor { display: none; }
        }
        @media (max-width: 639px) {
          input,
          select,
          textarea {
            font-size: 16px !important;
          }
          section[id] {
            scroll-margin-top: 72px;
          }
        }
        @media (max-width: 374px) {
          .mobile-header-inner {
            padding-left: 1rem;
            padding-right: 1rem;
          }
          .mobile-brand-title {
            font-size: 1.05rem;
            letter-spacing: 0.14em;
          }
          .mobile-brand-subtitle {
            letter-spacing: 0.24em;
          }
          .mobile-menu-overlay {
            padding: 1.25rem;
          }
          .mobile-contact-card {
            padding: 1.25rem;
          }
        }
      `}</style>

      {/* ====================================================================
          3. HEADER & NAVIGATION (Sticky, Transparent to Warm Ivory)
         ==================================================================== */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
          isScrolled
            ? 'bg-[#F3EBDD]/95 backdrop-blur-md text-[#263B4A] py-4 shadow-[0_4px_30px_rgba(38,59,74,0.05)] border-b border-[#E7D8C2]'
            : 'bg-transparent text-[#F3EBDD] py-6 md:py-8'
        }`}
      >
        <div className="mobile-header-inner max-w-[1440px] mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Left: Brand Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="text-left group focus:outline-none"
            aria-label="The Ivory Estate Home"
          >
            <span className="mobile-brand-title whitespace-nowrap font-serif-editorial text-xl sm:text-2xl md:text-[26px] tracking-[0.22em] font-normal block uppercase">
              THE IVORY ESTATE
            </span>
            <span
              className={`mobile-brand-subtitle font-sans-editorial text-[9px] tracking-[0.34em] uppercase block mt-0.5 transition-colors duration-500 ${
                isScrolled ? 'text-[#263B4A]' : 'text-[#F3EBDD]/75'
              }`}
            >
              Weddings &amp; Celebrations
            </span>
          </button>

          {/* Center: Desktop Navigation */}
          <nav className="hidden xl:flex items-center space-x-10">
            {[
              { label: 'Weddings', id: 'weddings' },
              { label: 'Experiences', id: 'experiences' },
              { label: 'Gallery', id: 'gallery' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="font-sans-editorial text-[11px] uppercase tracking-[0.22em] font-medium relative py-1 group transition-opacity hover:opacity-80"
              >
                {item.label}
                <span
                  className={`absolute bottom-0 left-0 w-0 h-[1px] transition-all duration-500 group-hover:w-full ${
                    isScrolled ? 'bg-[#C6A66B]' : 'bg-[#F3EBDD]'
                  }`}
                />
              </button>
            ))}
          </nav>

          {/* Right: Contact & Enquire Now */}
          <div className="hidden xl:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection('contact')}
              className="font-sans-editorial text-[11px] uppercase tracking-[0.22em] font-medium hover:opacity-75 transition-opacity"
            >
              Contact
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className={`font-sans-editorial text-[11px] uppercase tracking-[0.22em] px-6 py-3 border transition-all duration-500 ${
                isScrolled
                  ? 'border-[#263B4A] bg-[#263B4A] text-[#F3EBDD] hover:bg-[#3A5062] hover:border-[#3A5062]'
                  : 'border-[#C6A66B] text-[#C6A66B] hover:bg-[#C6A66B] hover:text-[#263B4A]'
              }`}
            >
              ENQUIRE NOW
            </button>
          </div>

          {/* Mobile Hamburger Trigger */}
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="xl:hidden p-2 focus:outline-none"
            aria-label="Open Navigation Menu"
          >
            <Menu className="w-6 h-6 stroke-[1.25]" />
          </button>
        </div>
      </header>

      {/* Mobile Full-Screen Navigation Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45 }}
            className="mobile-menu-overlay fixed inset-0 z-[60] bg-[#263B4A] text-[#F3EBDD] flex flex-col justify-between p-6 sm:p-12 overflow-y-auto overscroll-contain"
          >
            <div className="flex items-center justify-between border-b border-[#F3EBDD]/15 pb-6">
              <div>
                <p className="font-serif-editorial text-xl tracking-[0.22em] uppercase">
                  THE IVORY ESTATE
                </p>
                <p className="font-sans-editorial text-[9px] tracking-[0.3em] uppercase text-[#C6A66B] mt-1">
                  Luxury Muslim Wedding Destination
                </p>
              </div>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 text-[#F3EBDD]/80 hover:text-[#F3EBDD]"
                aria-label="Close Navigation Menu"
              >
                <X className="w-7 h-7 stroke-[1.25]" />
              </button>
            </div>

            <nav className="flex flex-col space-y-4 sm:space-y-6 my-auto py-6 sm:py-8">
              {[
                { label: 'Weddings', sub: 'Mehndi • Nikah • Baraat • Walima', id: 'weddings' },
                { label: 'Experiences', sub: 'Hospitality & Floral Artistry', id: 'experiences' },
                { label: 'Gallery', sub: 'Editorial Wedding Moments', id: 'gallery' },
                { label: 'Contact', sub: 'Private Tours & Availability', id: 'contact' },
              ].map((link, idx) => (
                <motion.button
                  key={link.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + idx * 0.07, duration: 0.5 }}
                  onClick={() => scrollToSection(link.id)}
                  className="text-left group"
                >
                  <span className="font-serif-editorial text-3xl sm:text-5xl font-light tracking-wide block group-hover:text-[#C6A66B] transition-colors">
                    {link.label}
                  </span>
                  <span className="font-sans-editorial text-[10px] tracking-[0.25em] uppercase text-[#F3EBDD]/50 block mt-1">
                    {link.sub}
                  </span>
                </motion.button>
              ))}
            </nav>

            <div className="pt-6 border-t border-[#F3EBDD]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <button
                onClick={() => scrollToSection('contact')}
                className="w-full sm:w-auto font-sans-editorial text-xs uppercase tracking-[0.24em] bg-[#263B4A] border border-[#C6A66B] text-[#F3EBDD] font-medium px-8 py-4 text-center hover:bg-[#C6A66B] hover:text-[#263B4A] transition-colors"
              >
                ENQUIRE NOW
              </button>
              <p className="font-sans-editorial text-[10px] tracking-[0.22em] uppercase text-[#F3EBDD]/60">
                Private Consultations By Appointment
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ====================================================================
          4. HERO SECTION — CINEMATIC EXPERIENCE (100vh)
         ==================================================================== */}
      <section
        ref={heroRef}
        onMouseMove={(event) => {
          if (window.matchMedia('(pointer: coarse)').matches) return;
          const rect = event.currentTarget.getBoundingClientRect();
          const x = (event.clientX - rect.left) / rect.width - 0.5;
          const y = (event.clientY - rect.top) / rect.height - 0.5;
          if (heroPerspectiveRef.current) {
            heroPerspectiveRef.current.style.transform =
              `perspective(1200px) rotateY(${x * 1.8}deg) rotateX(${y * -1.2}deg) scale(1.018)`;
          }
        }}
        onMouseLeave={() => {
          if (heroPerspectiveRef.current) {
            heroPerspectiveRef.current.style.transform =
              'perspective(1200px) rotateY(0deg) rotateX(0deg) scale(1)';
          }
        }}
        className="relative h-[100svh] min-h-[620px] w-full overflow-hidden flex items-center justify-center bg-[#263B4A]"
      >
        {/* Cinematic Video Background Layer (Autoplay, Muted, Loop, Object-Cover with Fallback) */}
        <motion.div
          ref={heroPerspectiveRef}
          style={{ y: heroParallaxY }}
          className="absolute inset-0 w-full h-full transition-transform duration-700 ease-out will-change-transform"
        >
          {!videoFailed ? (
            <video
              autoPlay
              muted
              loop
              playsInline
              poster={HERO_IMAGE}
              onError={() => setVideoFailed(true)}
              onLoadedMetadata={(event) => {
                event.currentTarget.playbackRate = 0.75;
              }}
              className="w-full h-full object-cover object-center"
            >
              {HERO_VIDEO_SOURCES.map((src) => (
                <source key={src} src={src} type="video/mp4" />
              ))}
            </video>
          ) : (
            <img
              src={HERO_IMAGE}
              alt="Luxury Muslim wedding celebration at The Ivory Estate"
              className="w-full h-full object-cover object-center animate-ken-burns"
            />
          )}
          {/* Layered editorial vignette & warm tone gradient for readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/35 to-black/70" />
          <div className="absolute inset-0 bg-[#263B4A]/25" />
        </motion.div>

        {/* Side Vertical Editorial Label */}
        <div className="hidden md:flex fixed-side-label absolute left-8 lg:left-12 top-1/2 -translate-y-1/2 z-20 items-center">
          <span className="writing-vertical rotate-180 font-sans-editorial text-[10px] tracking-[0.35em] uppercase text-[#F3EBDD]/75">
            WEDDINGS &nbsp;|&nbsp; THE IVORY ESTATE
          </span>
        </div>

        {/* Right Subtle Scroll Line */}
        <div className="hidden md:flex absolute right-8 lg:right-12 top-1/2 -translate-y-1/2 z-20 flex-col items-center space-y-4">
          <span className="writing-vertical font-sans-editorial text-[9px] tracking-[0.32em] uppercase text-[#F3EBDD]/65">
            EST. HERITAGE SANCTUARY
          </span>
        </div>

        {/* Hero Center / Lower-Center Narrative */}
        <motion.div
          style={{ opacity: heroOpacity }}
          className="relative z-20 max-w-4xl mx-auto px-6 text-center text-[#F3EBDD] mt-8 sm:mt-12"
        >
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="font-sans-editorial text-[11px] sm:text-xs tracking-[0.36em] uppercase text-[#E7D8C2] mb-6"
          >
            THE ART OF CELEBRATION
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif-editorial text-[clamp(2.25rem,11vw,3.25rem)] sm:text-6xl md:text-7xl lg:text-[78px] font-light leading-[1.06] tracking-[-0.01em] mb-6 sm:mb-7"
          >
            A Celebration of Love, Tradition &amp; Timeless Beauty
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.65 }}
            className="font-sans-editorial text-xs sm:text-sm md:text-[15px] font-light leading-[1.85] text-[#F3EBDD]/85 max-w-2xl mx-auto mb-7 sm:mb-10 tracking-wide"
          >
            A remarkable setting for the moments that bring families together and turn
            your wedding story into something unforgettable.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.85 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6"
          >
            <button
              onClick={() => scrollToSection('gallery')}
              className="w-full sm:w-auto font-sans-editorial text-[11px] uppercase tracking-[0.24em] px-8 py-4 border border-[#C6A66B] text-[#C6A66B] hover:bg-[#C6A66B] hover:text-[#263B4A] transition-all duration-500"
            >
              EXPLORE THE GALLERY
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="w-full sm:w-auto font-sans-editorial text-[11px] uppercase tracking-[0.24em] px-8 py-4 bg-[#263B4A] border border-[#C6A66B] text-[#F3EBDD] font-medium hover:bg-[#C6A66B] hover:text-[#263B4A] transition-all duration-500"
            >
              PLAN YOUR CELEBRATION
            </button>
          </motion.div>
        </motion.div>

        {/* Bottom Scroll Indicator */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          onClick={() => scrollToSection('introduction')}
          aria-label="Scroll to Introduction"
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center space-y-2 text-[#F3EBDD]/80 hover:text-[#F3EBDD] transition-colors"
        >
          <span className="font-sans-editorial text-[9px] tracking-[0.32em] uppercase">
            Scroll
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            className="w-[1px] h-9 bg-gradient-to-b from-white to-transparent"
          />
        </motion.button>
      </section>

      {/* ====================================================================
          5. INTRODUCTION SECTION (Two-Column Editorial Layout)
         ==================================================================== */}
      <section
        id="introduction"
        className="py-24 md:py-36 lg:py-44 px-6 md:px-12 max-w-[1380px] mx-auto"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Narrative */}
          <div className="lg:col-span-6 lg:pr-8">
            <EditorialReveal>
              <p className="font-sans-editorial text-[11px] tracking-[0.32em] uppercase text-[#263B4A] mb-5">
                WELCOME TO THE IVORY ESTATE
              </p>
              <h2 className="font-serif-editorial text-4xl sm:text-5xl lg:text-[56px] font-normal leading-[1.12] text-[#263B4A] mb-8">
                A Place Where Every Love Story Belongs
              </h2>
              <div className="w-16 h-[1px] bg-[#C6A66B] mb-8" />
              <p className="font-sans-editorial text-sm sm:text-[15px] font-light leading-[1.95] text-[#263B4A]/80 mb-6">
                At The Ivory Estate, weddings are more than celebrations. They are the
                joining of families, the honoring of traditions, and the beginning of a
                beautiful new chapter. From intimate Nikah ceremonies to grand wedding
                receptions, every moment deserves a setting that feels extraordinary.
              </p>
              <p className="font-sans-editorial text-sm sm:text-[15px] font-light leading-[1.95] text-[#263B4A]/75 mb-10">
                Set amidst private cypress terraces, sunlit limestone courtyards, and
                candlelit architectural halls, our sanctuary is thoughtfully designed for
                multi-day South Asian and Muslim wedding traditions.
              </p>

              <div className="flex flex-wrap items-center gap-8 pt-2">
                <button
                  onClick={() => scrollToSection('weddings')}
                  className="group inline-flex items-center space-x-4 font-sans-editorial text-[11px] uppercase tracking-[0.24em] px-8 py-4 border border-[#C6A66B] text-[#263B4A] hover:bg-[#263B4A] hover:border-[#263B4A] hover:text-[#F3EBDD] transition-all duration-500"
                >
                  <span>DISCOVER OUR STORY</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-500 group-hover:translate-x-1.5" />
                </button>
              </div>
            </EditorialReveal>
          </div>

          {/* Right Column: Tall Editorial Portrait */}
          <div className="lg:col-span-6">
            <EditorialReveal delay={0.2} className="relative">
              <div className="relative overflow-hidden aspect-[4/5] bg-[#E7D8C2]">
                <motion.img
                  whileHover={{ scale: 1.03 }}
                  transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                  src={INTRO_IMAGE}
                  alt="Muslim bride and groom portrait in luxury estate gardens"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Editorial Caption Overlap */}
              <div className="hidden sm:block bg-[#F3EBDD] border border-[#E7D8C2] p-6 md:p-8 max-w-xs -mt-16 ml-auto mr-6 relative z-10 shadow-sm">
                <p className="font-serif-editorial italic text-xl text-[#263B4A] leading-snug">
                  “Where ancestral grace meets serene architectural beauty.”
                </p>
                <p className="font-sans-editorial text-[9px] tracking-[0.28em] uppercase text-[#263B4A] mt-3">
                  THE CYPRESS COLONNADE
                </p>
              </div>
            </EditorialReveal>
          </div>
        </div>
      </section>

      {/* Immersive procedural architectural venue */}
      <section className="relative h-[78svh] min-h-[620px] overflow-hidden bg-[#263B4A] text-[#F3EBDD]">
        <div className="absolute inset-0 opacity-90">
          <Suspense fallback={<div className="absolute inset-0 bg-[#263B4A]" />}>
            <VenueScene />
          </Suspense>
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#263B4A]/85 via-transparent to-[#263B4A]/35 pointer-events-none" />
        <div className="relative z-10 h-full max-w-[1380px] mx-auto px-6 md:px-12 flex items-end pb-16 md:pb-20">
          <EditorialReveal className="max-w-xl">
            <p className="font-sans-editorial text-[10px] tracking-[0.34em] uppercase text-[#C6A66B] mb-4">
              IMMERSIVE ESTATE STUDY
            </p>
            <h2 className="font-serif-editorial text-4xl sm:text-6xl font-light leading-[0.98] mb-5">
              Architecture in quiet motion.
            </h2>
            <p className="font-sans-editorial text-sm leading-[1.8] text-[#F3EBDD]/75">
              Move across the space to explore the pavilion. This scene is rendered live
              in Three.js, with dimensional architecture, warm light, and atmospheric depth.
            </p>
          </EditorialReveal>
        </div>
      </section>

      {/* ====================================================================
          6. WEDDING CELEBRATIONS SECTION (Mehndi, Nikah, Baraat, Walima)
         ==================================================================== */}
      <section
        id="weddings"
        className="py-24 md:py-36 bg-[#E7D8C2]/45 border-y border-[#E7D8C2]"
      >
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          {/* Section Header */}
          <EditorialReveal className="max-w-3xl mx-auto text-center mb-20 md:mb-28">
            <p className="font-sans-editorial text-[11px] tracking-[0.32em] uppercase text-[#263B4A] mb-4">
              FOUR SACRED &amp; JOYFUL CHAPTERS
            </p>
            <h2 className="font-serif-editorial text-4xl sm:text-5xl lg:text-[60px] font-normal leading-[1.1] text-[#263B4A] mb-6">
              Every Celebration Has Its Own Story
            </h2>
            <p className="font-sans-editorial text-sm sm:text-[15px] font-light leading-[1.9] text-[#263B4A]/80">
              From the joy of Mehndi to the elegance of Nikah and the grandeur of Baraat,
              create a celebration that reflects your traditions, your family, and your
              story.
            </p>
          </EditorialReveal>

          {/* Alternating Large Editorial Celebrations */}
          <div className="space-y-28 md:space-y-40">
            {CELEBRATIONS.map((item, index) => {
              const isReversed = index % 2 === 1;
              return (
                <div
                  key={item.id}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center"
                >
                  {/* Large Feature Photography Column */}
                  <div
                    className={`lg:col-span-7 ${
                      isReversed ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <EditorialReveal>
                      <div className="relative group overflow-hidden bg-[#E7D8C2]">
                        <div
                          className={`overflow-hidden ${
                            item.orientation === 'portrait'
                              ? 'aspect-[4/4.6]'
                              : 'aspect-[16/11]'
                          }`}
                        >
                          <img
                            src={item.image}
                            alt={`${item.title} celebration at The Ivory Estate`}
                            className="w-full h-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105"
                          />
                        </div>
                      </div>
                    </EditorialReveal>
                  </div>

                  {/* Editorial Narrative Column */}
                  <div
                    className={`lg:col-span-5 ${
                      isReversed
                        ? 'lg:order-1 lg:pr-6'
                        : 'lg:order-2 lg:pl-6'
                    }`}
                  >
                    <EditorialReveal delay={0.15}>
                      <p className="font-sans-editorial text-[10px] tracking-[0.32em] uppercase text-[#263B4A] mb-3">
                        {item.tag}
                      </p>
                      <h3 className="font-serif-editorial text-4xl sm:text-5xl lg:text-[54px] font-normal tracking-[0.06em] text-[#263B4A] mb-3">
                        {item.title}
                      </h3>
                      <p className="font-serif-editorial italic text-xl sm:text-2xl text-[#263B4A] mb-6">
                        {item.subtitle}
                      </p>
                      <div className="w-12 h-[1px] bg-[#C6A66B] mb-6" />
                      <p className="font-sans-editorial text-sm sm:text-[15px] font-light leading-[1.9] text-[#263B4A]/80 mb-8">
                        {item.description}
                      </p>

                      {/* Refined Editorial Bullets */}
                      <ul className="space-y-3 mb-10 border-t border-[#263B4A]/10 pt-6">
                        {item.details.map((detail, dIdx) => (
                          <li
                            key={dIdx}
                            className="flex items-start space-x-3 font-sans-editorial text-xs sm:text-[13px] font-light text-[#263B4A]/80"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-[#C6A66B] mt-1.5 shrink-0" />
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>

                      <button
                        onClick={() => setSelectedCelebrationModal(item)}
                        className="group inline-flex items-center space-x-4 font-sans-editorial text-[11px] uppercase tracking-[0.24em] px-8 py-4 border border-[#C6A66B] text-[#263B4A] hover:bg-[#263B4A] hover:border-[#263B4A] hover:text-[#F3EBDD] transition-all duration-500"
                      >
                        <span>{item.buttonLabel}</span>
                        <ArrowRight className="w-4 h-4 transition-transform duration-500 group-hover:translate-x-1.5" />
                      </button>
                    </EditorialReveal>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Celebration Editorial Detail Drawer / Modal */}
      <AnimatePresence>
        {selectedCelebrationModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
            onClick={() => setSelectedCelebrationModal(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 24 }}
              transition={{ duration: 0.45 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#F3EBDD] text-[#263B4A] max-w-4xl w-full max-h-[90vh] overflow-y-auto grid grid-cols-1 md:grid-cols-12 shadow-2xl border border-[#E7D8C2]"
            >
              <div className="md:col-span-6 relative min-h-[280px] md:min-h-full">
                <img
                  src={selectedCelebrationModal.image}
                  alt={selectedCelebrationModal.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="md:col-span-6 p-8 sm:p-10 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-sans-editorial text-[10px] tracking-[0.3em] uppercase text-[#263B4A]">
                      {selectedCelebrationModal.tag}
                    </span>
                    <button
                      onClick={() => setSelectedCelebrationModal(null)}
                      className="p-1.5 text-[#263B4A]/70 hover:text-[#263B4A]"
                      aria-label="Close modal"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <h3 className="font-serif-editorial text-4xl tracking-[0.06em] mb-2">
                    {selectedCelebrationModal.title}
                  </h3>
                  <p className="font-serif-editorial italic text-xl text-[#263B4A] mb-6">
                    {selectedCelebrationModal.subtitle}
                  </p>
                  <p className="font-sans-editorial text-sm font-light leading-[1.85] text-[#263B4A]/80 mb-6">
                    {selectedCelebrationModal.description}
                  </p>

                  <div className="space-y-2.5 border-t border-[#E7D8C2] pt-5 mb-8">
                    <p className="font-sans-editorial text-[10px] tracking-[0.26em] uppercase text-[#263B4A] mb-2">
                      SIGNATURE ESTATE INCLUSIONS
                    </p>
                    {selectedCelebrationModal.details.map((d, i) => (
                      <div key={i} className="flex items-start space-x-2.5 text-xs font-light">
                        <Check className="w-4 h-4 text-[#C6A66B] shrink-0 mt-0.5" />
                        <span>{d}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() =>
                    handleInquireAboutEvent(selectedCelebrationModal.title)
                  }
                  className="w-full font-sans-editorial text-[11px] uppercase tracking-[0.24em] py-4 bg-[#263B4A] text-[#F3EBDD] hover:bg-[#3A5062] transition-colors"
                >
                  INQUIRE ABOUT {selectedCelebrationModal.title}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ====================================================================
          7. IMMERSIVE MUSLIM WEDDING GALLERY (Editorial Masonry + Lightbox)
         ==================================================================== */}
      <section
        id="gallery"
        className="pt-24 pb-10 md:pt-36 md:pb-12 bg-[#263B4A] text-[#F3EBDD]"
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <EditorialReveal className="text-center max-w-3xl mx-auto mb-14">
            <p className="font-sans-editorial text-[11px] tracking-[0.34em] uppercase text-[#C6A66B] mb-4">
              CURATED EDITORIAL ARCHIVE
            </p>
            <h2 className="font-serif-editorial text-4xl sm:text-5xl lg:text-[60px] font-light leading-[1.1] mb-6">
              Moments Worth Remembering
            </h2>
            <p className="font-sans-editorial text-sm sm:text-[15px] font-light leading-[1.85] text-[#E7D8C2]/80">
              Every detail, every tradition, every emotion captured in timeless
              photographs.
            </p>
          </EditorialReveal>

          {/* Editorial Category Filter Bar */}
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 mb-14">
            {['All', 'Nikah', 'Mehndi', 'Baraat', 'Walima', 'Estate'].map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveGalleryFilter(cat)}
                className={`font-sans-editorial text-[11px] uppercase tracking-[0.24em] px-5 py-2.5 transition-all duration-300 border ${
                  activeGalleryFilter === cat
                    ? 'border-[#C6A66B] bg-[#C6A66B] text-[#263B4A] font-medium'
                    : 'border-[#F3EBDD]/15 text-[#F3EBDD]/75 hover:border-[#F3EBDD]/50 hover:text-[#F3EBDD]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Responsive gallery grid with uniform image frames */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredGallery.map((photo, idx) => (
              <motion.div
                layout
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: (idx % 3) * 0.1 }}
                key={photo.id}
                onClick={() => setLightboxIndex(idx)}
                className="relative group cursor-pointer overflow-hidden bg-[#263B4A]"
              >
                <img
                  src={photo.src}
                  alt={photo.title}
                  loading="lazy"
                  className="w-full aspect-[4/3] object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                />
                {/* Subtle Editorial Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-between p-6">
                  <div className="flex justify-between items-center">
                    <span className="font-sans-editorial text-[9px] tracking-[0.28em] uppercase text-[#C6A66B] bg-black/50 px-3 py-1">
                      {photo.category}
                    </span>
                    <span className="w-9 h-9 rounded-full bg-[#F3EBDD]/15 backdrop-blur-sm flex items-center justify-center text-[#F3EBDD]">
                      <Maximize2 className="w-4 h-4" />
                    </span>
                  </div>
                  <div>
                    <h4 className="font-serif-editorial text-2xl text-[#F3EBDD]">
                      {photo.title}
                    </h4>
                    <p className="font-sans-editorial text-xs font-light text-[#F3EBDD]/75 mt-1">
                      {photo.caption}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Viewer */}
      <AnimatePresence>
        {lightboxIndex !== null && filteredGallery[lightboxIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[80] bg-[#263B4A]/95 backdrop-blur-md flex flex-col justify-between p-6 sm:p-10 text-[#F3EBDD]"
            onClick={() => setLightboxIndex(null)}
          >
            {/* Top Bar */}
            <div
              className="flex items-center justify-between max-w-6xl w-full mx-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <span className="font-sans-editorial text-[11px] tracking-[0.28em] uppercase text-[#C6A66B]">
                {lightboxIndex + 1} / {filteredGallery.length} &nbsp;—&nbsp;{' '}
                {filteredGallery[lightboxIndex].category}
              </span>
              <button
                onClick={() => setLightboxIndex(null)}
                className="p-2 text-[#F3EBDD]/80 hover:text-[#F3EBDD] flex items-center space-x-2 font-sans-editorial text-[11px] tracking-[0.22em] uppercase"
                aria-label="Close Lightbox"
              >
                <span>CLOSE</span>
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Center Image & Navigation */}
            <div
              className="relative flex-1 flex items-center justify-center my-4 max-w-6xl w-full mx-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() =>
                  setLightboxIndex(
                    (lightboxIndex - 1 + filteredGallery.length) %
                      filteredGallery.length
                  )
                }
                className="absolute left-0 sm:left-4 z-10 p-3 bg-black/50 hover:bg-[#C6A66B] hover:text-[#263B4A] border border-[#F3EBDD]/20 transition-colors"
                aria-label="Previous Photograph"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <motion.img
                key={filteredGallery[lightboxIndex].id}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                src={filteredGallery[lightboxIndex].src}
                alt={filteredGallery[lightboxIndex].title}
                className="max-h-[72vh] max-w-full object-contain shadow-2xl"
              />

              <button
                onClick={() =>
                  setLightboxIndex((lightboxIndex + 1) % filteredGallery.length)
                }
                className="absolute right-0 sm:right-4 z-10 p-3 bg-black/50 hover:bg-[#C6A66B] hover:text-[#263B4A] border border-[#F3EBDD]/20 transition-colors"
                aria-label="Next Photograph"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            {/* Bottom Caption */}
            <div
              className="text-center max-w-2xl mx-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <h4 className="font-serif-editorial text-2xl sm:text-3xl">
                {filteredGallery[lightboxIndex].title}
              </h4>
              <p className="font-sans-editorial text-xs sm:text-sm font-light text-[#F3EBDD]/70 mt-1">
                {filteredGallery[lightboxIndex].caption}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ====================================================================
          8. WEDDING EXPERIENCE SECTION (Alternating Editorial Featurettes)
         ==================================================================== */}
      <section
        id="experiences"
        className="pt-10 pb-24 md:pt-12 md:pb-36 px-6 md:px-12 max-w-[1380px] mx-auto"
      >
        <EditorialReveal className="max-w-3xl mx-auto text-center mb-20 md:mb-28">
          <p className="font-sans-editorial text-[11px] tracking-[0.32em] uppercase text-[#263B4A] mb-4">
            TAILORED HOSPITALITY &amp; CRAFT
          </p>
          <h2 className="font-serif-editorial text-4xl sm:text-5xl lg:text-[58px] font-normal leading-[1.1] text-[#263B4A] mb-6">
            The Details That Make It Yours
          </h2>
          <p className="font-sans-editorial text-sm sm:text-[15px] font-light leading-[1.9] text-[#263B4A]/80">
            Every wedding is unique. We believe the beauty of a celebration lies in the
            details, the atmosphere, and the moments shared.
          </p>
        </EditorialReveal>

        <div className="space-y-24 md:space-y-32">
          {EXPERIENCES.map((exp, idx) => {
            const isEven = idx % 2 === 1;
            return (
              <div
                key={exp.number}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center"
              >
                <div
                  className={`lg:col-span-6 ${
                    isEven ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <EditorialReveal>
                    <div className="overflow-hidden aspect-[16/11] bg-[#E7D8C2]">
                      <img
                        src={exp.image}
                        alt={exp.title}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-[1300ms]"
                      />
                    </div>
                  </EditorialReveal>
                </div>

                <div
                  className={`lg:col-span-6 ${
                    isEven ? 'lg:order-1 lg:pr-8' : 'lg:order-2 lg:pl-8'
                  }`}
                >
                  <EditorialReveal delay={0.15}>
                    <div className="flex items-center space-x-4 mb-4">
                      <span className="font-serif-editorial italic text-2xl text-[#C6A66B]">
                        {exp.number}.
                      </span>
                      <span className="font-sans-editorial text-[10px] tracking-[0.3em] uppercase text-[#263B4A]">
                        {exp.subtitle}
                      </span>
                    </div>
                    <h3 className="font-serif-editorial text-3xl sm:text-4xl lg:text-[44px] font-normal leading-[1.15] text-[#263B4A] mb-6">
                      {exp.title}
                    </h3>
                    <p className="font-sans-editorial text-sm sm:text-[15px] font-light leading-[1.9] text-[#263B4A]/80 mb-8">
                      {exp.description}
                    </p>
                    <div className="flex flex-wrap gap-3">
                      {exp.highlights.map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="font-sans-editorial text-[10px] tracking-[0.2em] uppercase px-4 py-2 bg-[#E7D8C2]/65 text-[#263B4A]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </EditorialReveal>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ====================================================================
          9. TESTIMONIAL SECTION (Minimal Editorial Couple Slider)
         ==================================================================== */}
      <section className="py-24 md:py-36 bg-[#E7D8C2]/50 border-y border-[#E7D8C2]">
        <div className="max-w-[1180px] mx-auto px-6 md:px-12">
          <EditorialReveal className="text-center mb-16">
            <p className="font-sans-editorial text-[11px] tracking-[0.32em] uppercase text-[#263B4A] mb-4">
              WORDS FROM OUR COUPLES
            </p>
            <h2 className="font-serif-editorial text-4xl sm:text-5xl font-normal text-[#263B4A]">
              Love Stories, Beautifully Celebrated
            </h2>
          </EditorialReveal>

          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={TESTIMONIALS[activeTestimonial].id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-14 items-center"
              >
                {/* Small Editorial Couple Portrait */}
                <div className="md:col-span-4 flex justify-center">
                  <div className="w-64 sm:w-72 aspect-[3/4] overflow-hidden bg-[#E7D8C2] shadow-md">
                    <img
                      src={TESTIMONIALS[activeTestimonial].image}
                      alt={TESTIMONIALS[activeTestimonial].couple}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* Large Serif Quotation */}
                <div className="md:col-span-8 text-center md:text-left">
                  <span className="font-serif-editorial text-6xl text-[#C6A66B] leading-none block mb-2">
                    “
                  </span>
                  <blockquote className="font-serif-editorial italic text-2xl sm:text-3xl lg:text-[34px] font-normal leading-[1.45] text-[#263B4A] mb-8">
                    {TESTIMONIALS[activeTestimonial].quote}
                  </blockquote>
                  <div className="w-12 h-[1px] bg-[#C6A66B] mx-auto md:mx-0 mb-5" />
                  <p className="font-serif-editorial text-2xl tracking-wide text-[#263B4A]">
                    {TESTIMONIALS[activeTestimonial].couple}
                  </p>
                  <p className="font-sans-editorial text-[10px] tracking-[0.28em] uppercase text-[#263B4A] mt-1">
                    {TESTIMONIALS[activeTestimonial].ceremony} &nbsp;•&nbsp;{' '}
                    {TESTIMONIALS[activeTestimonial].location}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Slider Controls */}
            <div className="flex items-center justify-center md:justify-end space-x-6 mt-12">
              <div className="flex space-x-2.5">
                {TESTIMONIALS.map((t, index) => (
                  <button
                    key={t.id}
                    onClick={() => setActiveTestimonial(index)}
                    aria-label={`View testimonial from ${t.couple}`}
                    className={`h-[2px] transition-all duration-500 ${
                      activeTestimonial === index
                        ? 'w-10 bg-[#263B4A]'
                        : 'w-5 bg-[#263B4A]/25 hover:bg-[#263B4A]/50'
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center space-x-3">
                <button
                  onClick={() =>
                    setActiveTestimonial(
                      (prev) =>
                        (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
                    )
                  }
                  aria-label="Previous Testimonial"
                  className="p-3 border border-[#263B4A]/25 hover:border-[#263B4A] hover:bg-[#263B4A] hover:text-[#F3EBDD] transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() =>
                    setActiveTestimonial(
                      (prev) => (prev + 1) % TESTIMONIALS.length
                    )
                  }
                  aria-label="Next Testimonial"
                  className="p-3 border border-[#263B4A]/25 hover:border-[#263B4A] hover:bg-[#263B4A] hover:text-[#F3EBDD] transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          10. FINAL CTA SECTION (Full-Width Cinematic Portrait)
         ==================================================================== */}
      <section className="relative py-32 md:py-44 px-6 flex items-center justify-center text-center text-[#F3EBDD] overflow-hidden bg-[#263B4A]">
        <video
          autoPlay
          muted
          loop
          playsInline
          poster={FINAL_CTA_IMAGE}
          onLoadedMetadata={(event) => {
            event.currentTarget.playbackRate = 0.75;
          }}
          className="absolute inset-0 w-full h-full object-contain opacity-75"
        >
          {FINAL_CTA_VIDEO_SOURCES.map((src) => (
            <source key={src} src={src} type="video/mp4" />
          ))}
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/45 to-black/65" />

        <EditorialReveal className="relative z-10 max-w-3xl mx-auto">
          <p className="font-sans-editorial text-[11px] tracking-[0.34em] uppercase text-[#E7D8C2] mb-5">
            PRIVATE ESTATE TOURS &amp; DATES
          </p>
          <h2 className="font-serif-editorial text-4xl sm:text-5xl lg:text-[64px] font-light leading-[1.08] mb-6">
            Your Story Deserves a Beautiful Beginning
          </h2>
          <p className="font-sans-editorial text-sm sm:text-[15px] font-light leading-[1.85] text-[#F3EBDD]/85 max-w-xl mx-auto mb-10">
            Let us create a celebration that reflects your love, your traditions, and
            your vision.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
            <button
              onClick={() => scrollToSection('contact')}
              className="w-full sm:w-auto font-sans-editorial text-[11px] uppercase tracking-[0.24em] px-9 py-4 bg-[#263B4A] border border-[#C6A66B] text-[#F3EBDD] font-medium hover:bg-[#C6A66B] hover:text-[#263B4A] transition-all duration-500"
            >
              BEGIN PLANNING
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="w-full sm:w-auto font-sans-editorial text-[11px] uppercase tracking-[0.24em] px-9 py-4 border border-[#C6A66B] text-[#C6A66B] hover:bg-[#C6A66B] hover:text-[#263B4A] transition-all duration-500"
            >
              CONTACT OUR TEAM
            </button>
          </div>
        </EditorialReveal>
      </section>

      {/* ====================================================================
          11. CONTACT & INQUIRY SECTION
         ==================================================================== */}
      <section
        id="contact"
        className="py-24 md:py-36 px-6 md:px-12 max-w-[1340px] mx-auto"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-20">
          {/* Left Column: Concierge Invitation */}
          <div className="lg:col-span-5">
            <EditorialReveal>
              <p className="font-sans-editorial text-[11px] tracking-[0.32em] uppercase text-[#263B4A] mb-4">
                INQUIRIES &amp; APPOINTMENTS
              </p>
              <h2 className="font-serif-editorial text-4xl sm:text-5xl lg:text-[56px] font-normal leading-[1.1] text-[#263B4A] mb-6">
                Let’s Begin Planning
              </h2>
              <div className="w-14 h-[1px] bg-[#C6A66B] mb-7" />
              <p className="font-sans-editorial text-sm sm:text-[15px] font-light leading-[1.9] text-[#263B4A]/80 mb-10">
                Share the vision for your Mehndi, Nikah, Baraat, or Walima. Our senior
                wedding directors welcome you and your family for a private tour of
                The Ivory Estate and a bespoke seasonal proposal.
              </p>

              <div className="space-y-6 border-t border-[#E7D8C2] pt-8">
                <div className="flex items-start space-x-4">
                  <MapPin className="w-5 h-5 text-[#263B4A] stroke-[1.5] mt-0.5 shrink-0" />
                  <div>
                    <p className="font-sans-editorial text-[10px] tracking-[0.26em] uppercase text-[#263B4A]">
                      ESTATE LOCATION
                    </p>
                    <p className="font-serif-editorial text-xl text-[#263B4A] mt-0.5">
                      480 Cypress Ridge Road, Heritage Valley
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <Phone className="w-5 h-5 text-[#263B4A] stroke-[1.5] mt-0.5 shrink-0" />
                  <div>
                    <p className="font-sans-editorial text-[10px] tracking-[0.26em] uppercase text-[#263B4A]">
                      PRIVATE CONCIERGE
                    </p>
                    <p className="font-serif-editorial text-xl text-[#263B4A] mt-0.5">
                      +1 (555) 892-4410
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <Mail className="w-5 h-5 text-[#263B4A] stroke-[1.5] mt-0.5 shrink-0" />
                  <div>
                    <p className="font-sans-editorial text-[10px] tracking-[0.26em] uppercase text-[#263B4A]">
                      WEDDING DIRECTORATE
                    </p>
                    <p className="font-serif-editorial text-xl text-[#263B4A] mt-0.5">
                      celebrations@theivoryestate.com
                    </p>
                  </div>
                </div>
              </div>
            </EditorialReveal>
          </div>

          {/* Right Column: Editorial Inquiry Form */}
          <div className="lg:col-span-7">
            <EditorialReveal delay={0.15}>
              <div className="mobile-contact-card bg-[#E7D8C2] border border-[#C6A66B]/35 p-8 sm:p-12 shadow-[0_20px_50px_rgba(38,59,74,0.04)]">
                {formStatus === 'submitted' ? (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="py-16 text-center"
                  >
                    <div className="w-14 h-14 mx-auto mb-6 border border-[#C6A66B] flex items-center justify-center text-[#263B4A]">
                      <Check className="w-6 h-6" />
                    </div>
                    <p className="font-sans-editorial text-[10px] tracking-[0.32em] uppercase text-[#263B4A] mb-3">
                      INQUIRY RECEIVED
                    </p>
                    <h3 className="font-serif-editorial text-3xl sm:text-4xl text-[#263B4A] mb-4">
                      Thank You, {formData.fullName}
                    </h3>
                    <p className="font-sans-editorial text-sm font-light leading-[1.85] text-[#263B4A]/75 max-w-md mx-auto mb-8">
                      Our wedding director has received your inquiry for your{' '}
                      <span className="font-medium text-[#263B4A]">
                        {formData.eventType}
                      </span>{' '}
                      celebration and will contact you within 24 hours to arrange your
                      private consultation.
                    </p>
                    <button
                      onClick={() => {
                        setFormStatus('idle');
                        setFormData({
                          fullName: '',
                          email: '',
                          phone: '',
                          weddingDate: '',
                          eventType: 'Nikah',
                          guestCount: '',
                          message: '',
                        });
                      }}
                      className="font-sans-editorial text-[11px] uppercase tracking-[0.24em] px-8 py-3.5 border border-[#C6A66B] text-[#263B4A] hover:bg-[#263B4A] hover:border-[#263B4A] hover:text-[#F3EBDD] transition-colors"
                    >
                      SUBMIT ANOTHER INQUIRY
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleFormSubmit} noValidate className="space-y-7">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
                      {/* Full Name */}
                      <div>
                        <label className="block font-sans-editorial text-[10px] tracking-[0.24em] uppercase text-[#263B4A] mb-2">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          value={formData.fullName}
                          onChange={(e) =>
                            setFormData({ ...formData, fullName: e.target.value })
                          }
                          placeholder="e.g. Ayesha & Zain Malik"
                          className="w-full bg-transparent border-b border-[#263B4A]/25 focus:border-[#263B4A] py-3 font-sans-editorial text-sm font-light outline-none transition-colors"
                        />
                        {formErrors.fullName && (
                          <p className="font-sans-editorial text-[11px] text-red-700 mt-1.5">
                            {formErrors.fullName}
                          </p>
                        )}
                      </div>

                      {/* Email Address */}
                      <div>
                        <label className="block font-sans-editorial text-[10px] tracking-[0.24em] uppercase text-[#263B4A] mb-2">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          placeholder="couple@example.com"
                          className="w-full bg-transparent border-b border-[#263B4A]/25 focus:border-[#263B4A] py-3 font-sans-editorial text-sm font-light outline-none transition-colors"
                        />
                        {formErrors.email && (
                          <p className="font-sans-editorial text-[11px] text-red-700 mt-1.5">
                            {formErrors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
                      {/* Phone Number */}
                      <div>
                        <label className="block font-sans-editorial text-[10px] tracking-[0.24em] uppercase text-[#263B4A] mb-2">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          value={formData.phone}
                          onChange={(e) =>
                            setFormData({ ...formData, phone: e.target.value })
                          }
                          placeholder="+1 (555) 000-0000"
                          className="w-full bg-transparent border-b border-[#263B4A]/25 focus:border-[#263B4A] py-3 font-sans-editorial text-sm font-light outline-none transition-colors"
                        />
                        {formErrors.phone && (
                          <p className="font-sans-editorial text-[11px] text-red-700 mt-1.5">
                            {formErrors.phone}
                          </p>
                        )}
                      </div>

                      {/* Wedding Date */}
                      <div>
                        <label className="block font-sans-editorial text-[10px] tracking-[0.24em] uppercase text-[#263B4A] mb-2">
                          Preferred Wedding Date *
                        </label>
                        <input
                          type="date"
                          value={formData.weddingDate}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              weddingDate: e.target.value,
                            })
                          }
                          className="w-full bg-transparent border-b border-[#263B4A]/25 focus:border-[#263B4A] py-3 font-sans-editorial text-sm font-light outline-none transition-colors"
                        />
                        {formErrors.weddingDate && (
                          <p className="font-sans-editorial text-[11px] text-red-700 mt-1.5">
                            {formErrors.weddingDate}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
                      {/* Event Type */}
                      <div>
                        <label className="block font-sans-editorial text-[10px] tracking-[0.24em] uppercase text-[#263B4A] mb-2">
                          Event Type
                        </label>
                        <select
                          value={formData.eventType}
                          onChange={(e) =>
                            setFormData({ ...formData, eventType: e.target.value })
                          }
                          className="w-full bg-transparent border-b border-[#263B4A]/25 focus:border-[#263B4A] py-3 font-sans-editorial text-sm font-light outline-none transition-colors"
                        >
                          <option value="Mehndi">Mehndi</option>
                          <option value="Nikah">Nikah</option>
                          <option value="Baraat">Baraat</option>
                          <option value="Walima">Walima</option>
                          <option value="Other">Multi-Day / Other</option>
                        </select>
                      </div>

                      {/* Estimated Guest Count */}
                      <div>
                        <label className="block font-sans-editorial text-[10px] tracking-[0.24em] uppercase text-[#263B4A] mb-2">
                          Estimated Guest Count *
                        </label>
                        <input
                          type="text"
                          value={formData.guestCount}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              guestCount: e.target.value,
                            })
                          }
                          placeholder="e.g. 250 – 350 Guests"
                          className="w-full bg-transparent border-b border-[#263B4A]/25 focus:border-[#263B4A] py-3 font-sans-editorial text-sm font-light outline-none transition-colors"
                        />
                        {formErrors.guestCount && (
                          <p className="font-sans-editorial text-[11px] text-red-700 mt-1.5">
                            {formErrors.guestCount}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Message */}
                    <div>
                      <label className="block font-sans-editorial text-[10px] tracking-[0.24em] uppercase text-[#263B4A] mb-2">
                        Tell Us About Your Celebration
                      </label>
                      <textarea
                        rows={4}
                        value={formData.message}
                        onChange={(e) =>
                          setFormData({ ...formData, message: e.target.value })
                        }
                        placeholder="Share your envisioned traditions, multi-day schedule, floral aesthetic, or any special requests..."
                        className="w-full bg-transparent border-b border-[#263B4A]/25 focus:border-[#263B4A] py-3 font-sans-editorial text-sm font-light outline-none transition-colors resize-none"
                      />
                    </div>

                    <div className="pt-3">
                      <button
                        type="submit"
                        disabled={formStatus === 'submitting'}
                        className="w-full sm:w-auto font-sans-editorial text-[11px] uppercase tracking-[0.26em] px-11 py-4 bg-[#263B4A] text-[#F3EBDD] hover:bg-[#3A5062] transition-all duration-500 disabled:opacity-60"
                      >
                        {formStatus === 'submitting'
                          ? 'SENDING INQUIRY...'
                          : 'SEND YOUR INQUIRY'}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </EditorialReveal>
          </div>
        </div>
      </section>

      {/* ====================================================================
          12. LUXURY FOOTER (Deep Olive / Charcoal & Warm Ivory)
         ==================================================================== */}
      <footer className="bg-[#263B4A] text-[#F3EBDD] pt-20 pb-12 px-6 md:px-12">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-[#F3EBDD]/15">
            {/* Brand Column */}
            <div className="md:col-span-5">
              <p className="font-serif-editorial text-2xl sm:text-3xl tracking-[0.22em] uppercase">
                THE IVORY ESTATE
              </p>
              <p className="font-sans-editorial text-[10px] tracking-[0.32em] uppercase text-[#C6A66B] mt-1.5 mb-6">
                Luxury Muslim &amp; South Asian Wedding Destination
              </p>
              <p className="font-sans-editorial text-xs sm:text-sm font-light leading-[1.9] text-[#F3EBDD]/80 max-w-sm">
                An architectural sanctuary dedicated to sacred Nikah vows, joyful
                Mehndi nights, majestic Baraat processions, and candlelit Walima
                banquets.
              </p>
            </div>

            {/* Navigation Links */}
            <div className="md:col-span-3">
              <p className="font-sans-editorial text-[10px] tracking-[0.28em] uppercase text-[#C6A66B] mb-5">
                EXPLORE
              </p>
              <ul className="space-y-3.5">
                {[
                  { label: 'Weddings', id: 'weddings' },
                  { label: 'Gallery', id: 'gallery' },
                  { label: 'Experiences', id: 'experiences' },
                  { label: 'Contact', id: 'contact' },
                ].map((link) => (
                  <li key={link.id}>
                    <button
                      onClick={() => scrollToSection(link.id)}
                      className="font-sans-editorial text-xs uppercase tracking-[0.2em] text-[#F3EBDD]/85 hover:text-[#C6A66B] transition-colors"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact & Social */}
            <div className="md:col-span-4">
              <p className="font-sans-editorial text-[10px] tracking-[0.28em] uppercase text-[#C6A66B] mb-5">
                CONCIERGE &amp; SOCIAL
              </p>
              <div className="space-y-2.5 font-sans-editorial text-xs sm:text-sm font-light text-[#F3EBDD]/85 mb-7">
                <p>480 Cypress Ridge Road, Heritage Valley</p>
                <p>+1 (555) 892-4410</p>
                <p>celebrations@theivoryestate.com</p>
              </div>

              <div className="flex items-center space-x-5">
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('contact');
                  }}
                  aria-label="Instagram"
                  className="p-2.5 border border-[#F3EBDD]/25 hover:border-[#C6A66B] hover:text-[#C6A66B] transition-colors"
                >
                  <span className="w-4 h-4 flex items-center justify-center text-[10px] font-bold">IG</span>
                </a>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('contact');
                  }}
                  aria-label="Pinterest"
                  className="p-2.5 border border-[#F3EBDD]/25 hover:border-[#C6A66B] hover:text-[#C6A66B] transition-colors font-serif-editorial text-sm leading-none w-9 h-9 flex items-center justify-center"
                >
                  P
                </a>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('contact');
                  }}
                  aria-label="Facebook"
                  className="p-2.5 border border-[#F3EBDD]/25 hover:border-[#C6A66B] hover:text-[#C6A66B] transition-colors"
                >
                  <span className="w-4 h-4 flex items-center justify-center text-xs font-bold">f</span>
                </a>
              </div>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-sans-editorial text-[10px] tracking-[0.24em] uppercase text-[#F3EBDD]/60">
            <p>© {new Date().getFullYear()} THE IVORY ESTATE. ALL RIGHTS RESERVED.</p>
            <p>CRAFTED FOR TIMELESS CELEBRATIONS</p>
          </div>
        </div>
      </footer>
    </div>
  );
}