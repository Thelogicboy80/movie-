import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { NextSeo } from 'next-seo';
import { FiFilm, FiUsers, FiDownload, FiTrendingUp, FiPlus, FiSettings, FiLogOut, FiEye, FiSearch } from 'react-icons/fi';
import toast from 'react-hot-toast';

export default function AdminDashboard() {
  const router = useRouter();
  const [stats, setStats] = useState(null);
  const [movies, setMovies] = useState([]);
  const [activeTab, setActiveTab] = useState('overview');
  const [addForm, setAddForm] = useState({ title: '', tmdbId: '', type: 'movie', language: 'Hindi' });
  const [loading, setLoading] = useState(false);
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;

  useEffect(() => {
    if (!token) { router.push('/login'); return; }
    fetchStats();
    fetchMovies();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await fetch('/api/admin/stats', { headers: { Authorization: `Bearer ${token}` } });
      if (res.status === 403) { router.push('/'); return; }
      setStats(await res.json());
    } catch {}
  };

  const fetchMovies = async () => {
    try {
      const res = await fetch('/api/movies?limit=20&sort=-createdAt', { headers: { Authorization: `Bearer ${token}` } });
      const data = await res.json();
      setMovies(data.docs || []);
    } catch {}
  };

  const handleAddMovie = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/movies', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(addForm)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      toast.success(`"${data.title}" added successfully!`);
      setAddForm({ title: '', tmdbId: '', type: 'movie', language: 'Hindi' });
      fetchMovies();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id, title) => {
    if (!confirm(`Delete "${title}"?`)) return;
    try {
      await fetch(`/api/movies/${id}`, { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } });
      toast.success('Deleted');
      fetchMovies();
    } catch { toast.error('Failed'); }
  };

  const STAT_CARDS = [
    { icon: FiFilm, label: 'Total Movies', value: stats?.totalMovies, color: '#e63946' },
    { icon: FiUsers, label: 'Total Users', value: stats?.totalUsers, color: '#3b82f6' },
    { icon: FiEye, label: 'Total Views', value: stats?.totalViews?.toLocaleString(), color: '#10b981' },
    { icon: FiDownload, label: 'Downloads', value: stats?.totalDownloads?.toLocaleString(), color: '#f59e0b' },
  ];

  return (
    <>
      <NextSeo title="Admin Dashboard" noindex nofollow />
      <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg-primary)' }}>
        
        {/* Sidebar */}
        <aside style={{ width: 240, background: 'var(--bg-secondary)', borderRight: '1px solid var(--border)', padding: '24px 0', position: 'sticky', top: 64, height: 'calc(100vh - 64px)', overflow: 'auto', flexShrink: 0 }}>
          <div style={{ padding: '0 20px', marginBottom: 24 }}>
            <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' }}>Admin Panel</p>
          </div>
          {[
            { id: 'overview', icon: FiTrendingUp, label: 'Overview' },
            { id: 'movies', icon: FiFilm, label: 'Movies' },
            { id: 'add', icon: FiPlus, label: 'Add Content' },
            { id: 'users', icon: FiUsers, label: 'Users' },
            { id: 'settings', icon: FiSettings, label: 'Settings' },
          ].map(item => (
            <button key={item.id} onClick={() => setActiveTab(item.id)}
              style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 12, padding: '10px 20px', background: activeTab === item.id ? 'var(--bg-elevated)' : 'transparent', color: activeTab === item.id ? 'var(--accent)' : 'var(--text-secondary)', border: activeTab === item.id ? '1px solid var(--border)' : '1px solid transparent', borderRadius: 8, marginBottom: 4, cursor: 'pointer', fontFamily: 'var(--font-body)', fontSize: '0.9rem', transition: 'var(--transition)' }}>
              <item.icon size={16} /> {item.label}
            </button>
          ))}
        </aside>

        {/* Main Content */}
        <main style={{ flex: 1, padding: '32px 40px', overflow: 'auto' }}>
          
          {activeTab === 'overview' && (
            <>
              <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', marginBottom: 32 }}>DASHBOARD OVERVIEW</h1>
              
              {/* Stats Grid */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 20, marginBottom: 40 }}>
                {STAT_CARDS.map(card => (
                  <div key={card.label} style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', padding: 24, borderTop: `3px solid ${card.color}` }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                      <div style={{ background: card.color + '20', padding: 8, borderRadius: 8 }}>
                        <card.icon size={20} style={{ color: card.color }} />
                      </div>
                      <span style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>{card.label}</span>
                    </div>
                    <p style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', letterSpacing: '0.05em' }}>
                      {stats ? (card.value || '0') : '—'}
                    </p>
                  </div>
                ))}
              </div>

              {/* Recent Movies */}
              <h2 style={{ fontFamily: 'var(--font-display)', marginBottom: 16 }}>RECENT CONTENT</h2>
              <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid var(--border)' }}>
                      {['Title','Type','Language','Views','Actions'].map(h => (
                        <th key={h} style={{ padding: '12px 16px', textAlign: 'left', fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {movies.map(m => (
                      <tr key={m._id} style={{ borderBottom: '1px solid var(--border)', transition: 'var(--transition)' }}>
                        <td style={{ padding: '12px 16px', fontSize: '0.9rem', fontWeight: 500 }}>{m.title}</td>
                        <td style={{ padding: '12px 16px', fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'capitalize' }}>{m.type}</td>
                        <td style={{ padding: '12px 16px', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{m.language}</td>
                        <td style={{ padding: '12px 16px', fontSize: '0.875rem' }}>{m.views?.toLocaleString()}</td>
                        <td style={{ padding: '12px 16px' }}>
                          <div style={{ display: 'flex', gap: 8 }}>
                            <a href={`/movie/${m.slug}`} target="_blank" className="btn btn-ghost btn-sm" style={{ padding: '4px 10px' }}>View</a>
                            <button className="btn btn-ghost btn-sm" style={{ padding: '4px 10px', color: 'var(--accent)' }} onClick={() => handleDelete(m._id, m.title)}>Del</button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}

          {activeTab === 'add' && (
            <>
              <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', marginBottom: 32 }}>ADD CONTENT</h1>
              <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', padding: 32, maxWidth: 600 }}>
                <form onSubmit={handleAddMovie}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
                    <div className="form-group" style={{ gridColumn: '1/-1' }}>
                      <label className="form-label">Movie/Series Title *</label>
                      <input className="form-input" placeholder="e.g. Pathaan" value={addForm.title} onChange={e => setAddForm({...addForm, title: e.target.value})} required />
                    </div>
                    <div className="form-group">
                      <label className="form-label">TMDB ID (auto-fetch metadata)</label>
                      <input className="form-input" placeholder="e.g. 704239" value={addForm.tmdbId} onChange={e => setAddForm({...addForm, tmdbId: e.target.value})} />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Type</label>
                      <select className="form-input" value={addForm.type} onChange={e => setAddForm({...addForm, type: e.target.value})}>
                        <option value="movie">Movie</option>
                        <option value="series">Series</option>
                        <option value="anime">Anime</option>
                        <option value="documentary">Documentary</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Language</label>
                      <select className="form-input" value={addForm.language} onChange={e => setAddForm({...addForm, language: e.target.value})}>
                        {['Hindi','English','Tamil','Telugu','Malayalam','Kannada','Bengali','Punjabi'].map(l => <option key={l} value={l}>{l}</option>)}
                      </select>
                    </div>
                    <div className="form-group" style={{ gridColumn: '1/-1' }}>
                      <label className="form-label">Stream URL</label>
                      <input className="form-input" placeholder="https://... or Telegram file ID" value={addForm.streamUrl || ''} onChange={e => setAddForm({...addForm, streamUrl: e.target.value})} />
                    </div>
                    <div className="form-group" style={{ gridColumn: '1/-1' }}>
                      <label className="form-label">Download URL</label>
                      <input className="form-input" placeholder="https://... or Telegram file ID" value={addForm.downloadUrl || ''} onChange={e => setAddForm({...addForm, downloadUrl: e.target.value})} />
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginTop: 8 }}>
                    <input type="checkbox" id="premium" checked={addForm.isPremium || false} onChange={e => setAddForm({...addForm, isPremium: e.target.checked})} />
                    <label htmlFor="premium" style={{ color: 'var(--gold)', fontSize: '0.9rem', cursor: 'pointer' }}>Premium Content</label>
                  </div>
                  <button type="submit" className="btn btn-primary" style={{ marginTop: 24, width: '100%', justifyContent: 'center' }} disabled={loading}>
                    {loading ? 'Adding...' : '+ Add Content'}
                  </button>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: 12, textAlign: 'center' }}>Providing TMDB ID will auto-fetch poster, description, cast and more.</p>
                </form>
              </div>
            </>
          )}

        </main>
      </div>
    </>
  );
}
