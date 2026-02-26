# Marko Lempl — Developer Portfolio

A modern, premium, dark-themed developer portfolio built with **Next.js 15**, **TailwindCSS 3**, and **Framer Motion**.

## Tech Stack

| Layer       | Technology                          |
|-------------|-------------------------------------|
| Framework   | Next.js 15 (App Router)             |
| UI Library  | React 19                            |
| Styling     | TailwindCSS 3                       |
| Animations  | Framer Motion 11                    |
| Icons       | Lucide React                        |
| Fonts       | Syne, DM Sans, JetBrains Mono       |
| Deployment  | Vercel                              |

## Project Structure

```
portfolio/
├── app/
│   ├── globals.css          # Global styles, CSS variables, dot grid
│   ├── layout.tsx           # Root layout: fonts, metadata, Navbar, Footer
│   ├── page.tsx             # Home page — assembles all sections
│   ├── sitemap.ts           # Auto-generated sitemap for SEO
│   └── robots.ts            # Robots.txt configuration
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx       # Sticky navbar with mobile drawer
│   │   └── Footer.tsx       # Minimal footer with social links
│   ├── sections/
│   │   ├── Hero.tsx         # Full-viewport hero with animated gradient
│   │   ├── About.tsx        # Bio + trait cards
│   │   ├── Education.tsx    # University card with highlights
│   │   ├── TechStack.tsx    # Categorized tech icon grid
│   │   ├── Projects.tsx     # Project cards with badges + links
│   │   ├── Skills.tsx       # Technical & soft skills lists
│   │   └── Contact.tsx      # Contact form + social links
│   └── ui/
│       ├── Button.tsx       # Reusable button (primary/secondary/ghost)
│       ├── Badge.tsx        # Tech stack pill badge
│       ├── SectionHeader.tsx  # Consistent section heading pattern
│       └── AnimatedSection.tsx # Viewport-triggered fade/slide animation
└── public/
    └── favicon.svg          # SVG favicon with ML initials
```

## Getting Started

### Prerequisites

- **Node.js** 18.17+ or 20+
- **npm** 9+ (or pnpm / yarn)

### 1. Install dependencies

```bash
npm install
```

### 2. Run development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for production

```bash
npm run build
npm start
```

## Customization Checklist

Before deploying, update these placeholders:

### Personal Info
- [ ] `app/layout.tsx` — update `metadataBase` URL (your actual domain)
- [ ] `app/sitemap.ts` — update `baseUrl`
- [ ] `app/robots.ts` — update `sitemap` URL
- [ ] `components/layout/Navbar.tsx` — update CV download link `/cv-marko-lempl.pdf`
- [ ] `components/layout/Footer.tsx` — update GitHub, LinkedIn, email links
- [ ] `components/sections/Hero.tsx` — update GitHub and email links
- [ ] `components/sections/Contact.tsx` — update email and social links

### Projects
- [ ] `components/sections/Projects.tsx` — add real GitHub repo URLs and live demo URLs

### Assets
- [ ] Add `public/og-image.png` (1200×630px) for social sharing previews
- [ ] Add `public/cv-marko-lempl.pdf` for CV download

### Contact Form
The contact form uses a `mailto:` fallback by default. To use a real backend:
1. **Formspree** — add your form endpoint from [formspree.io](https://formspree.io)
2. **Resend** — create an API route in `/app/api/contact/route.ts`
3. **Vercel** — the project is pre-configured for one-click Vercel deployment

## Deployment to Vercel

### Option A: Vercel CLI
```bash
npm install -g vercel
vercel
```

### Option B: GitHub Integration
1. Push this repository to GitHub
2. Go to [vercel.com](https://vercel.com) → **New Project**
3. Import your GitHub repository
4. Vercel auto-detects Next.js — click **Deploy**

No environment variables are required for the base setup.

## Performance

The portfolio is optimized for Vercel deployment out of the box:
- Static rendering where possible (Server Components)
- `next/font` for zero-layout-shift font loading
- `next/image` ready for image optimization
- Proper caching headers via Next.js defaults
- Minimal JavaScript bundle (no unnecessary libraries)

## License

MIT — feel free to use this as a base for your own portfolio.
