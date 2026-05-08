import { NextSeo } from 'next-seo';
import { useState } from 'react';
import MovieCard from '../../components/MovieCard';

export default function GenrePage({ genre, movies: initialMovies }) {
  const [movies, setMovies] = useState(initialMovies);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(initialMovies.length === 40);

  const loadMore = async () => {
    const np = page + 1;
    const res = await fetch(`/api/movies?genre=${genre}&limit=40&page=${np}`);
    const data = await res.json();
    setMovies(prev => [...prev, ...(data.docs || [])]);
    setHasMore(data.hasNextPage);
    setPage(np);
  };

  const title = genre.charAt(0).toUpperCase() + genre.slice(1);

  return (
    <>
      <NextSeo title={`${title} Movies & Series`} description={`Watch the best ${title} movies and series online in HD.`} />
      <div className="container" style={{ paddingTop: 32, paddingBottom: 60 }}>
        <div style={{ marginBottom: 32 }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 8 }}>GENRE</p>
          <h1 className="section-title">{title} <span>Movies</span></h1>
        </div>
        <div className="card-grid">
          {movies.map(m => <MovieCard key={m._id} movie={m} />)}
        </div>
        {hasMore && (
          <div style={{ textAlign: 'center', marginTop: 32 }}>
            <button className="btn btn-secondary" onClick={loadMore}>Load More</button>
          </div>
        )}
      </div>
    </>
  );
}

export async function getServerSideProps({ params }) {
  const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
  const res = await fetch(`${API}/api/movies?genre=${params.genre}&limit=40`).catch(() => ({ json: () => ({ docs: [] }) }));
  const data = await res.json();
  return { props: { genre: params.genre, movies: data.docs || [] } };
}
