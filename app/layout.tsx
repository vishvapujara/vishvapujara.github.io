import type { Metadata } from 'next';
import { Source_Code_Pro } from 'next/font/google';
import { ThemeScript } from '../components/ThemeScript';
import { ThemeProvider } from '../context/ThemeContext';
import { Header } from '../components/organisms/Header';
import { Footer } from '../components/organisms/Footer';
import { SkipLink } from '../components/atoms/SkipLink';
import { initThemeConfig } from '../lib/config-cache';
import themeFullConfig from '../theme.config';
import PageClass from '../components/PageClass';
import './styles/globals.css';
import './styles/popatkaran.css';

const sourceCodePro = Source_Code_Pro({
  subsets: ['latin'],
  weight: ['400', '600'],
  variable: '--font-source-code-pro',
  display: 'swap',
});

initThemeConfig(themeFullConfig);

const { site, layout, theme } = themeFullConfig;

export const metadata: Metadata = {
  title: {
    default: site.name,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  keywords: site.keywords,
  authors: [{ name: site.author.name, url: site.url }],
  metadataBase: new URL(site.url),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: site.url,
    siteName: site.name,
    title: site.name,
    description: site.description,
  },
  twitter: {
    card: 'summary_large_image',
    creator: site.social.twitter,
    title: site.name,
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: site.url,
    types: {
      'application/rss+xml': `${site.url}/rss.xml`,
    },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={sourceCodePro.variable} suppressHydrationWarning>
      <head>
        <ThemeScript activeLight={theme.activeLight} activeDark={theme.activeDark} />
      </head>
      <body>
        <ThemeProvider config={themeFullConfig}>
          <PageClass />
          <div className="page-shell">
            <SkipLink />
            <Header site={site} />
            <main id="main-content" style={{ '--main-width': layout.mainWidth } as React.CSSProperties}>
              {children}
            </main>
            <Footer site={site} />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
