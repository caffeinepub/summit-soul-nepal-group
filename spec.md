# Summit Soul Nepal Group

## Current State
Fully built cinematic corporate website with: Navbar, Hero (SVG mountains, text-only), Brand Ecosystem (4 icon cards), Stats, Vision & Mission, Roadmap, Partnership form, Testimonials, Contact, Footer. Uses framer-motion for entry animations. No intro splash screen. No real photos anywhere.

## Requested Changes (Diff)

### Add
- Full-screen intro splash/loading animation: logo reveal with cinematic fade, brand name typing/reveal effect, then smooth transition into the main site
- Hero background: real photographic image (Himalayan aerial drone shot) as full-screen background with dark overlay
- Brand cards: each card now has a photo header image showing the relevant activity (mountaineering, camping, skydiving, paragliding)
- New photo gallery section between Testimonials and Contact: 4-image grid showcasing Nepal adventure imagery (trekking forest, sunrise Annapurna, ice climbing, plus one brand image)
- Scroll-triggered animations upgraded: staggered fade+slide for all section entries, parallax depth on hero image

### Modify
- Hero section: replace SVG mountain with full-bleed photo background + dark gradient overlay; keep all text/CTAs
- EcosystemSection brand cards: add photo thumbnail at top of each card before the icon/text content
- StatsSection: enhance with subtle background texture

### Remove
- Nothing removed

## Implementation Plan
1. Add IntroSplash component: full-screen overlay with logo + brand name animation (framer-motion), auto-dismisses after ~2.8s, stores dismissed state so it only shows once per session
2. Hero: use `/assets/generated/hero-himalaya-aerial.dim_1920x1080.jpg` as CSS background-image with dark overlay
3. Brand cards: add `<img>` thumbnail (h-40 cover) at top of each card using the 4 brand images
4. Add GallerySection component with 4-image masonry/grid using gallery images
5. Wire IntroSplash into App render before main content using AnimatePresence
