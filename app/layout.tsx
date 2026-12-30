import type { Metadata } from 'next';
import { Geist } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { ThemeProvider } from '@/components/ThemeProvider';
import { JsonLd } from '@/components/JsonLd';
import { AIChatLoader } from '@/components/AIChatLoader';
import { getSiteUrl, SITE_NAME } from '@/lib/site';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  display: 'swap',
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  verification: {
    google: 'LhNrljsSDjqdaucdIGN0zJhNs_XapWpJ9kfsa8NIQ7Q',
  },
  title: {
    default: 'SleepBetterHub | UK Sleep Guides & Product Notes',
    template: '%s | SleepBetterHub',
  },
  description: 'UK guides on mouth tape, nasal strips, pillows, duvet tog, sleep masks, and earplugs. Prices come from the listings. This site has not tested the products.',
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    title: 'SleepBetterHub | UK Sleep Guides & Product Notes',
    description: 'UK guides on mouth tape, nasal strips, pillows, duvet tog, sleep masks, and earplugs. Prices come from the listings. This site has not tested the products.',
    siteName: SITE_NAME,
    type: 'website',
    locale: 'en_GB',
    url: siteUrl,
    images: [{ url: '/og?title=' + encodeURIComponent('SleepBetterHub | UK Sleep Guides & Product Notes') + '&path=/', width: 1200, height: 630, alt: 'SleepBetterHub' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SleepBetterHub | UK Sleep Guides & Product Notes',
    description: 'UK guides on mouth tape, nasal strips, pillows, duvet tog, sleep masks, and earplugs. This site has not tested the products.',
    images: ['/og?title=' + encodeURIComponent('SleepBetterHub | UK Sleep Guides & Product Notes') + '&path=/'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB" suppressHydrationWarning>
      <body className={`${geistSans.variable} font-sans antialiased min-h-screen flex flex-col bg-background text-foreground`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-background focus:px-3 focus:py-2 focus:text-sm focus:ring-2 focus:ring-ring"
          >
            Skip to content
          </a>
          <Navbar />
          <main id="main-content" className="flex-1 scroll-mt-24" tabIndex={-1}>
            {children}
          </main>
          <Footer />
        </ThemeProvider>

        <JsonLd
          data={{
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: SITE_NAME,
            url: siteUrl,
            logo: `${siteUrl}/images/logo.jpg`,
            description: 'UK guides on mouth tape, nasal strips, pillows, duvets, sleep masks, and earplugs. This site has not tested the products.',
            founder: {
              '@type': 'Person',
              name: 'Stewart Rawson',
              url: `${siteUrl}/about`,
            },
          }}
        />
        <JsonLd
          data={{
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            name: SITE_NAME,
            url: siteUrl,
          }}
        />
        <AIChatLoader />
      </body>
    </html>
  );
}
