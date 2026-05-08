import { NextSeo } from 'next-seo';
import MovieCard from '../../components/MovieCard';

export default function CategoryPage({ category, movies }) {
  return (
    <>
      <NextSeo title={category?.name || 'Category'} />
      <div className="container" style={{ paddingTop: 32, paddingBottom: 60 }}>
        <div style={{ marginBottom: 32 }}>
          <h1 className="section-title">{category?.name || 'Category'}</h1>
          {category?.description && <p style={{ color: 'var(--text-secondary)', marginTop: 8 }}>{category.description}</p>}
        </div>
        <div className="card-grid">
          {movies.map(m => <MovieCard key={m._id} movie={m} />)}
        </div>
      </div>
    </>
  );
}

export async function getServerSideProps({ params }) {
  const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
  const [catRes, moviesRes] = await Promise.all([
    fetch(`${API}/api/categories/${params.slug}`).then(r => r.json()).catch(() => null),
    fetch(`${API}/api/movies?category=${params.slug}&limit=40`).then(r => r.json()).catch(() => ({ docs: [] }))
  ]);
  return { props: { category: catRes, movies: moviesRes.docs || [] } };
}
