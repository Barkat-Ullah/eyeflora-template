<div align="center">

  <img src="public/eyfloralogo.png" alt="Eyeflora Logo" width="220" />

  # 🌿 Eyeflora — Modern Eye Care Next.js Template

  <p align="center">
    <strong>Thoughtful Eye Care, Designed Around You</strong><br />
    A modern, high-performance, nature-inspired Next.js template built for eye care clinics, optometrists, ophthalmologists, and healthcare providers.
  </p>

  <p align="center">
    <a href="https://eyeflora-barkat.vercel.app/" target="_blank">
      <img src="https://img.shields.io/badge/Live%20Demo-Vercel%20Deployment-9fec5a?style=for-the-badge&logo=vercel&logoColor=0d1e02&labelColor=1b2b0d" alt="Live Demo" />
    </a>
  </p>

  <p align="center">
    <img src="https://img.shields.io/badge/Next.js-16.3.2-black?style=flat-square&logo=next.js" alt="Next.js 16" />
    <img src="https://img.shields.io/badge/React-19.0.0-61DAFB?style=flat-square&logo=react&logoColor=black" alt="React 19" />
    <img src="https://img.shields.io/badge/TypeScript-5.x-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-4.x-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" />
    <img src="https://img.shields.io/badge/Framer_Motion-12.x-black?style=flat-square&logo=framer" alt="Framer Motion" />
    <img src="https://img.shields.io/badge/Responsive-320px%20to%204K-success?style=flat-square" alt="Responsive" />
  </p>

  <br />

  <a href="https://eyeflora-barkat.vercel.app/"><strong>Explore the Live Demo »</strong></a>
  <br />
  <a href="#-pages--routes">View Pages</a> ·
  <a href="#-features">Key Features</a> ·
  <a href="#-getting-started">Getting Started</a> ·
  <a href="#-tech-stack">Tech Stack</a>

</div>

---

## 🌐 Live Preview

Explore the live production deployment:  
👉 **[https://eyeflora-barkat.vercel.app/](https://eyeflora-barkat.vercel.app/)**

---

## ✨ Features

- **🌿 Nature-Inspired Aesthetic**: Custom color palette blending soothing forest greens (`#1b2b0d`, `#1c3802`), vibrant lime accents (`#9fec5a`), and soft cream backgrounds (`#f4f7ee`).
- **📱 Pixel-Perfect Responsiveness**: Engineered and stress-tested down to **320px mobile screens** with zero horizontal overflow, fluid typography, and mobile-friendly tap targets.
- **✨ Fixed Floating Glassmorphic Navbar**: Smoothly elevated floating header with backdrop blur, scroll shadow, and active route detection.
- **🎥 Multimedia & Video Integrations**: Autoplaying infinite looping videos for clinical showcases and interactive **Our Mission / Our Vision** tab switches.
- **🧩 100% Componentized Architecture**: Clean modular components for headers, interactive FAQs, doctor profiles, infinity sliders, and testimonial carousels.
- **⚡ Next.js 16 Turbopack & Image Optimization**: Built with `<Image fill priority />`, custom image quality configurations, and instant page transitions.
- **💬 Interactive Contact & Lead Capture Forms**: Client-side validated contact form with animated submit states and email subscription components.
- **🎯 Custom Branded 404 Page**: Designed 404 Not Found experience with intuitive quick navigation pills.

---

## 🗺 Pages & Routes

| Route | Page | Description |
| :--- | :--- | :--- |
| `/` | **Home** | Comprehensive landing page with Hero, Video About, Live Chat Mockup, Services, 3-Step Process, CTA Banner, Blogs, FAQ accordion, Infinity Slider, and Newsletter. |
| `/aboutus` or `/about` | **About Us** | Dedicated story page with Philosophy bullets, Video Showcase, Interactive Mission & Vision tabs, Why Eyeflora cards, 4-Doctor Team grid, and Patient Stories carousel. |
| `/services` | **Services** | Full clinical services overview with slit lamp examinations, vision therapy features, and direct booking CTA. |
| `/blogs` | **Blogs** | Vision care tips, health guides, and eye check schedule recommendations. |
| `/contact` | **Contact Us** | Interactive inquiry form, direct phone/email/address details, and support hours. |
| `/*` | **404 Not Found** | Custom on-brand "Page Out of Focus" error page with fast recovery links. |

---

## 🛠 Tech Stack

- **Framework**: [Next.js 16 (App Router + Turbopack)](https://nextjs.org/)
- **UI Library**: [React 19](https://react.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) + Custom Design Tokens
- **Typography**: [Urbanist (Google Fonts via next/font)](https://fonts.google.com/specimen/Urbanist)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Deployment**: [Vercel](https://vercel.com/)

---

## 📂 Project Structure

```text
eyeflora-template/
├── public/
│   ├── aboutus/                  # Mission & Vision video assets
│   ├── globalimages/             # Page hero banners (about, contact, services, blog)
│   ├── images/                   # Clinical photos, team portraits, icons, SVGs
│   ├── about-hero.mp4            # About section looped video
│   ├── home-about.mp4            # Home section looped video
│   └── eyfloralogo.png           # Brand logo
├── src/
│   └── app/
│       ├── (layout)/             # Grouped layout routes
│       │   ├── about/            # /about redirect route
│       │   ├── aboutus/          # /aboutus story page
│       │   ├── blogs/            # /blogs archive
│       │   ├── contact/          # /contact inquiry page
│       │   ├── services/         # /services clinical list
│       │   └── layout.tsx        # Common layout wrapper (Navbar + Footer)
│       ├── components/
│       │   ├── pages/            # Feature & Page sections
│       │   │   ├── about/        # Dedicated About Us sub-components
│       │   │   ├── HeroSection.tsx
│       │   │   ├── FeaturesSection.tsx
│       │   │   ├── WhyEyeFloraSection.tsx
│       │   │   ├── ServicesSection.tsx
│       │   │   ├── HowItWorks.tsx
│       │   │   ├── AppointmentSection.tsx
│       │   │   ├── BlogSection.tsx
│       │   │   └── Faq.tsx
│       │   ├── shared/           # Shared reusable UI
│       │   │   ├── Navbar.tsx
│       │   │   ├── Footer.tsx
│       │   │   ├── SectionTitle.tsx
│       │   │   └── PageHeroBanner.tsx
│       │   ├── InfinitySlider.tsx
│       │   ├── NewsletterSection.tsx
│       │   └── HomeSection.tsx
│       ├── globals.css           # Custom CSS utilities & responsive resets
│       ├── layout.tsx            # Root HTML layout with Urbanist font
│       ├── not-found.tsx         # Custom 404 page
│       └── page.tsx              # Home root entry
├── next.config.ts                # Next.js configurations & image formats
├── package.json
└── tsconfig.json
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js**: v18.17+ (v20+ recommended)
- **Package Manager**: npm, yarn, or pnpm

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/your-username/eyeflora-template.git
   cd eyeflora-template
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Open in browser**:
   Visit [http://localhost:3000](http://localhost:3000) to view the application.

### Building for Production

```bash
npm run build
npm run start
```

---

## 📄 License & Credits

Designed and developed with ❤️ by **[BarkatTOCodes](https://github.com/Barkat-Ullah)**.

All rights reserved © 2026.