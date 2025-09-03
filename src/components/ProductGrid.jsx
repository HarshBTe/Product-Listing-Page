import React from 'react';
import ProductCard from './ProductCard';
import Pagination from './Pagination';

export default function ProductGrid({ items, total, perPage }) {
  return (
    <div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {items.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
      <Pagination total={total} perPage={perPage} className="mt-8" />
    </div>
  );
}
