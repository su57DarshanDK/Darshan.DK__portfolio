# Darshan DK — Cinematic Developer Portfolio

A dark-mode, single-page React portfolio for **Darshan DK** (Computer Science & Engineering student at New Horizon College of Engineering), built with **React 19**, **Vite 8**, **Tailwind CSS v4**, and **Lucide React**.

- **GitHub Repository:** https://github.com/su57DarshanDK/Darshan.DK__portfolio
- **Local Dev URL:** `http://localhost:5173/`

---

## Tech Stack & Dependencies

From `package.json`:

- **Framework:** `react` (`^19.3.1`), `react-dom` (`^19.3.1`)
- **Build Tool:** `vite` (`^8.3.6`), `@vitejs/plugin-react` (`^6.1.2`)
- **Styling:** `tailwindcss` (`^4.3.5`), `@tailwindcss/vite` (`^4.3.5`)
- **Icons:** `lucide-react` (`^1.73.0`)
- **Linting:** `oxlint` (`^1.90.0`)
- **Other Installed Packages:** `@react-three/fiber`, `@react-three/drei`, `three`, `heic-convert` (used during asset conversion)

---

## Project Structure

```text
c:\project PORTFOLIO\
├── index.html                  # App entry HTML ("3D Anti-Gravity Portfolio" title)
├── package.json                # Dependencies & npm scripts (dev, build, lint, preview)
├── vite.config.js              # Vite configuration with React & Tailwind CSS plugins
├── public/
│   ├── profile.png             # Hero section arched profile photo
│   ├── achievements/           # Hackathon & bootcamp photos (smarthorizon.jpg, bootcamp.jpg, etc.)
│   └── projects/               # Project gallery images organized by project
│       ├── KRISHISETU/
│       ├── CropShift/
│       ├── SmartDCMotor/
│       └── GHOSTLINKX/
└── src/
    ├── main.jsx                # React root mount
    ├── index.css               # Tailwind import, #050505 dark background, scrollbar utilities
    └── App.jsx                 # Single-file portfolio application & components
```

---

## Application Sections & Components (`src/App.jsx`)

### 1. `CinematicIntro`
- Full-screen `#050505` overlay that plays a timed CSS sequence on load:
  - White dot appears &rarr; stretches into an `80px` horizontal line &rarr; rotates `180deg` &rarr; shrinks back to a dot &rarr; dissolves.
  - Masked reveal of **`DARSHAN DK PORTFOLIO`** sliding up from the bottom.
  - Fades out after ~4.2–5.2 seconds, with a **`Skip [ESC]`** button and `Escape` key support.

### 2. Fixed Navbar
- Transparent gradient header that transitions to a blurred dark bar (`bg-[#050505]/80 backdrop-blur-md`) on scroll.
- Desktop navigation links (`Home`, `About`, `Focus Areas`, `Projects`, `Achievements`, `Leadership`, `Contact`) and a responsive mobile hamburger drawer.

### 3. Hero Section (`#home`)
- Full-height section featuring a giant **`PORTFOLIO`** display heading (`text-[15vw] md:text-[12vw]`).
- Arched (`rounded-t-full`) profile photo (`/profile.png`) topped by a floating glassmorphic **`Computer Science Student`** status pill.

### 4. Intro / About Section (`#about`)
- Asymmetric 12-column grid with sticky **`INTRO`** heading on the left.
- Bio for **Darshan DK**, an 18-item **The Stack** pill list (`Python`, `Java`, `C++`, `JavaScript`, `TypeScript`, `React.js`, `Tailwind CSS`, `FastAPI`, `PostgreSQL`, `MySQL`, `PostGIS`, `Machine Learning`, `NumPy`, `Pandas`, `Arduino`, `ESP32`, `Raspberry Pi`, `Git`), and an **Academic Standing & Education** card:
  - **Cumulative GPA:** `7.52 / 10.0`
  - **SGPA (4th Sem):** `8.20 / 10.0`
  - **Institution:** `New Horizon College of Engineering` (B.E. in CSE, affiliated to VTU)

### 5. Focus Areas Accordion (`#focus`)
Interactive 4-item accordion with rotating `ChevronDown` indicator:
1. **`01` — FULL-STACK DEVELOPMENT** (`React.js`, `FastAPI`, `Tailwind CSS`, `PostgreSQL`, `REST APIs`)
2. **`02` — AI & MACHINE LEARNING** (`Python`, `NumPy`, `Pandas`, `Machine Learning`, `Data Modeling`)
3. **`03` — IOT & EMBEDDED SYSTEMS** (`Arduino`, `ESP32`, `Raspberry Pi`, `Sensors & Actuators`, `Hardware Protocols`)
4. **`04` — SOFTWARE DEV & PROBLEM SOLVING** (`C++`, `Java`, `Python`, `Algorithms`, `Data Structures`)

### 6. Selected Work (`#projects`) & `ProjectSlider`
Alternating 2-column showcase (`lg:flex-row` / `lg:flex-row-reverse`) powered by a custom `ProjectSlider` component with mouse drag-to-scroll, touch swipe (`touch-pan-x snap-mandatory`), and left/right arrow buttons:
1. **`01` — KRISHISETU** (*Smart Agricultural Marketplace*)
2. **`02` — CropShift** (*Intelligent Crop Recommendation System*)
3. **`03` — Smart DC Motor Monitor** (*Real-Time IoT Dashboard*)
4. **`04` — GHOSTLINK X** (*Offline Disaster Communication*)

### 7. Winning Moments & Achievements (`#achievements`)
Responsive grid (1 column mobile, 2 columns tablet, 3 columns desktop) showcasing major competition victories:
- **1ST PLACE - SMART HORIZON 2026** (`/achievements/smarthorizon.jpg`) — 48-Hour International Hackathon, Agriculture Theme (Team SQL-X).
- **1ST PLACE - TECHNICAL BOOTCAMP** (`/achievements/bootcamp.jpg`) — New Horizon College of Engineering, wireless emergency alert system.
- **INDUSTRIAL IoT – TRACK CHAMPION** (`/achievements/IMG_1347.JPG.jpeg`) — IDEATION 2026 · ANVESHAN × CONNEXION CLUB at BIET Davanagere (Consolation Prize).

### 8. Campus Leadership (`#leadership`)
Responsive 2-column grid with three glassmorphic cards:
- **BOARD MEMBER – EVOLVE AI CLUB** `(2026-2027) • New Horizon College of Engineering`
- **BOARD MEMBER – LEO CLUB** `(2025-2026) • New Horizon College of Engineering`
- **MEDIA, CREATIVE & EVENT MANAGEMENT** (full-width `md:col-span-2` card)

### 9. Footer / Contact (`#contact`)
- **`GET IN TOUCH`** heading with **`Message Me`** mailto CTA (`mailto:darshandk200620@gmail.com`).
- 3-column channel cards for **Email** (`darshandk200620@gmail.com`), **LinkedIn** (`darshan-dk-352319340`), and **GitHub** (`su57DarshanDK`), plus a **Back to top** button.

---

## Motion & 3D Interactive Architecture

To maintain zero extra bundle dependencies and smooth 60fps performance, all 3D and scroll interactions in `src/App.jsx` and `src/index.css` are built with React 19, CSS3 transforms/keyframes, `requestAnimationFrame`, and `IntersectionObserver`:

- **`useMotionSettings`:** Detects `prefers-reduced-motion: reduce` and `(pointer: fine)` so mouse-driven 3D parallax and tilt are automatically disabled on touch devices and when reduced motion is preferred.
- **`AmbientBackground` & `ScrollProgress`:** Global mouse-responsive radial glow (via CSS custom properties updated in `rAF`), subtle drifting ambient lights, 12 floating light particles, and a 2px top scroll progress bar.
- **`Reveal` & `CountUp`:** `IntersectionObserver`-driven scroll entrance reveals and smooth numeric count-up for CGPA (`7.52`) and SGPA (`8.20`).
- **`TiltCard`:** Desktop-only `requestAnimationFrame` 3D perspective tilt with a subtle emerald radial sheen on hover (used on Education, Project Showcase, Winning Moments, and Campus Leadership cards).
- **Hero 3D Parallax:** Mouse-following depth parallax on the ambient glows, `PORTFOLIO` headline, and arched portrait, paired with a gentle `animate-hero-float` motion and animated emerald rim glow.

---

## Scripts

```bash
npm run dev       # Start local Vite dev server
npm run build     # Build production bundle into dist/
npm run preview   # Preview production bundle locally
npm run lint      # Run oxlint
```
