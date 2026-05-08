import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { NextSeo } from 'next-seo';
import { FiPlay, FiDownload, FiHeart, FiShare2, FiStar, FiClock, FiCalendar, FiGlobe, FiPlus, FiCheck } from 'react-icons/fi';
import { BsPlayCircleFill } from 'react-icons/bs';
import toast from 'react-hot-toast';
import MovieRow from '../../components/MovieRow';
import DownloadSection from '../../components/DownloadSection';
import StreamPlayer from '../../components/StreamPlayer';

export default function MovieDetail({ movie, similar }) {
  const [showPlayer, setShowPlayer] = useState(false);
  const [inWatchlist, setInWatchlist] = useState(false);
  const [activeTab, setActiveTab] = useState('stream');

  if (!movie) return <div style={{ padding: '120px 24px', textAlign: 'center' }}>Movie not found.</div>;

  const handleWatchlist = async () => {
    setInWatchlist(!inWatchlist);
    toast.success(inWatchlist ? 'Removed from watchlist' : 'Added to watchlist');
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({ title: movie.title, url: window.location.href });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Link copied!');
    }
  };

  const seoTitle = `${movie.title} (${movie.releaseYear}) - Watch Online in HD`;
  const seoDesc = movie.shortDescription || movie.description?.slice(0, 160);

  return (
    <>
      <NextSeo
        title={seoTitle}
        description={seoDesc}
        openGraph={{ title: seoTitle, description: seoDesc, images: [{ url: movie.backdrop || movie.poster }] }}
      />

      {/* Backdrop */}
      <div style={{ position: 'relative' }}>
        <div style={{ position: 'fixed', inset: 0, zIndex: -1, overflow: 'hidden' }}>
          {movie.backdrop && (
            <Image src={movie.backdrop} alt="" fill style={{ objectFit: 'cover', opacity: 0.08 }} priority />
          )}
        </div>
        
        {/* Hero Section */}
        <div className="container" style={{ paddingTop: '48px' }}>
          <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap' }}>
            
            {/* Poster */}
            <div style={{ flexShrink: 0, width: 260 }}>
              <div style={{ borderRadius: 'var(--radius-lg)', overflow: 'hidden', boxShadow: '0 30px 80px rgba(0,0,0,0.7)', position: 'relative', aspectRatio: '2/3' }}>
                {movie.poster ? (
                  <Image src={movie.poster} alt={movie.title} fill style={{ objectFit: 'cover' }} />
                ) : (
                  <div style={{ background: 'var(--bg-elevated)', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <BsPlayCircleFill size={64} color="var(--text-muted)" />
                  </div>
                )}
                {movie.isPremium && (
                  <div className="card-badge badge-premium" style={{ fontSize: '0.75rem', padding: '4px 12px' }}>⭐ PREMIUM</div>
                )}
              </div>
            </div>

            {/* Details */}
            <div style={{ flex: 1, minWidth: 300 }}>
              <div style={{ marginBottom: 8 }}>
                {movie.genres?.slice(0, 3).map(g => (
                  <Link key={g} href={`/genre/${g.toLowerCase()}`} style={{ marginRight: 8, padding: '3px 10px', borderRadius: 4, background: 'var(--bg-elevated)', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                    {g}
                  </Link>
                ))}
              </div>
              
              <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4vw, 3.5rem)', letterSpacing: '0.02em', lineHeight: 1.1, marginBottom: 12 }}>
                {movie.title}
              </h1>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 20, flexWrap: 'wrap' }}>
                {movie.rating > 0 && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <FiStar style={{ color: 'var(--gold)', fill: 'var(--gold)' }} />
                    <span style={{ fontWeight: 700, fontSize: '1.125rem' }}>{movie.rating}</span>
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>/10</span>
                  </div>
                )}
                {movie.releaseYear && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                    <FiCalendar size={14} /> {movie.releaseYear}
                  </div>
                )}
                {movie.runtime && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                    <FiClock size={14} /> {Math.floor(movie.runtime/60)}h {movie.runtime%60}m
                  </div>
                )}
                {movie.language && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                    <FiGlobe size={14} /> {movie.language}
                  </div>
                )}
                <span style={{ padding: '2px 8px', border: '1px solid var(--border)', borderRadius: 4, fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                  {movie.contentRating || 'U/A'}
                </span>
              </div>

              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: 28, maxWidth: 600 }}>
                {movie.description}
              </p>

              {/* CTA Buttons */}
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 32 }}>
                {movie.isPremiumLocked ? (
                  <Link href="/premium" className="btn btn-primary"><FiPlay /> Upgrade to Watch</Link>
                ) : (
                  <button className="btn btn-primary" onClick={() => setShowPlayer(true)}>
                    <FiPlay /> Watch Now
                  </button>
                )}
                {movie.downloadLinks?.length > 0 && (
                  <a href="#download" className="btn btn-secondary"><FiDownload /> Download</a>
                )}
                <button className={`btn btn-secondary btn-icon`} onClick={handleWatchlist} title="Watchlist">
                  {inWatchlist ? <FiCheck style={{ color: 'var(--green)' }} /> : <FiPlus />}
                </button>
                <button className="btn btn-secondary btn-icon" onClick={handleShare} title="Share">
                  <FiShare2 />
                </button>
              </div>

              {/* Cast */}
              {movie.cast?.length > 0 && (
                <div>
                  <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: 8 }}>CAST</p>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{movie.cast.slice(0,5).map(c=>c.name).join(', ')}</p>
                </div>
              )}
              {movie.director?.length > 0 && (
                <div style={{ marginTop: 8 }}>
                  <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: 4 }}>DIRECTOR</p>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{movie.director.join(', ')}</p>
                </div>
              )}
            </div>
          </div>

          {/* Tabs: Stream / Download */}
          <div style={{ marginTop: 48 }}>
            <div className="tabs" style={{ display: 'inline-flex', marginBottom: 24 }}>
              <button className={`tab ${activeTab==='stream'?'active':''}`} onClick={() => setActiveTab('stream')}>
                🎬 Stream Online
              </button>
              {movie.downloadLinks?.length > 0 && (
                <button id="download" className={`tab ${activeTab==='download'?'active':''}`} onClick={() => setActiveTab('download')}>
                  ⬇️ Download
                </button>
              )}
              {movie.trailer && (
                <button className={`tab ${activeTab==='trailer'?'active':''}`} onClick={() => setActiveTab('trailer')}>
                  🎞️ Trailer
                </button>
              )}
            </div>

            {activeTab === 'stream' && (
              <div>
                {showPlayer ? (
                  <StreamPlayer movieId={movie._id} title={movie.title} />
                ) : (
                  <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', padding: '60px', textAlign: 'center' }}>
                    <BsPlayCircleFill size={80} style={{ color: 'var(--accent)', marginBottom: 16, cursor: 'pointer' }} onClick={() => setShowPlayer(true)} />
                    <p style={{ color: 'var(--text-secondary)' }}>Click to load the player</p>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'download' && <DownloadSection links={movie.downloadLinks} title={movie.title} />}

            {activeTab === 'trailer' && movie.trailer && (
              <div style={{ aspectRatio: '16/9', borderRadius: 'var(--radius-lg)', overflow: 'hidden' }}>
                <iframe src={movie.trailer.replace('watch?v=','embed/')} width="100%" height="100%" allowFullScreen style={{ border: 'none' }} />
              </div>
            )}
          </div>

          {/* Similar Movies */}
          {similar?.length > 0 && (
            <div style={{ marginTop: 60 }}>
              <MovieRow title="You May Also Like" movies={similar} />
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export async function getServerSideProps({ params }) {
  const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
  try {
    const [movieRes, similarRes] = await Promise.all([
      fetch(`${API}/api/movies/${params.slug}`),
      fetch(`${API}/api/movies/similar?slug=${params.slug}&limit=12`)
    ]);
    
    const movie = movieRes.ok ? await movieRes.json() : null;
    const similar = similarRes.ok ? await similarRes.json() : [];

    if (!movie || movie.error) return { notFound: true };
    return { props: { movie, similar: Array.isArray(similar) ? similar : [] } };
  } catch {
    return { notFound: true };
  }
}
