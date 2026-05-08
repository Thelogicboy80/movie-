// pages/trending.js
import { NextSeo } from 'next-seo';
import MovieCard from '../components/MovieCard';

export default function Trending({ movies }) {
  return (
    <>
      <NextSeo title="Trending Now" description="Top trending movies and series right now." />
      <div className="container" style={{ paddingTop: 32, paddingBottom: 60 }}>
        <div className="section-header">
          <h1 className="section-title">🔥 <span>Trending</span> Now</h1>
        </div>
        <div className="card-grid">
          {movies.map((m, i) => (
            <div key={m._id} style={{ position: 'relative' }}>
              <div style={{ position: 'absolute', top: 8, left: 8, zIndex: 3, background: 'rgba(0,0,0,0.7)', color: i < 3 ? 'var(--gold)' : 'var(--text-secondary)', fontFamily: 'var(--font-display)', fontSize: '1.5rem', width: 32, height: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 4 }}>
                {i + 1}
              </div>
              <MovieCard movie={m} />
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export async function getServerSideProps() {
  const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
  const res = await fetch(`${API}/api/trending?limit=40`).catch(() => ({ json: () => ({ docs: [] }) }));
  const data = await res.json();
  return { props: { movies: data.docs || [] } };
}
