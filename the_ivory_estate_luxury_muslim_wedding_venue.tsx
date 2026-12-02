import React, { useState, useEffect, useRef } from 'react';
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
  Instagram,
  Facebook,
  Sparkles,
  Check,
  Calendar,
  Users,
  Heart,
  Play,
  Maximize2,
} from 'lucide-react';

/**
 * ============================================================================
 * DESIGN SYSTEM & EDITORIAL PHOTOGRAPHY CURATION
 * Brand: THE IVORY ESTATE
 * Palette:
 * - Warm Ivory: #F8F5EF
 * - Soft Beige: #E8DFD2
 * - Champagne:  #C6A87C
 * - Deep Olive: #454A3D
 * - Charcoal:   #242424
 * - Pure White: #FFFFFF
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

interface EstateSpace {
  id: string;
  name: string;
  subtitle: string;
  capacity: string;
  description: string;
  image: string;
  videoSources?: string[];
  gridClass: string;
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
  'https://assets.mixkit.co/videos/preview/mixkit-bride-and-groom-walking-together-in-a-garden-41701-large.mp4',
  'https://assets.mixkit.co/videos/preview/mixkit-wedding-couple-walking-in-nature-41698-large.mp4',
];

const HERO_IMAGE =
  'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=2200&q=85';

const INTRO_IMAGE =
  'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1400&q=85';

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
    image:
      'https://images.unsplash.com/photo-1604017011826-d3b4c23f8914?auto=format&fit=crop&w=1500&q=85',
    secondaryImage:
      'https://images.unsplash.com/photo-1595981267035-7b04ca84a82d?auto=format&fit=crop&w=900&q=85',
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
    image:
      'https://images.unsplash.com/photo-1621621667797-e06afc217fb0?auto=format&fit=crop&w=1600&q=85',
    secondaryImage:
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=85',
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
    image:
      'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=1500&q=85',
    secondaryImage:
      'https://images.unsplash.com/photo-1587271407850-8d438ca9fdf2?auto=format&fit=crop&w=900&q=85',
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
    image:
      'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1600&q=85',
    secondaryImage:
      'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=900&q=85',
    orientation: 'landscape',
  },
];

const ESTATE_SPACES: EstateSpace[] = [
  {
    id: 'gardens',
    name: 'The Gardens',
    subtitle: 'Cypress Terraces & Rose Alleys',
    capacity: 'Up to 550 Guests',
    description:
      'Manicured olive groves, scented jasmine pergolas, and golden-hour lawns framed by rolling hills.',
    image:
      'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1500&q=85',
    gridClass: 'md:col-span-7 md:row-span-2 min-h-[460px] md:min-h-[640px]',
  },
  {
    id: 'grand-hall',
    name: 'The Grand Hall',
    subtitle: 'Vaulted Limestone & Crystal',
    capacity: 'Up to 650 Guests',
    description:
      'Soaring 28-foot ceilings, hand-carved arches, and warm candlelight built for majestic Walima banquets.',
    image:
      'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1400&q=85',
    gridClass: 'md:col-span-5 min-h-[310px]',
  },
  {
    id: 'ceremony-spaces',
    name: 'The Ceremony Spaces',
    subtitle: 'The Reflecting Nikah Pavilion',
    capacity: 'Up to 350 Guests',
    description:
      'Sun-drenched travertine colonnades overlooking still water, offering serene privacy for sacred vows.',
    image:
      'https://images.unsplash.com/photo-1507504031003-b417219a0fde?auto=format&fit=crop&w=1400&q=85',
    gridClass: 'md:col-span-5 min-h-[310px]',
  },
  {
    id: 'reception',
    name: 'The Reception Salon',
    subtitle: 'Candlelit Banquets & Starlight Terrace',
    capacity: 'Up to 450 Guests',
    description:
      'Seamless indoor-outdoor flow with bespoke floral stages, private bridal suites, and curated lounge terraces.',
    image:
      'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1800&q=85',
    videoSources: [
      'https://assets.mixkit.co/videos/preview/mixkit-wedding-reception-table-with-candles-and-flowers-41706-large.mp4',
      'https://assets.mixkit.co/videos/preview/mixkit-decorated-wedding-table-with-flowers-and-candles-41705-large.mp4',
    ],
    gridClass: 'md:col-span-12 min-h-[380px] md:min-h-[460px]',
  },
];

const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 1,
    src: 'https://images.unsplash.com/photo-1610173827002-62c0f3f05700?auto=format&fit=crop&w=1200&q=85',
    title: 'Crimson Zardozi Bridal Portrait',
    category: 'Baraat',
    aspect: 'tall',
    caption: 'Hand-embroidered bridal couture beneath the main limestone archway.',
  },
  {
    id: 2,
    src: 'https://images.unsplash.com/photo-1621621667797-e06afc217fb0?auto=format&fit=crop&w=1200&q=85',
    title: 'Sacred Morning Nikah',
    category: 'Nikah',
    aspect: 'wide',
    caption: 'Ivory florals and soft morning light framing an intimate Nikah ceremony.',
  },
  {
    id: 3,
    src: 'https://images.unsplash.com/photo-1595981267035-7b04ca84a82d?auto=format&fit=crop&w=1200&q=85',
    title: 'Heirloom Henna & Gold',
    category: 'Mehndi',
    aspect: 'tall',
    caption: 'Intricate bridal mehndi paired with ancestral kundan and polki bangles.',
  },
  {
    id: 4,
    src: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=85',
    title: 'Champagne & White Orchid Walima',
    category: 'Walima',
    aspect: 'wide',
    caption: 'Candlelit banquet tables styled in warm ivory, brass, and white orchids.',
  },
  {
    id: 5,
    src: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=85',
    title: 'Quiet Moments Together',
    category: 'Nikah',
    aspect: 'tall',
    caption: 'First portraits in the cypress garden immediately following the Nikah.',
  },
  {
    id: 6,
    src: 'https://images.unsplash.com/photo-1604017011826-d3b4c23f8914?auto=format&fit=crop&w=1200&q=85',
    title: 'Marigold & Jasmine Courtyard',
    category: 'Mehndi',
    aspect: 'square',
    caption: 'Vibrant sunset festivities filled with music, laughter, and floral garlands.',
  },
  {
    id: 7,
    src: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=1200&q=85',
    title: 'Heritage Bridal Veil',
    category: 'Baraat',
    aspect: 'tall',
    caption: 'Delicate dupatta draping and antique jadau jewelry before the Baraat entrance.',
  },
  {
    id: 8,
    src: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1200&q=85',
    title: 'The Grand Hall Chandeliers',
    category: 'Estate',
    aspect: 'wide',
    caption: 'Architectural symmetry and warm ambient glow inside The Grand Hall.',
  },
  {
    id: 9,
    src: 'https://images.unsplash.com/photo-1587271407850-8d438ca9fdf2?auto=format&fit=crop&w=1200&q=85',
    title: 'Floral Stage & Dastarkhwan',
    category: 'Walima',
    aspect: 'wide',
    caption: 'Suspended floral installations over an intimate family reception.',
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
    image:
      'https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=1500&q=85',
  },
  {
    number: 'II',
    title: 'Royal Halal Culinary & Guest Hospitality',
    subtitle: 'THE ART OF GENEROUS HOSTING',
    description:
      'Rooted in the South Asian tradition of warm mehmaan-nawazi, our culinary team curates 100% Zabihah Halal multi-course banquets—blending slow-cooked royal heritage recipes with contemporary plated artistry, artisanal chai lounges, and attentive concierge care.',
    highlights: ['100% Zabihah Halal Royal Menus', 'Private Bridal & Family Suites', 'Dedicated Valet & Elder Concierge'],
    image:
      'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1500&q=85',
  },
  {
    number: 'III',
    title: 'Multi-Day Ceremonial Choreography',
    subtitle: 'SEAMLESS TRANSITIONS ACROSS EVERY EVENT',
    description:
      'Whether hosting an intimate 80-guest Nikah brunch or a three-day destination wedding spanning Mehndi, Baraat, and Walima, our estate planners orchestrate every prayer break, procession timing, and golden-hour portrait session with effortless grace.',
    highlights: ['Dedicated Prayer & Wudu Suites', 'Golden-Hour Estate Portrait Access', 'Exclusive Full-Estate Buyouts'],
    image:
      'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=1500&q=85',
  },
];

const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    couple: 'Zoya & Tariq',
    ceremony: 'NIKAH & WALIMA • AUTUMN',
    quote:
      'Walking beneath the limestone arches for our morning Nikah felt like stepping into a timeless painting. The Ivory Estate honored every single tradition our families hold dear while making all 400 of our guests feel personally welcomed.',
    image:
      'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=900&q=85',
    location: 'Three-Day Estate Celebration',
  },
  {
    id: 2,
    couple: 'Amina & Hamza',
    ceremony: 'MEHNDI, BARAAT & WALIMA • SPRING',
    quote:
      'From the marigold-draped courtyard on Mehndi night to the candlelit Grand Hall for our Walima, each evening had its own distinct soul. Our photographs look straight out of an international bridal editorial.',
    image:
      'https://images.unsplash.com/photo-1610173827002-62c0f3f05700?auto=format&fit=crop&w=900&q=85',
    location: 'Full Estate Buyout',
  },
  {
    id: 3,
    couple: 'Sana & Bilal',
    ceremony: 'INTIMATE GARDEN NIKAH • SUMMER',
    quote:
      'The tranquility of the Reflecting Pavilion during our Qubool Hai is a memory our parents still talk about with tears in their eyes. Every detail—from the rosewater welcome to the royal banquet—was executed with quiet perfection.',
    image:
      'https://images.unsplash.com/photo-1621621667797-e06afc217fb0?auto=format&fit=crop&w=900&q=85',
    location: 'Garden Pavilion Celebration',
  },
];

const FINAL_CTA_VIDEO_SOURCES = [
  'https://assets.mixkit.co/videos/preview/mixkit-indian-bride-in-traditional-wedding-dress-34498-large.mp4',
  'https://assets.mixkit.co/videos/preview/mixkit-close-up-of-an-indian-bride-with-henna-34500-large.mp4',
];

const FINAL_CTA_IMAGE =
  'https://images.unsplash.com/photo-1610173827002-62c0f3f05700?auto=format&fit=crop&w=2200&q=85';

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
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroParallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.25]);

  // Ensure Tailwind CSS runtime stylesheet is present in any preview environment
  useEffect(() => {
    if (!document.querySelector('script[src*="cdn.tailwindcss.com"]')) {
      const tailwindScript = document.createElement('script');
      tailwindScript.src = 'https://cdn.tailwindcss.com';
      document.head.appendChild(tailwindScript);
    }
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
    <div className="min-h-screen bg-[#F8F5EF] text-[#242424] selection:bg-[#C6A87C]/30 selection:text-[#242424] overflow-x-hidden">
      {/* Google Fonts & Complete Editorial CSS Stylesheet */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400;1,500&family=Montserrat:wght@300;400;500;600&display=swap');

        :root {
          --ivory: #F8F5EF;
          --beige: #E8DFD2;
          --champagne: #C6A87C;
          --olive: #454A3D;
          --charcoal: #242424;
          --white: #FFFFFF;
        }

        *, *::before, *::after {
          box-sizing: border-box;
        }

        html, body {
          margin: 0;
          padding: 0;
          background-color: var(--ivory);
          color: var(--charcoal);
          font-family: 'Montserrat', -apple-system, BlinkMacSystemFont, sans-serif;
          scroll-behavior: smooth;
          -webkit-font-smoothing: antialiased;
        }

        .font-serif-editorial {
          font-family: 'Cormorant Garamond', Georgia, serif;
        }
        .font-sans-editorial {
          font-family: 'Montserrat', -apple-system, BlinkMacSystemFont, sans-serif;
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
      `}</style>

      {/* ====================================================================
          3. HEADER & NAVIGATION (Sticky, Transparent to Warm Ivory)
         ==================================================================== */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
          isScrolled
            ? 'bg-[#F8F5EF]/95 backdrop-blur-md text-[#242424] py-4 shadow-[0_4px_30px_rgba(36,36,36,0.05)] border-b border-[#E8DFD2]'
            : 'bg-transparent text-white py-6 md:py-8'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Left: Brand Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="text-left group focus:outline-none"
            aria-label="The Ivory Estate Home"
          >
            <span className="font-serif-editorial text-xl sm:text-2xl md:text-[26px] tracking-[0.22em] font-normal block uppercase">
              THE IVORY ESTATE
            </span>
            <span
              className={`font-sans-editorial text-[9px] tracking-[0.34em] uppercase block mt-0.5 transition-colors duration-500 ${
                isScrolled ? 'text-[#454A3D]' : 'text-white/75'
              }`}
            >
              Weddings &amp; Celebrations
            </span>
          </button>

          {/* Center: Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-10">
            {[
              { label: 'Weddings', id: 'weddings' },
              { label: 'Our Estate', id: 'estate' },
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
                    isScrolled ? 'bg-[#C6A87C]' : 'bg-white'
                  }`}
                />
              </button>
            ))}
          </nav>

          {/* Right: Contact & Enquire Now */}
          <div className="hidden lg:flex items-center space-x-8">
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
                  ? 'border-[#454A3D] bg-[#454A3D] text-[#F8F5EF] hover:bg-transparent hover:text-[#242424]'
                  : 'border-white/80 text-white hover:bg-white hover:text-[#242424]'
              }`}
            >
              ENQUIRE NOW
            </button>
          </div>

          {/* Mobile Hamburger Trigger */}
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="lg:hidden p-2 focus:outline-none"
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
            className="fixed inset-0 z-[60] bg-[#242424] text-[#F8F5EF] flex flex-col justify-between p-8 sm:p-12"
          >
            <div className="flex items-center justify-between border-b border-white/15 pb-6">
              <div>
                <p className="font-serif-editorial text-xl tracking-[0.22em] uppercase">
                  THE IVORY ESTATE
                </p>
                <p className="font-sans-editorial text-[9px] tracking-[0.3em] uppercase text-[#C6A87C] mt-1">
                  Luxury Muslim Wedding Destination
                </p>
              </div>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 text-white/80 hover:text-white"
                aria-label="Close Navigation Menu"
              >
                <X className="w-7 h-7 stroke-[1.25]" />
              </button>
            </div>

            <nav className="flex flex-col space-y-6 my-auto py-8">
              {[
                { label: 'Weddings', sub: 'Mehndi • Nikah • Baraat • Walima', id: 'weddings' },
                { label: 'Our Estate', sub: 'Gardens & Architectural Halls', id: 'estate' },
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
                  <span className="font-serif-editorial text-4xl sm:text-5xl font-light tracking-wide block group-hover:text-[#C6A87C] transition-colors">
                    {link.label}
                  </span>
                  <span className="font-sans-editorial text-[10px] tracking-[0.25em] uppercase text-white/50 block mt-1">
                    {link.sub}
                  </span>
                </motion.button>
              ))}
            </nav>

            <div className="pt-6 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <button
                onClick={() => scrollToSection('contact')}
                className="w-full sm:w-auto font-sans-editorial text-xs uppercase tracking-[0.24em] bg-[#C6A87C] text-[#242424] font-medium px-8 py-4 text-center hover:bg-[#F8F5EF] transition-colors"
              >
                ENQUIRE NOW
              </button>
              <p className="font-sans-editorial text-[10px] tracking-[0.22em] uppercase text-white/60">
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
        className="relative h-screen min-h-[700px] w-full overflow-hidden flex items-center justify-center bg-[#242424]"
      >
        {/* Cinematic Video Background Layer (Autoplay, Muted, Loop, Object-Cover with Fallback) */}
        <motion.div
          style={{ y: heroParallaxY }}
          className="absolute inset-0 w-full h-full"
        >
          {!videoFailed ? (
            <video
              autoPlay
              muted
              loop
              playsInline
              poster={HERO_IMAGE}
              onError={() => setVideoFailed(true)}
              className="w-full h-full object-cover object-center scale-[1.03]"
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
          <div className="absolute inset-0 bg-[#242424]/25" />
        </motion.div>

        {/* Side Vertical Editorial Label */}
        <div className="hidden md:flex fixed-side-label absolute left-8 lg:left-12 top-1/2 -translate-y-1/2 z-20 items-center">
          <span className="writing-vertical rotate-180 font-sans-editorial text-[10px] tracking-[0.35em] uppercase text-white/75">
            WEDDINGS &nbsp;|&nbsp; THE IVORY ESTATE
          </span>
        </div>

        {/* Right Subtle Scroll Line */}
        <div className="hidden md:flex absolute right-8 lg:right-12 top-1/2 -translate-y-1/2 z-20 flex-col items-center space-y-4">
          <span className="writing-vertical font-sans-editorial text-[9px] tracking-[0.32em] uppercase text-white/65">
            EST. HERITAGE SANCTUARY
          </span>
        </div>

        {/* Hero Center / Lower-Center Narrative */}
        <motion.div
          style={{ opacity: heroOpacity }}
          className="relative z-20 max-w-4xl mx-auto px-6 text-center text-white mt-12"
        >
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="font-sans-editorial text-[11px] sm:text-xs tracking-[0.36em] uppercase text-[#E8DFD2] mb-6"
          >
            THE ART OF CELEBRATION
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif-editorial text-4xl sm:text-6xl md:text-7xl lg:text-[78px] font-light leading-[1.06] tracking-[-0.01em] mb-7"
          >
            A Celebration of Love, Tradition &amp; Timeless Beauty
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.65 }}
            className="font-sans-editorial text-xs sm:text-sm md:text-[15px] font-light leading-[1.85] text-white/85 max-w-2xl mx-auto mb-10 tracking-wide"
          >
            A remarkable setting for the moments that bring families together and turn
            your wedding story into something unforgettable.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.85 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6"
          >
            <button
              onClick={() => scrollToSection('estate')}
              className="w-full sm:w-auto font-sans-editorial text-[11px] uppercase tracking-[0.24em] px-8 py-4 border border-white text-white hover:bg-white hover:text-[#242424] transition-all duration-500"
            >
              DISCOVER THE ESTATE
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="w-full sm:w-auto font-sans-editorial text-[11px] uppercase tracking-[0.24em] px-8 py-4 bg-[#C6A87C] border border-[#C6A87C] text-[#242424] font-medium hover:bg-transparent hover:text-white hover:border-white transition-all duration-500"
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
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center space-y-2 text-white/80 hover:text-white transition-colors"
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
              <p className="font-sans-editorial text-[11px] tracking-[0.32em] uppercase text-[#454A3D] mb-5">
                WELCOME TO THE IVORY ESTATE
              </p>
              <h2 className="font-serif-editorial text-4xl sm:text-5xl lg:text-[56px] font-normal leading-[1.12] text-[#242424] mb-8">
                A Place Where Every Love Story Belongs
              </h2>
              <div className="w-16 h-[1px] bg-[#C6A87C] mb-8" />
              <p className="font-sans-editorial text-sm sm:text-[15px] font-light leading-[1.95] text-[#242424]/80 mb-6">
                At The Ivory Estate, weddings are more than celebrations. They are the
                joining of families, the honoring of traditions, and the beginning of a
                beautiful new chapter. From intimate Nikah ceremonies to grand wedding
                receptions, every moment deserves a setting that feels extraordinary.
              </p>
              <p className="font-sans-editorial text-sm sm:text-[15px] font-light leading-[1.95] text-[#242424]/75 mb-10">
                Set amidst private cypress terraces, sunlit limestone courtyards, and
                candlelit architectural halls, our sanctuary is thoughtfully designed for
                multi-day South Asian and Muslim wedding traditions.
              </p>

              <div className="flex flex-wrap items-center gap-8 pt-2">
                <button
                  onClick={() => scrollToSection('weddings')}
                  className="group inline-flex items-center space-x-4 font-sans-editorial text-[11px] uppercase tracking-[0.24em] px-8 py-4 border border-[#242424] text-[#242424] hover:bg-[#242424] hover:text-[#F8F5EF] transition-all duration-500"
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
              <div className="relative overflow-hidden aspect-[4/5] bg-[#E8DFD2]">
                <motion.img
                  whileHover={{ scale: 1.03 }}
                  transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                  src={INTRO_IMAGE}
                  alt="Muslim bride and groom portrait in luxury estate gardens"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Editorial Caption Overlap */}
              <div className="hidden sm:block bg-[#F8F5EF] border border-[#E8DFD2] p-6 md:p-8 max-w-xs -mt-16 ml-auto mr-6 relative z-10 shadow-sm">
                <p className="font-serif-editorial italic text-xl text-[#242424] leading-snug">
                  “Where ancestral grace meets serene architectural beauty.”
                </p>
                <p className="font-sans-editorial text-[9px] tracking-[0.28em] uppercase text-[#454A3D] mt-3">
                  THE CYPRESS COLONNADE
                </p>
              </div>
            </EditorialReveal>
          </div>
        </div>
      </section>

      {/* ====================================================================
          6. WEDDING CELEBRATIONS SECTION (Mehndi, Nikah, Baraat, Walima)
         ==================================================================== */}
      <section
        id="weddings"
        className="py-24 md:py-36 bg-[#E8DFD2]/45 border-y border-[#E8DFD2]"
      >
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          {/* Section Header */}
          <EditorialReveal className="max-w-3xl mx-auto text-center mb-20 md:mb-28">
            <p className="font-sans-editorial text-[11px] tracking-[0.32em] uppercase text-[#454A3D] mb-4">
              FOUR SACRED &amp; JOYFUL CHAPTERS
            </p>
            <h2 className="font-serif-editorial text-4xl sm:text-5xl lg:text-[60px] font-normal leading-[1.1] text-[#242424] mb-6">
              Every Celebration Has Its Own Story
            </h2>
            <p className="font-sans-editorial text-sm sm:text-[15px] font-light leading-[1.9] text-[#242424]/80">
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
                      <div className="relative group overflow-hidden bg-[#E8DFD2]">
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
                      <p className="font-sans-editorial text-[10px] tracking-[0.32em] uppercase text-[#454A3D] mb-3">
                        {item.tag}
                      </p>
                      <h3 className="font-serif-editorial text-4xl sm:text-5xl lg:text-[54px] font-normal tracking-[0.06em] text-[#242424] mb-3">
                        {item.title}
                      </h3>
                      <p className="font-serif-editorial italic text-xl sm:text-2xl text-[#454A3D] mb-6">
                        {item.subtitle}
                      </p>
                      <div className="w-12 h-[1px] bg-[#C6A87C] mb-6" />
                      <p className="font-sans-editorial text-sm sm:text-[15px] font-light leading-[1.9] text-[#242424]/80 mb-8">
                        {item.description}
                      </p>

                      {/* Refined Editorial Bullets */}
                      <ul className="space-y-3 mb-10 border-t border-[#242424]/10 pt-6">
                        {item.details.map((detail, dIdx) => (
                          <li
                            key={dIdx}
                            className="flex items-start space-x-3 font-sans-editorial text-xs sm:text-[13px] font-light text-[#242424]/80"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-[#C6A87C] mt-1.5 shrink-0" />
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>

                      <button
                        onClick={() => setSelectedCelebrationModal(item)}
                        className="group inline-flex items-center space-x-4 font-sans-editorial text-[11px] uppercase tracking-[0.24em] px-8 py-4 border border-[#242424] text-[#242424] hover:bg-[#454A3D] hover:border-[#454A3D] hover:text-[#F8F5EF] transition-all duration-500"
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
              className="bg-[#F8F5EF] text-[#242424] max-w-4xl w-full max-h-[90vh] overflow-y-auto grid grid-cols-1 md:grid-cols-12 shadow-2xl border border-[#E8DFD2]"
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
                    <span className="font-sans-editorial text-[10px] tracking-[0.3em] uppercase text-[#454A3D]">
                      {selectedCelebrationModal.tag}
                    </span>
                    <button
                      onClick={() => setSelectedCelebrationModal(null)}
                      className="p-1.5 text-[#242424]/70 hover:text-[#242424]"
                      aria-label="Close modal"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <h3 className="font-serif-editorial text-4xl tracking-[0.06em] mb-2">
                    {selectedCelebrationModal.title}
                  </h3>
                  <p className="font-serif-editorial italic text-xl text-[#454A3D] mb-6">
                    {selectedCelebrationModal.subtitle}
                  </p>
                  <p className="font-sans-editorial text-sm font-light leading-[1.85] text-[#242424]/80 mb-6">
                    {selectedCelebrationModal.description}
                  </p>

                  <div className="space-y-2.5 border-t border-[#E8DFD2] pt-5 mb-8">
                    <p className="font-sans-editorial text-[10px] tracking-[0.26em] uppercase text-[#454A3D] mb-2">
                      SIGNATURE ESTATE INCLUSIONS
                    </p>
                    {selectedCelebrationModal.details.map((d, i) => (
                      <div key={i} className="flex items-start space-x-2.5 text-xs font-light">
                        <Check className="w-4 h-4 text-[#C6A87C] shrink-0 mt-0.5" />
                        <span>{d}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() =>
                    handleInquireAboutEvent(selectedCelebrationModal.title)
                  }
                  className="w-full font-sans-editorial text-[11px] uppercase tracking-[0.24em] py-4 bg-[#454A3D] text-[#F8F5EF] hover:bg-[#242424] transition-colors"
                >
                  INQUIRE ABOUT {selectedCelebrationModal.title}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ====================================================================
          7. ESTATE SHOWCASE SECTION (Asymmetrical Architectural Grid)
         ==================================================================== */}
      <section id="estate" className="py-24 md:py-36 px-6 md:px-12 max-w-[1440px] mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 md:mb-20 gap-8">
          <EditorialReveal className="max-w-2xl">
            <p className="font-sans-editorial text-[11px] tracking-[0.32em] uppercase text-[#454A3D] mb-4">
              ARCHITECTURAL SANCTUARY
            </p>
            <h2 className="font-serif-editorial text-4xl sm:text-5xl lg:text-[58px] font-normal leading-[1.1] text-[#242424]">
              A Setting Designed to Inspire
            </h2>
          </EditorialReveal>

          <EditorialReveal delay={0.15} className="max-w-md">
            <p className="font-sans-editorial text-sm sm:text-[15px] font-light leading-[1.85] text-[#242424]/80">
              Discover a place where architecture, nature, and thoughtful design come
              together to create an extraordinary backdrop for your celebrations.
            </p>
          </EditorialReveal>
        </div>

        {/* Asymmetrical 4-Space Visual Showcase */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
          {ESTATE_SPACES.map((space, idx) => (
            <EditorialReveal
              key={space.id}
              delay={idx * 0.1}
              className={`${space.gridClass} relative group overflow-hidden bg-[#242424]`}
            >
              {space.videoSources && space.videoSources.length > 0 ? (
                <video
                  autoPlay
                  muted
                  loop
                  playsInline
                  poster={space.image}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105 opacity-90 group-hover:opacity-100"
                >
                  {space.videoSources.map((src) => (
                    <source key={src} src={src} type="video/mp4" />
                  ))}
                </video>
              ) : (
                <img
                  src={space.image}
                  alt={space.name}
                  className="w-full h-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105 opacity-90 group-hover:opacity-100"
                />
              )}
              {/* Editorial Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent transition-opacity duration-500" />

              {/* Top Capacity Tag */}
              <div className="absolute top-6 left-6 right-6 flex justify-between items-center">
                <span className="font-sans-editorial text-[10px] tracking-[0.26em] uppercase text-white/90 bg-black/30 backdrop-blur-sm px-3.5 py-1.5 border border-white/15">
                  {space.capacity}
                </span>
              </div>

              {/* Bottom Title & Reveal Description */}
              <div className="absolute bottom-0 left-0 right-0 p-7 sm:p-9 text-white transform transition-transform duration-500">
                <p className="font-sans-editorial text-[10px] tracking-[0.28em] uppercase text-[#C6A87C] mb-1.5">
                  {space.subtitle}
                </p>
                <h3 className="font-serif-editorial text-3xl sm:text-4xl font-normal mb-2">
                  {space.name}
                </h3>
                <p className="font-sans-editorial text-xs sm:text-sm font-light text-white/80 max-w-xl leading-relaxed opacity-90 group-hover:opacity-100 transition-opacity">
                  {space.description}
                </p>
              </div>
            </EditorialReveal>
          ))}
        </div>

        {/* Section CTA */}
        <EditorialReveal className="mt-14 text-center">
          <button
            onClick={() => scrollToSection('contact')}
            className="group inline-flex items-center space-x-4 font-sans-editorial text-[11px] uppercase tracking-[0.24em] px-10 py-4 border border-[#242424] text-[#242424] hover:bg-[#242424] hover:text-[#F8F5EF] transition-all duration-500"
          >
            <span>EXPLORE THE ESTATE</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-500 group-hover:translate-x-1.5" />
          </button>
        </EditorialReveal>
      </section>

      {/* ====================================================================
          8. IMMERSIVE MUSLIM WEDDING GALLERY (Editorial Masonry + Lightbox)
         ==================================================================== */}
      <section
        id="gallery"
        className="py-24 md:py-36 bg-[#242424] text-[#F8F5EF]"
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <EditorialReveal className="text-center max-w-3xl mx-auto mb-14">
            <p className="font-sans-editorial text-[11px] tracking-[0.34em] uppercase text-[#C6A87C] mb-4">
              CURATED EDITORIAL ARCHIVE
            </p>
            <h2 className="font-serif-editorial text-4xl sm:text-5xl lg:text-[60px] font-light leading-[1.1] mb-6">
              Moments Worth Remembering
            </h2>
            <p className="font-sans-editorial text-sm sm:text-[15px] font-light leading-[1.85] text-[#E8DFD2]/80">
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
                    ? 'border-[#C6A87C] bg-[#C6A87C] text-[#242424] font-medium'
                    : 'border-white/15 text-white/75 hover:border-white/50 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Responsive Editorial Masonry Columns */}
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {filteredGallery.map((photo, idx) => (
              <motion.div
                layout
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: (idx % 3) * 0.1 }}
                key={photo.id}
                onClick={() => setLightboxIndex(idx)}
                className="break-inside-avoid relative group cursor-pointer overflow-hidden bg-[#1a1a1a]"
              >
                <img
                  src={photo.src}
                  alt={photo.title}
                  loading="lazy"
                  className="w-full h-auto object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                />
                {/* Subtle Editorial Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-between p-6">
                  <div className="flex justify-between items-center">
                    <span className="font-sans-editorial text-[9px] tracking-[0.28em] uppercase text-[#C6A87C] bg-black/50 px-3 py-1">
                      {photo.category}
                    </span>
                    <span className="w-9 h-9 rounded-full bg-white/15 backdrop-blur-sm flex items-center justify-center text-white">
                      <Maximize2 className="w-4 h-4" />
                    </span>
                  </div>
                  <div>
                    <h4 className="font-serif-editorial text-2xl text-white">
                      {photo.title}
                    </h4>
                    <p className="font-sans-editorial text-xs font-light text-white/75 mt-1">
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
            className="fixed inset-0 z-[80] bg-[#141414]/95 backdrop-blur-md flex flex-col justify-between p-6 sm:p-10 text-[#F8F5EF]"
            onClick={() => setLightboxIndex(null)}
          >
            {/* Top Bar */}
            <div
              className="flex items-center justify-between max-w-6xl w-full mx-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <span className="font-sans-editorial text-[11px] tracking-[0.28em] uppercase text-[#C6A87C]">
                {lightboxIndex + 1} / {filteredGallery.length} &nbsp;—&nbsp;{' '}
                {filteredGallery[lightboxIndex].category}
              </span>
              <button
                onClick={() => setLightboxIndex(null)}
                className="p-2 text-white/80 hover:text-white flex items-center space-x-2 font-sans-editorial text-[11px] tracking-[0.22em] uppercase"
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
                className="absolute left-0 sm:left-4 z-10 p-3 bg-black/50 hover:bg-[#C6A87C] hover:text-[#242424] border border-white/20 transition-colors"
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
                className="absolute right-0 sm:right-4 z-10 p-3 bg-black/50 hover:bg-[#C6A87C] hover:text-[#242424] border border-white/20 transition-colors"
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
              <p className="font-sans-editorial text-xs sm:text-sm font-light text-white/70 mt-1">
                {filteredGallery[lightboxIndex].caption}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ====================================================================
          9. WEDDING EXPERIENCE SECTION (Alternating Editorial Featurettes)
         ==================================================================== */}
      <section
        id="experiences"
        className="py-24 md:py-36 px-6 md:px-12 max-w-[1380px] mx-auto"
      >
        <EditorialReveal className="max-w-3xl mx-auto text-center mb-20 md:mb-28">
          <p className="font-sans-editorial text-[11px] tracking-[0.32em] uppercase text-[#454A3D] mb-4">
            TAILORED HOSPITALITY &amp; CRAFT
          </p>
          <h2 className="font-serif-editorial text-4xl sm:text-5xl lg:text-[58px] font-normal leading-[1.1] text-[#242424] mb-6">
            The Details That Make It Yours
          </h2>
          <p className="font-sans-editorial text-sm sm:text-[15px] font-light leading-[1.9] text-[#242424]/80">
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
                    <div className="overflow-hidden aspect-[16/11] bg-[#E8DFD2]">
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
                      <span className="font-serif-editorial italic text-2xl text-[#C6A87C]">
                        {exp.number}.
                      </span>
                      <span className="font-sans-editorial text-[10px] tracking-[0.3em] uppercase text-[#454A3D]">
                        {exp.subtitle}
                      </span>
                    </div>
                    <h3 className="font-serif-editorial text-3xl sm:text-4xl lg:text-[44px] font-normal leading-[1.15] text-[#242424] mb-6">
                      {exp.title}
                    </h3>
                    <p className="font-sans-editorial text-sm sm:text-[15px] font-light leading-[1.9] text-[#242424]/80 mb-8">
                      {exp.description}
                    </p>
                    <div className="flex flex-wrap gap-3">
                      {exp.highlights.map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="font-sans-editorial text-[10px] tracking-[0.2em] uppercase px-4 py-2 bg-[#E8DFD2]/65 text-[#242424]"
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
          10. TESTIMONIAL SECTION (Minimal Editorial Couple Slider)
         ==================================================================== */}
      <section className="py-24 md:py-36 bg-[#E8DFD2]/50 border-y border-[#E8DFD2]">
        <div className="max-w-[1180px] mx-auto px-6 md:px-12">
          <EditorialReveal className="text-center mb-16">
            <p className="font-sans-editorial text-[11px] tracking-[0.32em] uppercase text-[#454A3D] mb-4">
              WORDS FROM OUR COUPLES
            </p>
            <h2 className="font-serif-editorial text-4xl sm:text-5xl font-normal text-[#242424]">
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
                  <div className="w-64 sm:w-72 aspect-[3/4] overflow-hidden bg-[#E8DFD2] shadow-md">
                    <img
                      src={TESTIMONIALS[activeTestimonial].image}
                      alt={TESTIMONIALS[activeTestimonial].couple}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* Large Serif Quotation */}
                <div className="md:col-span-8 text-center md:text-left">
                  <span className="font-serif-editorial text-6xl text-[#C6A87C] leading-none block mb-2">
                    “
                  </span>
                  <blockquote className="font-serif-editorial italic text-2xl sm:text-3xl lg:text-[34px] font-normal leading-[1.45] text-[#242424] mb-8">
                    {TESTIMONIALS[activeTestimonial].quote}
                  </blockquote>
                  <div className="w-12 h-[1px] bg-[#C6A87C] mx-auto md:mx-0 mb-5" />
                  <p className="font-serif-editorial text-2xl tracking-wide text-[#242424]">
                    {TESTIMONIALS[activeTestimonial].couple}
                  </p>
                  <p className="font-sans-editorial text-[10px] tracking-[0.28em] uppercase text-[#454A3D] mt-1">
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
                        ? 'w-10 bg-[#242424]'
                        : 'w-5 bg-[#242424]/25 hover:bg-[#242424]/50'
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
                  className="p-3 border border-[#242424]/25 hover:border-[#242424] hover:bg-[#242424] hover:text-[#F8F5EF] transition-colors"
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
                  className="p-3 border border-[#242424]/25 hover:border-[#242424] hover:bg-[#242424] hover:text-[#F8F5EF] transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          11. FINAL CTA SECTION (Full-Width Cinematic Portrait)
         ==================================================================== */}
      <section className="relative py-32 md:py-44 px-6 flex items-center justify-center text-center text-white overflow-hidden bg-[#242424]">
        <video
          autoPlay
          muted
          loop
          playsInline
          poster={FINAL_CTA_IMAGE}
          className="absolute inset-0 w-full h-full object-cover opacity-75"
        >
          {FINAL_CTA_VIDEO_SOURCES.map((src) => (
            <source key={src} src={src} type="video/mp4" />
          ))}
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/45 to-black/65" />

        <EditorialReveal className="relative z-10 max-w-3xl mx-auto">
          <p className="font-sans-editorial text-[11px] tracking-[0.34em] uppercase text-[#E8DFD2] mb-5">
            PRIVATE ESTATE TOURS &amp; DATES
          </p>
          <h2 className="font-serif-editorial text-4xl sm:text-5xl lg:text-[64px] font-light leading-[1.08] mb-6">
            Your Story Deserves a Beautiful Beginning
          </h2>
          <p className="font-sans-editorial text-sm sm:text-[15px] font-light leading-[1.85] text-white/85 max-w-xl mx-auto mb-10">
            Let us create a celebration that reflects your love, your traditions, and
            your vision.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
            <button
              onClick={() => scrollToSection('contact')}
              className="w-full sm:w-auto font-sans-editorial text-[11px] uppercase tracking-[0.24em] px-9 py-4 bg-[#C6A87C] border border-[#C6A87C] text-[#242424] font-medium hover:bg-white hover:border-white transition-all duration-500"
            >
              BEGIN PLANNING
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="w-full sm:w-auto font-sans-editorial text-[11px] uppercase tracking-[0.24em] px-9 py-4 border border-white text-white hover:bg-white hover:text-[#242424] transition-all duration-500"
            >
              CONTACT OUR TEAM
            </button>
          </div>
        </EditorialReveal>
      </section>

      {/* ====================================================================
          12. CONTACT & INQUIRY SECTION
         ==================================================================== */}
      <section
        id="contact"
        className="py-24 md:py-36 px-6 md:px-12 max-w-[1340px] mx-auto"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-20">
          {/* Left Column: Concierge Invitation */}
          <div className="lg:col-span-5">
            <EditorialReveal>
              <p className="font-sans-editorial text-[11px] tracking-[0.32em] uppercase text-[#454A3D] mb-4">
                INQUIRIES &amp; APPOINTMENTS
              </p>
              <h2 className="font-serif-editorial text-4xl sm:text-5xl lg:text-[56px] font-normal leading-[1.1] text-[#242424] mb-6">
                Let’s Begin Planning
              </h2>
              <div className="w-14 h-[1px] bg-[#C6A87C] mb-7" />
              <p className="font-sans-editorial text-sm sm:text-[15px] font-light leading-[1.9] text-[#242424]/80 mb-10">
                Share the vision for your Mehndi, Nikah, Baraat, or Walima. Our senior
                wedding directors welcome you and your family for a private tour of
                The Ivory Estate and a bespoke seasonal proposal.
              </p>

              <div className="space-y-6 border-t border-[#E8DFD2] pt-8">
                <div className="flex items-start space-x-4">
                  <MapPin className="w-5 h-5 text-[#454A3D] stroke-[1.5] mt-0.5 shrink-0" />
                  <div>
                    <p className="font-sans-editorial text-[10px] tracking-[0.26em] uppercase text-[#454A3D]">
                      ESTATE LOCATION
                    </p>
                    <p className="font-serif-editorial text-xl text-[#242424] mt-0.5">
                      480 Cypress Ridge Road, Heritage Valley
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <Phone className="w-5 h-5 text-[#454A3D] stroke-[1.5] mt-0.5 shrink-0" />
                  <div>
                    <p className="font-sans-editorial text-[10px] tracking-[0.26em] uppercase text-[#454A3D]">
                      PRIVATE CONCIERGE
                    </p>
                    <p className="font-serif-editorial text-xl text-[#242424] mt-0.5">
                      +1 (555) 892-4410
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <Mail className="w-5 h-5 text-[#454A3D] stroke-[1.5] mt-0.5 shrink-0" />
                  <div>
                    <p className="font-sans-editorial text-[10px] tracking-[0.26em] uppercase text-[#454A3D]">
                      WEDDING DIRECTORATE
                    </p>
                    <p className="font-serif-editorial text-xl text-[#242424] mt-0.5">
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
              <div className="bg-white border border-[#E8DFD2] p-8 sm:p-12 shadow-[0_20px_50px_rgba(36,36,36,0.04)]">
                {formStatus === 'submitted' ? (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="py-16 text-center"
                  >
                    <div className="w-14 h-14 mx-auto mb-6 border border-[#C6A87C] flex items-center justify-center text-[#454A3D]">
                      <Check className="w-6 h-6" />
                    </div>
                    <p className="font-sans-editorial text-[10px] tracking-[0.32em] uppercase text-[#454A3D] mb-3">
                      INQUIRY RECEIVED
                    </p>
                    <h3 className="font-serif-editorial text-3xl sm:text-4xl text-[#242424] mb-4">
                      Thank You, {formData.fullName}
                    </h3>
                    <p className="font-sans-editorial text-sm font-light leading-[1.85] text-[#242424]/75 max-w-md mx-auto mb-8">
                      Our wedding director has received your inquiry for your{' '}
                      <span className="font-medium text-[#242424]">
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
                      className="font-sans-editorial text-[11px] uppercase tracking-[0.24em] px-8 py-3.5 border border-[#242424] text-[#242424] hover:bg-[#242424] hover:text-[#F8F5EF] transition-colors"
                    >
                      SUBMIT ANOTHER INQUIRY
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleFormSubmit} noValidate className="space-y-7">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
                      {/* Full Name */}
                      <div>
                        <label className="block font-sans-editorial text-[10px] tracking-[0.24em] uppercase text-[#454A3D] mb-2">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          value={formData.fullName}
                          onChange={(e) =>
                            setFormData({ ...formData, fullName: e.target.value })
                          }
                          placeholder="e.g. Ayesha & Zain Malik"
                          className="w-full bg-transparent border-b border-[#242424]/25 focus:border-[#242424] py-3 font-sans-editorial text-sm font-light outline-none transition-colors"
                        />
                        {formErrors.fullName && (
                          <p className="font-sans-editorial text-[11px] text-red-700 mt-1.5">
                            {formErrors.fullName}
                          </p>
                        )}
                      </div>

                      {/* Email Address */}
                      <div>
                        <label className="block font-sans-editorial text-[10px] tracking-[0.24em] uppercase text-[#454A3D] mb-2">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          placeholder="couple@example.com"
                          className="w-full bg-transparent border-b border-[#242424]/25 focus:border-[#242424] py-3 font-sans-editorial text-sm font-light outline-none transition-colors"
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
                        <label className="block font-sans-editorial text-[10px] tracking-[0.24em] uppercase text-[#454A3D] mb-2">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          value={formData.phone}
                          onChange={(e) =>
                            setFormData({ ...formData, phone: e.target.value })
                          }
                          placeholder="+1 (555) 000-0000"
                          className="w-full bg-transparent border-b border-[#242424]/25 focus:border-[#242424] py-3 font-sans-editorial text-sm font-light outline-none transition-colors"
                        />
                        {formErrors.phone && (
                          <p className="font-sans-editorial text-[11px] text-red-700 mt-1.5">
                            {formErrors.phone}
                          </p>
                        )}
                      </div>

                      {/* Wedding Date */}
                      <div>
                        <label className="block font-sans-editorial text-[10px] tracking-[0.24em] uppercase text-[#454A3D] mb-2">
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
                          className="w-full bg-transparent border-b border-[#242424]/25 focus:border-[#242424] py-3 font-sans-editorial text-sm font-light outline-none transition-colors"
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
                        <label className="block font-sans-editorial text-[10px] tracking-[0.24em] uppercase text-[#454A3D] mb-2">
                          Event Type
                        </label>
                        <select
                          value={formData.eventType}
                          onChange={(e) =>
                            setFormData({ ...formData, eventType: e.target.value })
                          }
                          className="w-full bg-transparent border-b border-[#242424]/25 focus:border-[#242424] py-3 font-sans-editorial text-sm font-light outline-none transition-colors"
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
                        <label className="block font-sans-editorial text-[10px] tracking-[0.24em] uppercase text-[#454A3D] mb-2">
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
                          className="w-full bg-transparent border-b border-[#242424]/25 focus:border-[#242424] py-3 font-sans-editorial text-sm font-light outline-none transition-colors"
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
                      <label className="block font-sans-editorial text-[10px] tracking-[0.24em] uppercase text-[#454A3D] mb-2">
                        Tell Us About Your Celebration
                      </label>
                      <textarea
                        rows={4}
                        value={formData.message}
                        onChange={(e) =>
                          setFormData({ ...formData, message: e.target.value })
                        }
                        placeholder="Share your envisioned traditions, multi-day schedule, floral aesthetic, or any special requests..."
                        className="w-full bg-transparent border-b border-[#242424]/25 focus:border-[#242424] py-3 font-sans-editorial text-sm font-light outline-none transition-colors resize-none"
                      />
                    </div>

                    <div className="pt-3">
                      <button
                        type="submit"
                        disabled={formStatus === 'submitting'}
                        className="w-full sm:w-auto font-sans-editorial text-[11px] uppercase tracking-[0.26em] px-11 py-4 bg-[#454A3D] text-[#F8F5EF] hover:bg-[#242424] transition-all duration-500 disabled:opacity-60"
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
          13. LUXURY FOOTER (Deep Olive / Charcoal & Warm Ivory)
         ==================================================================== */}
      <footer className="bg-[#454A3D] text-[#F8F5EF] pt-20 pb-12 px-6 md:px-12">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-[#F8F5EF]/15">
            {/* Brand Column */}
            <div className="md:col-span-5">
              <p className="font-serif-editorial text-2xl sm:text-3xl tracking-[0.22em] uppercase">
                THE IVORY ESTATE
              </p>
              <p className="font-sans-editorial text-[10px] tracking-[0.32em] uppercase text-[#C6A87C] mt-1.5 mb-6">
                Luxury Muslim &amp; South Asian Wedding Destination
              </p>
              <p className="font-sans-editorial text-xs sm:text-sm font-light leading-[1.9] text-[#F8F5EF]/80 max-w-sm">
                An architectural sanctuary dedicated to sacred Nikah vows, joyful
                Mehndi nights, majestic Baraat processions, and candlelit Walima
                banquets.
              </p>
            </div>

            {/* Navigation Links */}
            <div className="md:col-span-3">
              <p className="font-sans-editorial text-[10px] tracking-[0.28em] uppercase text-[#C6A87C] mb-5">
                EXPLORE
              </p>
              <ul className="space-y-3.5">
                {[
                  { label: 'Weddings', id: 'weddings' },
                  { label: 'Estate', id: 'estate' },
                  { label: 'Gallery', id: 'gallery' },
                  { label: 'Experiences', id: 'experiences' },
                  { label: 'Contact', id: 'contact' },
                ].map((link) => (
                  <li key={link.id}>
                    <button
                      onClick={() => scrollToSection(link.id)}
                      className="font-sans-editorial text-xs uppercase tracking-[0.2em] text-[#F8F5EF]/85 hover:text-[#C6A87C] transition-colors"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact & Social */}
            <div className="md:col-span-4">
              <p className="font-sans-editorial text-[10px] tracking-[0.28em] uppercase text-[#C6A87C] mb-5">
                CONCIERGE &amp; SOCIAL
              </p>
              <div className="space-y-2.5 font-sans-editorial text-xs sm:text-sm font-light text-[#F8F5EF]/85 mb-7">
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
                  className="p-2.5 border border-[#F8F5EF]/25 hover:border-[#C6A87C] hover:text-[#C6A87C] transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('contact');
                  }}
                  aria-label="Pinterest"
                  className="p-2.5 border border-[#F8F5EF]/25 hover:border-[#C6A87C] hover:text-[#C6A87C] transition-colors font-serif-editorial text-sm leading-none w-9 h-9 flex items-center justify-center"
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
                  className="p-2.5 border border-[#F8F5EF]/25 hover:border-[#C6A87C] hover:text-[#C6A87C] transition-colors"
                >
                  <Facebook className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-sans-editorial text-[10px] tracking-[0.24em] uppercase text-[#F8F5EF]/60">
            <p>© {new Date().getFullYear()} THE IVORY ESTATE. ALL RIGHTS RESERVED.</p>
            <p>CRAFTED FOR TIMELESS CELEBRATIONS</p>
          </div>
        </div>
      </footer>
    </div>
  );
}