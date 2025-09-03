import React, { useEffect, useState } from 'react';
import FilterSidebar from '../components/FilterSidebar';
import ProductGrid from '../components/ProductGrid';
import { fetchCategories, fetchProducts } from '../services/api';
import { useSearchParams } from 'react-router-dom';

const PER_PAGE = 12;

export default function Home(){
  const [categories, setCategories] = useState(['all']);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const params = useSearchParams()[0];

  const q = params.get('q') || '';
  const cat = params.get('cat') || 'all';
  const sort = params.get('sort') || 'relevance';
  const page = Math.max(1, parseInt(params.get('page') || '1'));

  useEffect(() => {
    setLoading(true);
    (async ()=>{
      try {
        const cats = await fetchCategories();
        setCategories(['all', ...cats]);
        const prods = await fetchProducts(cat);
        setProducts(prods);
      } catch(e) {
        console.error(e);
      } finally { setLoading(false); }
    })()
  }, [cat]);

  // client-side filtering & sorting
  let filtered = products.filter(p => {
    if (!q) return true;
    const t = q.toLowerCase();
    return p.title.toLowerCase().includes(t) || (p.description && p.description.toLowerCase().includes(t));
  });

  if (sort === 'price-asc') filtered.sort((a,b)=>a.price-b.price);
  if (sort === 'price-desc') filtered.sort((a,b)=>b.price-a.price);

  const total = filtered.length;
  const start = (page - 1) * PER_PAGE;
  const pageItems = filtered.slice(start, start + PER_PAGE);

  return (
    <div className="grid grid-cols-1 md:grid-cols-[260px,1fr] gap-6">
      <aside><FilterSidebar categories={categories} /></aside>
      <section>
        <header className="mb-6">
          <h1 className="text-2xl md:text-3xl font-semibold">Discover our products</h1>
          <p className="text-gray-600 mt-1">Lightweight demo store with filters, sorting and auth (frontend only).</p>
        </header>

        {loading ? (
          <p>Loading…</p>
        ) : (
          <ProductGrid items={pageItems} total={total} perPage={PER_PAGE} />
        )}
      </section>
    </div>
  );
}
