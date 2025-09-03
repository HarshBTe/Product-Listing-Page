import React from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';

export default function FilterSidebar({ categories = [] }) {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const cat = searchParams.get('cat') || 'all';
  const sort = searchParams.get('sort') || 'relevance';

  function update(key, value){
    const params = new URLSearchParams(Object.fromEntries([...searchParams]));
    params.set(key, value);
    params.set('page', '1');
    navigate({ pathname: '/', search: params.toString() });
  }

  return (
    <div className="card p-4 sticky top-4">
      <h3 className="font-semibold mb-3">Filters</h3>
      <label className="block text-sm font-medium mb-1">Category</label>
      <select className="w-full border rounded-lg px-3 py-2 mb-4" value={cat} onChange={(e)=>update('cat', e.target.value)}>
        {categories.map(c => <option key={c} value={c}>{c}</option>)}
      </select>
      <label className="block text-sm font-medium mb-1">Sort by</label>
      <select className="w-full border rounded-lg px-3 py-2" value={sort} onChange={(e)=>update('sort', e.target.value)}>
        <option value="relevance">Relevance</option>
        <option value="price-asc">Price: Low to High</option>
        <option value="price-desc">Price: High to Low</option>
      </select>
    </div>
  );
}
