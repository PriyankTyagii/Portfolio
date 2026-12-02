import type { Metadata } from 'next'
import { DM_Sans, Inria_Serif } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { ThemeProvider } from '@/components/theme-provider'
import { SITE_URL } from '@/lib/site'
import './globals.css'

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
})

const inriaSerif = Inria_Serif({
  subsets: ['latin'],
  weight: ['300', '400', '700'],
  variable: '--font-inria-serif',
  display: 'swap',
})

const TITLE = 'Priyank Tyagi | AI-Native Full-Stack Engineer'
const DESCRIPTION =
  'Priyank Tyagi is an AI-native full-stack engineer and Founding Engineer at PeakRoutine, shipping iOS apps, backends and LLM features end to end. Projects, experience and resume.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: '%s | Priyank Tyagi',
  },
  description: DESCRIPTION,
  applicationName: 'Priyank Tyagi',
  authors: [{ name: 'Priyank Tyagi', url: SITE_URL }],
  creator: 'Priyank Tyagi',
  publisher: 'Priyank Tyagi',
  keywords: [
    'Priyank Tyagi',
    'Priyank Tyagi portfolio',
    'Priyank Tyagi developer',
    'AI-native engineer',
    'full-stack engineer',
    'Founding Engineer PeakRoutine',
    'iOS developer',
    'Flutter developer',
    'LLM engineer',
    'Roorkee',
  ],
  generator: 'Next.js',
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  icons: {
    icon: '/favicon.png',
    shortcut: '/favicon.png',
    apple: '/favicon.png',
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: 'profile',
    firstName: 'Priyank',
    lastName: 'Tyagi',
    username: 'PriyankTyagii',
    url: SITE_URL,
    siteName: 'Priyank Tyagi',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    creator: '@PriyankTya22652',
  },
}

export const viewport = {
  themeColor: '#0a0a0a',
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${dmSans.variable} ${inriaSerif.variable} font-sans antialiased bg-background text-foreground`}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
