import React from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';

export default function Pagination({ total, perPage, className = '' }) {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const page = parseInt(searchParams.get('page') || '1');
  const pages = Math.max(1, Math.ceil(total / perPage));

  function go(n){
    const params = new URLSearchParams(Object.fromEntries([...searchParams]));
    params.set('page', String(n));
    navigate({ pathname: '/', search: params.toString() });
  }

  if (pages <= 1) return null;
  return (
    <nav className={`${className} flex items-center justify-center gap-2`} aria-label="Pagination">
      <button onClick={()=>go(page-1)} disabled={page<=1} className="px-3 py-1.5 border rounded disabled:opacity-50">Prev</button>
      <span className="text-sm">Page {page} of {pages}</span>
      <button onClick={()=>go(page+1)} disabled={page>=pages} className="px-3 py-1.5 border rounded disabled:opacity-50">Next</button>
    </nav>
  );
}
