import axios from 'axios';

const API = 'https://fakestoreapi.com';

export async function fetchCategories(){
  const res = await axios.get(`${API}/products/categories`);
  return res.data;
}

export async function fetchProducts(category){
  const url = category && category !== 'all'
    ? `${API}/products/category/${encodeURIComponent(category)}`
    : `${API}/products`;
  const res = await axios.get(url);
  return res.data;
}

export async function fetchProductById(id){
  const res = await axios.get(`${API}/products/${id}`);
  return res.data;
}
