import { useState, useEffect } from 'react';
import Link from 'next/link';
import { NextSeo } from 'next-seo';
import HeroSlider from '../components/HeroSlider';
import MovieRow from '../components/MovieRow';
import CategoryBanner from '../components/CategoryBanner';
import TrendingSection from '../components/TrendingSection';

export default function Home({ featured, trending, newReleases, bollywood, hollywood, webseries }) {
  return (
    <>
      <NextSeo title="Home - Stream Movies & Series in HD" />
      
      {/* Hero Slider */}
      <HeroSlider movies={featured} />
      
      <div className="container">
        {/* Trending */}
        <TrendingSection movies={trending} />
        
        {/* New Releases */}
        <MovieRow title="New Releases" href="/movies?sort=-createdAt" movies={newReleases} />
        
        {/* Category Banners */}
        <CategoryBanner />
        
        {/* Bollywood */}
        <MovieRow title="Bollywood" accent="Hindi" href="/genre/bollywood" movies={bollywood} />
        
        {/* Hollywood */}
        <MovieRow title="Hollywood" accent="English" href="/genre/hollywood" movies={hollywood} />
        
        {/* Web Series */}
        <MovieRow title="Web Series" href="/categories/web-series" movies={webseries} showType />
        
      </div>
    </>
  );
}

export async function getServerSideProps() {
  const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
  const fetcher = (url) => fetch(url).then(r => r.json()).catch(() => ({ docs: [] }));

  const [featured, trending, newReleases, bollywood, hollywood, webseries] = await Promise.all([
    fetcher(`${API}/api/movies/featured`),
    fetcher(`${API}/api/trending?limit=10`),
    fetcher(`${API}/api/movies?sort=-createdAt&limit=12`),
    fetcher(`${API}/api/movies?language=Hindi&limit=12`),
    fetcher(`${API}/api/movies?language=English&limit=12`),
    fetcher(`${API}/api/movies?type=series&limit=12`)
  ]);

  return {
    props: {
      featured: Array.isArray(featured) ? featured : [],
      trending: trending?.docs || [],
      newReleases: newReleases?.docs || [],
      bollywood: bollywood?.docs || [],
      hollywood: hollywood?.docs || [],
      webseries: webseries?.docs || [],
    }
  };
}
