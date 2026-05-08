import '../styles/globals.css';
import { useState, useEffect } from 'react';
import { DefaultSeo } from 'next-seo';
import { Toaster } from 'react-hot-toast';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const SEO_CONFIG = {
  titleTemplate: '%s | KNR AutoFilter',
  defaultTitle: 'KNR AutoFilter - Watch Movies & Series Online',
  description: 'Stream thousands of Bollywood, Hollywood & South Indian movies and series in HD quality.',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: process.env.NEXT_PUBLIC_SITE_URL,
    siteName: 'KNR AutoFilter',
    images: [{ url: `${process.env.NEXT_PUBLIC_SITE_URL}/og-image.jpg`, width: 1200, height: 630 }]
  },
  twitter: { handle: '@knrautofilter', site: '@knrautofilter', cardType: 'summary_large_image' }
};

const NO_LAYOUT_PAGES = ['/login', '/register', '/forgot-password', '/reset-password'];

export default function App({ Component, pageProps, router }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const noLayout = NO_LAYOUT_PAGES.includes(router.pathname);

  if (!mounted) return null;

  return (
    <>
      <DefaultSeo {...SEO_CONFIG} />
      <Toaster position="top-right" toastOptions={{ style: { background: '#1a2235', color: '#f0f4f8', border: '1px solid rgba(255,255,255,0.07)' } }} />
      {!noLayout && <Navbar />}
      <main style={{ paddingTop: noLayout ? 0 : '64px' }}>
        <Component {...pageProps} />
      </main>
      {!noLayout && <Footer />}
    </>
  );
}
