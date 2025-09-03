import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { fetchProductById } from '../services/api';

export default function Product(){
  const { id } = useParams();
  const [p, setP] = useState(null);

  useEffect(()=>{
    (async ()=>{
      const prod = await fetchProductById(id);
      setP(prod);
    })()
  }, [id]);

  if (!p) return <p>Loading…</p>;
  return (
    <div className="grid md:grid-cols-2 gap-8">
      <div className="relative aspect-square bg-subtle card flex items-center justify-center p-8">
        <img src={p.image} alt={p.title} className="max-h-96 object-contain" />
      </div>
      <div>
        <h1 className="text-2xl font-semibold">{p.title}</h1>
        <p className="mt-2 text-gray-600">{p.description}</p>
        <div className="mt-6 text-2xl font-bold">${p.price.toFixed(2)}</div>
      </div>
    </div>
  );
}
