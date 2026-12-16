import type { Metadata, Viewport } from 'next'
import { Outfit, Manrope, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'

/* ─── Font Configuration ─────────────────────────────────────────────── */
// Display font: Outfit — geometric, tighter than Syne, used for headings
const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
})

// Body font: Manrope — readable, slightly more character than a system sans
const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  weight: ['400', '500', '600', '700'],
  display: 'swap',
})

// Mono font: JetBrains Mono — technical labels and code snippets
const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  weight: ['400', '500'],
  display: 'swap',
})

/* ─── SEO Metadata ───────────────────────────────────────────────────── */
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: 'Marko Lempl — Junior Software Developer',
    template: '%s | Marko Lempl',
  },

  description:
    'Junior Software Developer from Maribor, Slovenia. Building modern, high-performance web applications with React and Next.js. Open to international opportunities.',

  keywords: [
    'Marko Lempl',
    'Full-Stack Developer',
    'Junior Developer',
    'React Developer',
    'Next.js Developer',
    'Slovenia',
    'Maribor',
    'Web Developer',
    'Frontend Developer',
    'TypeScript',
    'JavaScript',
    'Portfolio',
  ],

  authors: [{ name: 'Marko Lempl', url: siteUrl }],

  creator: 'Marko Lempl',

  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    siteName: 'Marko Lempl - Portfolio',
    title: 'Marko Lempl - Junior Software Developer',
    description:
      'Building modern, high-performance web applications with React and Next.js. Based in Maribor, Slovenia.',
    images: [
      {
        url: '/og-image.png', // Add your OG image to /public/og-image.png
        width: 1200,
        height: 630,
        alt: 'Marko Lempl - Junior Software Developer',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Marko Lempl - Junior Software Developer',
    description: 'Building modern web applications with React and Next.js. Open to international opportunities.',
    images: ['/og-image.png'],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },

  // Favicon — configured in /public/favicon.svg
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
    apple: '/favicon.svg',
  },
}

export const viewport: Viewport = {
  themeColor: '#06060C',
  width: 'device-width',
  initialScale: 1,
}

/* ─── Root Layout ────────────────────────────────────────────────────── */
export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${manrope.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-dark-bg text-slate-100 font-sans antialiased">
        {/* Skip to main content — keyboard accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-accent focus:text-dark-bg focus:rounded-md focus:font-medium"
        >
          Skip to main content
        </a>

        <Navbar />

        <main id="main-content" tabIndex={-1}>
          {children}
        </main>

        <Footer />
      </body>
    </html>
  )
}
