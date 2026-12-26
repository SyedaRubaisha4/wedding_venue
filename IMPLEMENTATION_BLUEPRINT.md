# The Ivory Estate — Implementation Blueprint

## Reference and implementation

- Reference: `https://wedding-venue-three.vercel.app/`
- Implementation: this Vite/React application
- Route inventory: the reference is a single-page editorial website. Navigation uses in-page anchors rather than separate routes.

## Sitemap

- Home / Hero
- Introduction
- Weddings (`Mehndi`, `Nikah`, `Baraat`, `Walima`)
- Editorial gallery
- Experiences / hospitality
- Testimonials
- Planning call-to-action
- Inquiry / contact
- Footer

## Section map

1. Fixed transparent header; becomes a warm-ivory backdrop after scrolling.
2. Full-height cinematic hero with video/fallback imagery, editorial title, two CTAs, and scroll cue.
3. Introduction with editorial copy and image composition.
4. Alternating four-chapter wedding celebration presentation.
5. Filterable editorial gallery with lightbox and keyboard controls.
6. Three-column/stacked experience features.
7. Testimonial carousel.
8. Full-width planning CTA.
9. Contact form and estate contact details.
10. Multi-column footer.

## Visual system

- Primary ivory: `#F3EBDD`
- Alternate ivory/beige: `#E7D8C2`
- Champagne: `#C6A66B`
- Midnight navy: `#263B4A`
- Navy alternate: `#3A5062`
- Primary serif: Cormorant Garamond
- Utility sans: Montserrat
- Headings are high-contrast editorial serif; labels and controls use widely tracked uppercase sans-serif.

## Component inventory

- Editorial reveal
- Header/navigation
- Mobile full-screen menu
- Hero
- Introduction
- Celebration chapters
- Filterable gallery/lightbox
- Experience features
- Testimonial carousel
- Planning CTA
- Validated inquiry form
- Footer

## Interactions

- Smooth in-page navigation
- Header state on scroll
- Mobile menu scroll lock
- Gallery category filtering
- Gallery lightbox with Escape and arrow-key navigation
- Celebration detail modal
- Testimonial previous/next and direct selection
- Form validation and submission state
- Scroll-triggered reveal animations
- Luxury entrance preloader
- Fine-pointer custom cursor
- Hero perspective response to pointer position
- Lazy-loaded procedural Three.js architectural venue
- Reduced-motion fallback

## Implemented animation direction

The upgrade adds coordinated reveal timelines, a cinematic entrance, lightweight
pointer depth, and a live procedural pavilion scene rather than a flat image
presented as 3D. Heavy scene code is dynamically imported. Fine-pointer effects
are disabled for coarse/touch input and reduced-motion preferences are respected.

## Responsive behavior

- Desktop navigation appears at extra-large breakpoint; tablet/mobile uses the full-screen menu.
- Editorial sections reduce from multi-column to stacked layouts.
- Mobile form fields become full-width and inputs avoid automatic zoom.
- The hero and overlay remain usable at short mobile heights.

## Component quality-control checklist

- Header/navigation: dimensional floating surface, scroll transformation, desktop and mobile navigation, active hover states, and menu scroll lock reviewed.
- Hero: cinematic media fallback, layered readability, responsive text hierarchy, pointer depth, and scroll cue reviewed.
- Introduction: editorial image/text composition and reveal motion reviewed.
- Procedural venue: lazy-loaded Three.js pavilion, pointer camera response, resize handling, resource cleanup, and WebGL fallback behavior reviewed.
- Celebration chapters: real estate content preserved, detail modal, inquiry handoff, and responsive chapter layouts reviewed.
- Gallery: filtering, keyboard and button lightbox navigation, Escape close behavior, lazy imagery, and dimensional hover treatment reviewed.
- Experiences: editorial feature content, imagery, highlights, and dimensional presentation reviewed.
- Testimonials: carousel transitions, direct selection, and readable editorial presentation reviewed.
- Planning CTA: full-width cinematic close and responsive action behavior reviewed.
- Inquiry form: fields, validation, submission state, and event prefill behavior reviewed.
- Footer: estate/contact/social content and responsive closing layout reviewed.
- Accessibility/performance: reduced-motion behavior, coarse-pointer behavior, keyboard lightbox controls, lazy imagery, and responsive overflow reviewed.

## Assets

The implementation uses optimized local wedding imagery and local hero video under `public/`, with a poster/fallback image for video failures.

