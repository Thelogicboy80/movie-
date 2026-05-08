import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/router';
import { NextSeo } from 'next-seo';
import { FiSearch, FiFilter } from 'react-icons/fi';
import MovieCard from '../components/MovieCard';
import Skeleton from '../components/Skeleton';

export default function Search() {
  const router = useRouter();
  const { q } = router.query;
  const [query, setQuery] = useState(q || '');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [filters, setFilters] = useState({ type: '', genre: '', year: '', lang: '' });
  const [trending, setTrending] = useState([]);
  const debounceRef = useRef(null);

  useEffect(() => {
    fetch('/api/search/trending-searches')
      .then(r => r.json()).then(d => setTrending(d || [])).catch(() => {});
  }, []);

  useEffect(() => {
    if (q) { setQuery(q); doSearch(q, 1, filters); }
  }, [q]);

  const doSearch = async (q, pg = 1, f = filters) => {
    if (!q || q.length < 2) return;
    setLoading(true);
    try {
      const params = new URLSearchParams({ q, page: pg, limit: 24, ...Object.fromEntries(Object.entries(f).filter(([,v]) => v)) });
      const res = await fetch(`/api/search?${params}`);
      const data = await res.json();
      if (pg === 1) setResults(data.docs || []);
      else setResults(prev => [...prev, ...(data.docs || [])]);
      setTotalPages(data.totalPages || 1);
    } catch {}
    setLoading(false);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    router.push({ pathname: '/search', query: { q: query } }, undefined, { shallow: true });
    doSearch(query, 1);
    setPage(1);
  };

  const handleFilterChange = (key, val) => {
    const newFilters = { ...filters, [key]: val };
    setFilters(newFilters);
    if (query) doSearch(query, 1, newFilters);
  };

  const GENRES = ['Action','Comedy','Drama','Thriller','Horror','Romance','Sci-Fi','Crime','Animation'];
  const LANGUAGES = ['Hindi','English','Tamil','Telugu','Malayalam','Kannada'];

  return (
    <>
      <NextSeo title={q ? `Search: ${q}` : 'Search'} />
      <div className="container" style={{ paddingTop: 32, paddingBottom: 60 }}>
        
        {/* Search Bar */}
        <form onSubmit={handleSearch} style={{ marginBottom: 32 }}>
          <div className="search-bar" style={{ maxWidth: '100%' }}>
            <FiSearch className="search-icon" size={20} />
            <input
              className="search-input" type="search"
              placeholder="Search movies, series, actors..."
              value={query} onChange={e => setQuery(e.target.value)}
              style={{ borderRadius: 12, paddingRight: 120 }}
              autoFocus
            />
            <button type="submit" className="btn btn-primary btn-sm" style={{ position: 'absolute', right: 8, top: '50%', transform: 'translateY(-50%)' }}>
              Search
            </button>
          </div>
        </form>

        {/* Filters */}
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 32 }}>
          <select className="form-input" style={{ width: 'auto', padding: '8px 16px' }} value={filters.type} onChange={e => handleFilterChange('type', e.target.value)}>
            <option value="">All Types</option>
            <option value="movie">Movies</option>
            <option value="series">Series</option>
            <option value="anime">Anime</option>
          </select>
          <select className="form-input" style={{ width: 'auto', padding: '8px 16px' }} value={filters.lang} onChange={e => handleFilterChange('lang', e.target.value)}>
            <option value="">All Languages</option>
            {LANGUAGES.map(l => <option key={l} value={l}>{l}</option>)}
          </select>
          <select className="form-input" style={{ width: 'auto', padding: '8px 16px' }} value={filters.genre} onChange={e => handleFilterChange('genre', e.target.value)}>
            <option value="">All Genres</option>
            {GENRES.map(g => <option key={g} value={g}>{g}</option>)}
          </select>
          <input className="form-input" type="number" placeholder="Year" style={{ width: 100, padding: '8px 16px' }} value={filters.year} onChange={e => handleFilterChange('year', e.target.value)} min="1900" max={new Date().getFullYear()} />
        </div>

        {/* Trending Searches */}
        {!q && trending.length > 0 && (
          <div style={{ marginBottom: 32 }}>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: 12 }}>🔥 TRENDING SEARCHES</p>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {trending.map(t => (
                <button key={t._id} className="btn btn-ghost btn-sm" style={{ background: 'var(--bg-elevated)', borderRadius: 20 }}
                  onClick={() => { setQuery(t.query); router.push({ pathname: '/search', query: { q: t.query } }); doSearch(t.query); }}>
                  {t.query}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Results */}
        {loading && page === 1 ? (
          <div className="card-grid">
            {Array(12).fill(0).map((_, i) => <Skeleton key={i} style={{ aspectRatio: '2/3', borderRadius: 'var(--radius)' }} />)}
          </div>
        ) : results.length > 0 ? (
          <>
            {q && <p style={{ color: 'var(--text-secondary)', marginBottom: 16, fontSize: '0.9rem' }}>{results.length}+ results for "<strong style={{ color: 'var(--text-primary)' }}>{q}</strong>"</p>}
            <div className="card-grid">
              {results.map(movie => <MovieCard key={movie._id} movie={movie} />)}
            </div>
            {page < totalPages && (
              <div style={{ textAlign: 'center', marginTop: 32 }}>
                <button className="btn btn-secondary" onClick={() => { const np = page + 1; setPage(np); doSearch(query, np); }} disabled={loading}>
                  {loading ? 'Loading...' : 'Load More'}
                </button>
              </div>
            )}
          </>
        ) : q ? (
          <div style={{ textAlign: 'center', padding: '80px 0' }}>
            <p style={{ fontSize: '3rem', marginBottom: 16 }}>🎬</p>
            <p style={{ color: 'var(--text-secondary)', marginBottom: 8 }}>No results found for "{q}"</p>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Try different keywords or check the spelling</p>
          </div>
        ) : null}
      </div>
    </>
  );
}
