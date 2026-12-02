import type { Metadata, Viewport } from 'next';
import { Schibsted_Grotesk, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';

const schibsted = Schibsted_Grotesk({
  subsets: ['latin'],
  variable: '--font-schibsted',
  display: 'swap',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
});

const siteUrl = 'https://menocal.dev';
const title = 'Rodolfo Menocal · Full-stack developer (Rails & React)';
const description =
  'Full-stack developer building web apps from the database to the interface with Ruby on Rails and React / Next.js. Lead developer of FSY Management, in production for 121 staff.';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: { canonical: '/' },
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: 'Rodolfo Menocal',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#eef1ef' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0d0c' },
  ],
};

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Rodolfo Menocal',
  jobTitle: 'Full-stack Developer',
  url: siteUrl,
  image: `${siteUrl}/photo1.jpeg`,
  knowsLanguage: ['en', 'es'],
  knowsAbout: ['Ruby on Rails', 'React', 'Next.js', 'PostgreSQL', 'TypeScript'],
  alumniOf: 'Brigham Young University-Idaho',
  sameAs: [
    'https://github.com/Menocas17',
    'https://www.linkedin.com/in/menocas',
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang='en'
      suppressHydrationWarning
      className={`${schibsted.variable} ${jetbrains.variable} scroll-smooth`}
    >
      <body
        className='font-sans antialiased overflow-x-hidden'
      >
        <script
          type='application/ld+json'
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <a
          href='#main'
          className='sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded focus:bg-foreground focus:px-4 focus:py-2 focus:text-background'
        >
          Skip to content
        </a>
        <ThemeProvider attribute='class' defaultTheme='system' enableSystem>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
