# Broken Tees 3D Booking Web App - Walkthrough

We have developed a premium, modern, cinematic, and interactive 3D event booking website for **Broken Tees Mobile Fun** ("We Bring the Fun. You Make the Memories. Real Golf. Real Fun. Anywhere.").

## 📂 Project Architecture

Here is the completed folder structure for the project:

```
src/
├── components/
│   ├── CustomCursor.tsx    - Magnetic custom mouse follower cursor
│   ├── Footer.tsx          - Luxury dark footer with flyer details & newsletter
│   ├── Loader.tsx          - Circular progress loader with spinning golf ball
│   ├── Navbar.tsx          - Floating glassmorphic header (hide-on-scroll)
│   ├── SEO.tsx             - Dynamic header SEO tags injector
│   └── SmoothScroll.tsx    - Lenis scrolling integration
├── store/
│   └── useBookingStore.ts  - Zustand store managing step state & pricing math
├── three/
│   ├── EnvironmentParticles.tsx - Floating grass sparks particle simulation
│   ├── GolfBall.tsx             - 3D golf ball with pixel-perfect normal-mapped dimples
│   ├── GolfTee.tsx              - Glowing neon green support tee mesh
│   ├── GolfClub.tsx             - 3D Driver golf club (grip, graphite shaft, titanium clubhead)
│   └── GolfScene.tsx            - Canvas setup, lights, fairway turf green, OrbitControls
├── pages/
│   ├── About.tsx           - Narrative, dimensions specs, timeline
│   ├── Booking.tsx         - Multi-step checkout wizard & confirmation panels
│   ├── Contact.tsx         - Flyer contacts, working hours, inquiry form
│   ├── Events.tsx          - Grid of 10 customized event details
│   ├── FAQ.tsx             - Animated accordion answers
│   ├── Gallery.tsx         - Category tags, masonry, lightbox
│   ├── Home.tsx            - Immersive hero, why choose us, CTA, statistics
│   ├── Privacy.tsx         - User security policy
│   └── Terms.tsx           - Rental rules & liabilities policy
├── App.tsx                 - Router coordinator
└── index.css               - Tailwind v4 theme, font variables, luxury styling
```

---

## 🛠️ Tech Stack & Key Implementations

### 1. Interactive 3D Experience (React Three Fiber)
- **Pixel-Perfect Golf Ball (`src/three/GolfBall.tsx`)**: Generates a dynamic normal map calculating inward-facing spherical normals pixel-by-pixel. Applied to a `MeshPhysicalMaterial` for high-gloss clearcoat reflections.
- **Driver Golf Club (`src/three/GolfClub.tsx`)**: Models a modern club complete with a leather-texture grip handle, steel shaft, graphite connector, and carbon driver clubhead resting beside the tee.
- **Golf Fairway Turf Floor (`src/three/GolfScene.tsx`)**: Renders a dark green circular fairway turf underneath the tee, framed by a neon-green glowing perimeter ring.

### 2. Multi-Step Booking Wizard (`src/pages/Booking.tsx`)
- Coordinates 6 interactive steps:
  1. **Event Type**: Choose Weddings, Corporate, Birthdays, etc.
  2. **Tee Box Package**: Select Red (2h), White (4h), Blue (6h), or Custom hours.
  3. **Date & Time**: Select target dates and hourly slots.
  4. **Venue details**: Estimating guests and adding extra hours.
  5. **Contact info**: Form field details.
  6. **Invoice & Summary**: Shows dynamic cost calculator linked to Zustand.
- Includes a mock payment card validation drawer and a checkmark overlay.

### 3. Animations & Scroll (GSAP, Framer Motion, Lenis)
- **Lenis Smooth Scroll**: Butter-smooth inertial scrolling physics.
- **Framer Motion**: Handles loader percentage counts, mobile menu drawers, step sliding tabs, active navbar indicators, and photo lightbox modals.
- **GSAP ScrollTriggers**: Animates statistics counters once scrolled into view.

---

## 🚀 Running the Project Locally

### 1. Install Dependencies
Run the package installation:
```bash
npm install
```

### 2. Run Dev Server
Launch Vite:
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 3. Production Build
Bundle code assets:
```bash
npm run build
```
The output builds into the `/dist` directory, fully optimized, lazy-loaded, and ready for deployment.
