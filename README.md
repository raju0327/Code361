# Coding 361 — Beyond 360° Tech Mastery 🚀
### Next-Gen AI & Tech Career Accelerator (Enhanced UI & UX)

> An enhanced, production-grade redesign and interactive elevation of **[Axess Technology](https://axesstechnology.in/)**, reimagined as **Coding 361** — India's premier AI-integrated engineering and career acceleration ecosystem.

![React](https://img.shields.io/badge/React-18.3.1-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-5.4.6-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4.13-38B2AC?logo=tailwind-css&logoColor=white)
![Lucide Icons](https://img.shields.io/badge/Lucide-Icons-F43F5E)
![License](https://img.shields.io/badge/License-MIT-blue)

---

## 🌟 Overview & Key Enhancements Over Original Webpage

The original `axesstechnology.in` website features an industry-leading tech education model, CEO-led executive AI modules, guaranteed placement assistance, and a world-class physical campus on the 11th floor of **TIDEL Park, Chennai**. 

**Coding 361** preserves all authentic data, credentials (NASSCOM, NSDC, Skill India), student testimonials, and verified hiring partner connections, while introducing major UI & UX architectural upgrades:

| Feature / Area | Original Website (`axesstechnology.in`) | Coding 361 Enhanced UI & UX |
| :--- | :--- | :--- |
| **Design System** | Mixed legacy CSS & static SSR blocks | Modern glassmorphic theme with glowing accents, smooth micro-interactions & dark/light theme switch |
| **Interactive Career Tracks** | Static text links | Dedicated persona-based **Career Pathfinder** (Freshers, Women in Tech, Career Gap, Non-IT, Experienced) with tailored roadmaps & alumni case studies |
| **Salary & ROI Leap Calculator** | Not available | Real-time **Salary & Payback Calculator** allowing learners to project starting CTC (up to 22 LPA), hike %, and payback period |
| **Live Job Radar** | Basic static table | Interactive **HireAccel™ Job Board** with search, tech stack filtering (React, Python, AWS, QA, Figma), and 1-click curriculum mapping |
| **Curriculum Inspection** | Redirects to sub-pages | Interactive tabbed **16-Week Modular Syllabus Modal** showcasing week-by-week topics, enterprise AI tools, and capstone specs |
| **Campus vs Online HUD** | Standard text list | Side-by-side **Dual Experience HUD** comparing Online Immersive vs The Hub (TIDEL Park Chennai 8,000 sq ft) |
| **Student Transformations** | Static single quote carousel | Filterable verified alumni showcase with before-and-after packages, hike percentages, and video tour trigger |
| **Hiring Partner Showcase** | Static grid / limited logos | Dual-track infinite animated marquee featuring 250+ partner tech companies |
| **Lead Capture & Booking** | Standard form | Validated high-converting modal with slot selector, mode picker (Campus vs Online), and instant confirmation state |
| **Mobile UX** | Standard responsive menu | Floating app-like bottom navigation bar for seamless single-thumb mobile interaction |

---

## 🛠️ Tech Stack & Architecture

- **Frontend Core**: [React 18](https://react.dev/) + [Vite 5](https://vitejs.dev/) for blazing-fast HMR and build performance.
- **Styling & UI**: [Tailwind CSS 3](https://tailwindcss.com/) with extended color palettes (`brand-primary: #E41F2B`, `brand-dark: #0B0F19`), custom glowing animations, and responsive utilities.
- **Icons**: [Lucide React](https://lucide.dev/) for crisp, consistent iconography.
- **Typography**: Google Fonts (`Outfit` for bold tech headlines + `Plus Jakarta Sans` for body legibility).

---

## 📂 Project Structure

```bash
Code 361/
├── public/
│   └── favicon.svg           # Custom branded vector SVG favicon
├── src/
│   ├── components/
│   │   ├── Navbar.jsx            # Glassmorphism navbar with dropdowns & dark/light toggle
│   │   ├── Hero.jsx              # High-conversion hero with live metrics & quick intake
│   │   ├── MetricsSection.jsx    # Categorized success metrics HUD cards
│   │   ├── TrackSelector.jsx     # Interactive career track customizer (5 personas)
│   │   ├── CourseCatalog.jsx     # Filterable programs grid with syllabus triggers
│   │   ├── LiveJobRadar.jsx      # Real-time job board powered by HireAccel™
│   │   ├── SalaryCalculator.jsx  # Interactive Career ROI & CTC Leap Engine
│   │   ├── CareerBlueprint.jsx   # 4-Phase Career Pathway interactive timeline
│   │   ├── DualExperienceHUD.jsx # Online vs TIDEL Park Chennai Campus comparison
│   │   ├── StudentStories.jsx    # Filterable alumni transformations & reviews
│   │   ├── PartnerWall.jsx       # Infinite marquee of 250+ hiring partners
│   │   ├── FAQSection.jsx        # Searchable accordion FAQ
│   │   ├── Footer.jsx            # Comprehensive footer with address, contacts & links
│   │   ├── MobileBottomBar.jsx   # Mobile floating bottom navigation
│   │   ├── SyllabusModal.jsx     # Full 16-Week syllabus inspection modal
│   │   └── CounselingModal.jsx   # Free 1-on-1 career consultation modal
│   ├── data/
│   │   ├── coursesData.js        # Detailed curricula for all 7 tech programs
│   │   ├── jobsData.js           # Live active job postings from partners
│   │   ├── tracksData.js         # Audience-specific tracks, pain points & solutions
│   │   ├── partnersData.js       # Hiring partner companies & categories
│   │   ├── testimonialsData.js   # Authentic student stories (Vinothini, Dharani, etc.)
│   │   └── faqData.js            # Categorized admissions, fees & placement FAQs
│   ├── styles/
│   │   └── index.css             # Tailwind directives, custom scrollbars & marquee masks
│   ├── App.jsx                   # Main application coordinator
│   └── main.jsx                  # React DOM entry point
├── index.html                    # HTML5 shell with optimized fonts & SEO meta tags
├── vite.config.js                # Vite bundler configuration
├── tailwind.config.js            # Tailwind theme extensions & animations
├── postcss.config.js             # PostCSS plugins
└── package.json                  # Dependencies & npm scripts
```

---

## 🚀 Quick Start Guide

### 1. Prerequisites
- Node.js `v18+` or `v20+` (tested on Node v24)
- npm `v9+` or `v11+`

### 2. Installation
```bash
# Clone the repository
git clone https://github.com/raju0327/Code361.git
cd Code361

# Install dependencies
npm install
```

### 3. Development Server
```bash
npm run dev
```
Navigate to `http://localhost:3000` or `http://localhost:5173`.

### 4. Production Build & Preview
```bash
# Build optimized production assets
npm run build

# Preview production build locally
npm run preview
```

---

## 🏢 Campus & Official Contact Details

- **Campus Address**: GF04 & 11th Floor, TIDEL Park, Tharamani, Chennai, Tamil Nadu — 600113
- **Direct Phone**: `+91 93617 06152` / `+91 63795 32366`
- **Email**: `admissions@coding361.in` / `info@axesstechnology.in`
- **Accreditations**: NASSCOM Certified, NSDC & Skill India Approved

---

## 📄 License
This project is open-source and available under the [MIT License](LICENSE).
