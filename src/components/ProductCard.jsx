import React from 'react';
import { Link } from 'react-router-dom';

export default function ProductCard({ product }){
  return (
    <article className="group card overflow-hidden">
      <div className="relative aspect-[4/3] bg-subtle flex items-center justify-center p-4">
        <img src={product.image} alt={product.title} className="max-h-40 object-contain" />
        <button className="absolute right-3 top-3 bg-white/80 rounded-full px-3 py-1 text-xs border opacity-0 group-hover:opacity-100 transition">♡</button>
      </div>
      <div className="p-4">
        <h3 className="line-clamp-2 min-h-[40px] text-sm font-medium">{product.title}</h3>
        <div className="mt-2 flex items-center justify-between">
          <span className="font-semibold">${product.price.toFixed(2)}</span>
          <Link to={`/product/${product.id}`} className="text-xs px-3 py-1.5 rounded-full border">View</Link>
        </div>
      </div>
    </article>
  )
}
