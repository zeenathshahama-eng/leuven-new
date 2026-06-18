# Leuven International — Technical Specification

## Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| react | ^19.1 | UI framework |
| react-dom | ^19.1 | DOM renderer |
| react-router-dom | ^7.6 | Multi-page routing (Home, About, Products, Brands, Distribution, Quality, Contact, Partner) |
| vite | ^6.3 | Build tool |
| @vitejs/plugin-react | ^4.5 | Vite React integration |
| typescript | ^5.8 | Type safety |
| tailwindcss | ^4.1 | Utility-first CSS |
| @tailwindcss/vite | ^4.1 | Tailwind Vite plugin |
| gsap | ^3.13 | Animation engine (ScrollTrigger, SplitText plugins) |
| lenis | ^1.3 | Smooth scroll with inertia |
| react-countup | ^6.5 | Animated stat counters |
| lucide-react | ^0.511 | Icon library (Menu, X, Play, ArrowRight, Grid3X3, Info, Handshake, Phone, Mail, MapPin, Clock, ChevronRight, ExternalLink) |

**Font Loading**: Times (system serif) and Inter (Google Fonts, weights 300/400/500/700) loaded via `<link>` in `index.html` — no npm package needed.

---

## Component Inventory

### Layout

| Component | Source | Reuse |
|-----------|--------|-------|
| Navigation | Custom | All pages — transparent-to-solid scroll transition, mobile hamburger overlay |
| Footer | Custom | All pages — 4-column link grid + bottom bar |
| CustomCursor | Custom | All pages — 12px circle with lerp tracking, hover expansion, hidden on touch |
| ScrollToSection | Custom utility | All pages — smooth scroll to anchor IDs via Lenis |

### Sections (Home Page)

| Component | Source | Notes |
|-----------|--------|-------|
| HeroSection | Custom | Video background, 3D headline entrance, 3 nav cards |
| MissionSection | Custom | 3-column editorial layout (4+4+4), slide-in animations |
| ProductGridSection | Custom | 3 hover-reveal cards with background image fade |
| StatsSection | Custom | 3 stat counters + distributor carousel + marquee |
| FeaturedBrandSection | Custom | 2-column brand showcase with amber accent |
| TestimonialsSection | Custom | Centered video with play button overlay |
| PartnerLogosSection | Custom | Infinite auto-scroll logo carousel |
| ContactCTASection | Custom | Circular image + contact grid + integrated footer |

### Reusable Components

| Component | Source | Used By |
|-----------|--------|---------|
| SectionLabel | Custom | Every section — gold/amber uppercase label with Inter 14px |
| AnimatedHeading | Custom | Multiple sections — scroll-triggered fade/slide entrance |
| NavCard | Custom | HeroSection — icon + heading + description card |
| ProductCard | Custom | ProductGridSection — hover-driven background image reveal |
| StatCounter | Custom (wraps react-countup) | StatsSection — circular image + animated number |
| ImageCarousel | Custom | StatsSection — CSS-rotating circular image orbit |
| LogoCarousel | Custom | PartnerLogosSection — infinite translateX loop, pause-on-hover |
| MarqueeText | Custom | StatsSection — continuous horizontal text scroll |
| PlayButton | Custom | TestimonialsSection — golden circle with play icon |
| ContactDetail | Custom | ContactCTASection — label + value pair |
| HexagonFrame | Custom (SVG) | ContactCTASection — decorative rotating hexagon border |
| ScrollReveal | Custom (GSAP wrapper) | All sections — reusable scroll-triggered entrance pattern |

### Hooks

| Hook | Purpose |
|------|---------|
| useLenis | Initialize Lenis smooth scroll, integrate with GSAP ScrollTrigger |
| useCustomCursor | Mouse position tracking with lerp smoothing, hover state detection |

---

## Animation Implementation

| Animation | Library | Implementation Approach | Complexity |
|-----------|---------|------------------------|------------|
| 3D headline entrance | GSAP + SplitText | SplitText breaks headline into lines; each line animated from rotateX(-90deg)/translateY(50px) with 1200ms duration, 150ms stagger, perspective 1200px on parent. Custom cubic-bezier [0.316, -0.015, 0.018, 1.02] | **High** 🔒 |
| Hero subtitle entrance | GSAP | Fade + translateY(30px→0), 800ms, delay 600ms after headline trigger | Low |
| Nav cards entrance | GSAP | Fade + translateY(40px→0), 600ms, 100ms stagger, delay 1000ms | Low |
| **Scroll-triggered reveals (reusable)** | GSAP ScrollTrigger | ScrollReveal component: configurable direction (left/right/up), distance, duration. Trigger at viewport enter with once:true | Medium |
| Mission identity slide-in | GSAP ScrollTrigger | translateX(-60px→0), 800ms | Low |
| Mission description fade-in | GSAP ScrollTrigger | Fade + translateY(20px→0), 600ms, 200ms delay | Low |
| Mission image reveal | GSAP ScrollTrigger | Fade + scale(1.05→1), 1000ms | Low |
| Product cards entrance | GSAP ScrollTrigger | translateY(60px→0), 800ms, 150ms stagger | Medium |
| Product card hover reveal | CSS transitions | Background image opacity 0→1 (0.6s), card translateY(-8px), arrow translateX(8px). Pure CSS :hover + transition | Low |
| Stats counter | react-countup | Count from 0 to target over 2000ms, ease-out. Triggered by ScrollTrigger once on viewport enter | Low |
| Stats entrance | GSAP ScrollTrigger | translateY(40px→0), 600ms, 150ms stagger | Low |
| Distributor carousel rotation | CSS @keyframes | Continuous rotate(0→360deg), 60s linear infinite. Images positioned absolutely at orbit radius | Medium |
| Scrolling text marquee | CSS @keyframes | translateX(0→-50%), 30s linear infinite. Content duplicated for seamless loop | Low |
| Featured brand entrance | GSAP ScrollTrigger | Left column: translateX(-40px→0), right column: translateX(40px→0), 800ms, 200ms delay | Medium |
| Testimonial section entrance | GSAP ScrollTrigger | Fade + translateY(40px→0), 800ms | Low |
| Video play button hover | CSS transition | Scale 1→1.1, background opacity increase | Low |
| Partner logo auto-scroll | CSS @keyframes | translateX(0→-50%), ~40s linear infinite. Logo set duplicated. Pause on section hover via animation-play-state | Medium |
| Partner logo grayscale hover | CSS transition | filter: grayscale(100%)→grayscale(0%), 0.4s ease | Low |
| Contact circular image entrance | GSAP ScrollTrigger | Scale(0.8→1) + fade, 1000ms, custom overshoot ease | Medium |
| Hexagon frame rotation | CSS @keyframes | Continuous rotate(0→360deg), 60s linear infinite | Low |
| Contact details entrance | GSAP ScrollTrigger | translateY(20px→0), 600ms, 100ms stagger | Low |
| Custom cursor tracking | rAF + lerp | requestAnimationFrame loop with 0.15 lerp factor. CSS transitions for hover state (12px→48px) | Medium |
| Nav background transition | CSS transition | Background transparent → rgba(10,10,10,0.9) with backdrop-filter blur, 0.4s ease | Low |

---

## State & Logic

### Custom Cursor Architecture

The cursor uses a refs-only approach — mouse position stored in a `useRef` (not state) and updated via `requestAnimationFrame` with lerp interpolation. Hover detection adds/removes a CSS class for expanded state. Completely hidden on touch devices via matchMedia pointer:coarse check.

### Lenis + GSAP ScrollTrigger Integration

Lenis must be connected to GSAP's ticker for synced scroll handling. ScrollTrigger.refresh() called after all page images load to recalculate trigger positions. On page navigation, Lenis scroll position resets to top before new page mounts.

### Video Playback (Testimonials)

Play button toggles video play/pause via ref. On play, button fades out (GSAP opacity→0); on pause/ended, button fades back in. Video element uses native HTML5 `<video>` with preload="metadata".

### Stats Counter Trigger

react-countup start triggered by a ref flag set by GSAP ScrollTrigger onEnter callback. Once started, flag prevents re-triggering.

---

## Other Key Decisions

### React Router for Multi-Page

8 pages (Home, About, Products, Brands, Distribution, Quality, Contact, Partner) require React Router with page-level route definitions. Scroll-to-section behavior on Home uses hash anchors (#products, #mission, #contact) handled via Lenis smooth scroll. Navigation between pages uses standard `<Link>` components.

### SVG Hexagon Frame

The decorative hexagon around the contact circular image is an inline SVG with 1px stroke. CSS animation applies to the SVG container for continuous rotation — no JS animation library needed.

### Logo Carousel Duplication Strategy

Partner logos rendered twice in DOM (set 1 + set 2) for seamless infinite scroll via CSS translateX. Same technique used for the marquee text divider in StatsSection.

### Video Assets Strategy

Hero background video and testimonial video are loaded as static files in `/public/videos/`. Hero video uses `autoPlay muted loop playsInline` attributes. A fallback static image (hero-fallback-image) displays while video loads.
