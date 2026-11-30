import type { Metadata } from 'next';
import {
  Caveat,
  DM_Sans,
  Fraunces,
  Kalam,
  Patrick_Hand,
  Permanent_Marker,
  Shantell_Sans,
} from 'next/font/google';
import './globals.css';

const fraunces = Fraunces({
  subsets: ['latin'],
  weight: ['700'],
  variable: '--font-fraunces',
  display: 'swap',
});

const caveat = Caveat({
  subsets: ['latin'],
  weight: ['700'],
  variable: '--font-caveat',
  display: 'swap',
});

const kalam = Kalam({
  subsets: ['latin'],
  weight: ['700'],
  variable: '--font-kalam',
  display: 'swap',
});

const permanentMarker = Permanent_Marker({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-marker',
  display: 'swap',
});

const patrickHand = Patrick_Hand({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-patrick',
  display: 'swap',
});

const shantellSans = Shantell_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-handwriting',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const siteUrl = 'https://dominiquevellutini.com';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Dominique Vellutini | Life Coach for Your 20s & French Tutor',
  description:
    'Certified life coach helping 20-somethings build clarity, confidence, and everyday life skills—plus parent coaching and interactive French tutoring for all ages.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    url: siteUrl,
    siteName: 'Dominique Vellutini',
    title: 'Dominique Vellutini | Life Coach for Your 20s & French Tutor',
    description:
      'As a certified life coach, I’ll help you decide who you are, what you truly want, and how to design the decade of your dreams!',
    images: [
      {
        url: '/images/hero-desktop.webp',
        width: 1920,
        height: 1080,
        alt: 'Dominique Vellutini — Life Coach for Your 20s',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dominique Vellutini | Life Coach for Your 20s & French Tutor',
    description:
      'Personalised 1:1 life coaching for 20-somethings, coaching for parents, and interactive French tutoring for all ages.',
    images: ['/images/hero-desktop.webp'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const sameAs = [
    process.env.NEXT_PUBLIC_LINKEDIN_URL,
    process.env.NEXT_PUBLIC_FACEBOOK_URL,
    process.env.NEXT_PUBLIC_TWITTER_URL,
    process.env.NEXT_PUBLIC_YOUTUBE_URL,
  ].filter((url): url is string => Boolean(url && url.trim().startsWith('http')));

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        url: siteUrl,
        name: 'Dominique Vellutini',
        description:
          'Certified life coach for 20-somethings, parent support, and French tutoring for all ages.',
        inLanguage: 'en',
      },
      {
        '@type': 'Person',
        '@id': `${siteUrl}/#person`,
        name: 'Dominique Vellutini',
        jobTitle: 'Certified Life Coach & French Tutor',
        description:
          'French-born certified life coach, teacher, and travel lover empowering twentysomethings worldwide.',
        url: siteUrl,
        image: `${siteUrl}/images/about-staircase.webp`,
        knowsLanguage: ['en', 'fr'],
        ...(sameAs.length > 0 ? { sameAs } : {}),
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${caveat.variable} ${kalam.variable} ${permanentMarker.variable} ${patrickHand.variable} ${shantellSans.variable} ${dmSans.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
      </body>
    </html>
  );
}
