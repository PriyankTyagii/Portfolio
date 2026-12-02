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

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Priyank Tyagi | AI-Native Full-Stack Engineer',
  description:
    'AI-native full-stack engineer and Founding Engineer at PeakRoutine. I ship AI products end to end: mobile, backend, LLM features and growth.',
  generator: 'Next.js',
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: '/favicon.png',
    shortcut: '/favicon.png',
    apple: '/favicon.png',
  },
  openGraph: {
    title: 'Priyank Tyagi | AI-Native Full-Stack Engineer',
    description: 'AI-native full-stack engineer and Founding Engineer at PeakRoutine. I ship AI products end to end: mobile, backend, LLM features and growth.',
    type: 'website',
    url: SITE_URL,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Priyank Tyagi | AI-Native Full-Stack Engineer',
    description: 'AI-native full-stack engineer and Founding Engineer at PeakRoutine. I ship AI products end to end: mobile, backend, LLM features and growth.',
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
