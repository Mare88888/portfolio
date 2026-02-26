import type { Metadata, Viewport } from 'next'
import { Syne, DM_Sans, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'

/* ─── Font Configuration ─────────────────────────────────────────────── */
// Display font: Syne — geometric, modern, distinctive
const syne = Syne({
  subsets: ['latin'],
  variable: '--font-syne',
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
})

// Body font: DM Sans — clean, professional, highly readable
const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  weight: ['300', '400', '500', '600'],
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
export const metadata: Metadata = {
  metadataBase: new URL('https://markolempl.dev'), // Update with your actual domain

  title: {
    default: 'Marko Lempl — Junior Full-Stack Developer',
    template: '%s | Marko Lempl',
  },

  description:
    'Junior Full-Stack Developer from Maribor, Slovenia. Building modern, high-performance web applications with React and Next.js. Open to international opportunities.',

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

  authors: [{ name: 'Marko Lempl', url: 'https://markolempl.dev' }],

  creator: 'Marko Lempl',

  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://markolempl.dev',
    siteName: 'Marko Lempl — Portfolio',
    title: 'Marko Lempl — Junior Full-Stack Developer',
    description:
      'Building modern, high-performance web applications with React and Next.js. Based in Maribor, Slovenia.',
    images: [
      {
        url: '/og-image.png', // Add your OG image to /public/og-image.png
        width: 1200,
        height: 630,
        alt: 'Marko Lempl — Junior Full-Stack Developer',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Marko Lempl — Junior Full-Stack Developer',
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
      className={`${syne.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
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
