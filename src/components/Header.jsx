import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function Header(){
  const { user, signOut } = useAuth();
  const loc = useLocation();

  return (
    <header className="border-b bg-white">
      <div className="container-narrow px-4 md:px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <Link to="/" className="font-bold tracking-wide">LOGO</Link>
          <nav className="hidden md:flex gap-5 text-sm text-gray-600">
            <Link to="/">Shop</Link>
            <a href="#" onClick={(e)=>e.preventDefault()}>Skulls</a>
            <a href="#" onClick={(e)=>e.preventDefault()}>Stories</a>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          {loc.pathname === '/' && (
            <form className="hidden sm:block">
              <input name="q" placeholder="Search products" className="rounded-full border px-4 py-2 text-sm w-64" />
            </form>
          )}
          {user ? (
            <div className="flex items-center gap-3 text-sm">
              <span className="hidden sm:inline">Hi, {user.name || user.email}</span>
              <button onClick={signOut} className="px-3 py-1.5 border rounded-full">Sign out</button>
            </div>
          ) : (
            <div className="flex items-center gap-3 text-sm">
              <Link to="/sign-in" className="px-3 py-1.5 border rounded-full">Sign in</Link>
              <Link to="/sign-up" className="px-3 py-1.5 bg-black text-white rounded-full">Sign up</Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
