import React from 'react';
import { Routes, Route } from 'react-router-dom';
import routes from './routes';
import { AuthProvider } from './contexts/AuthContext';
import Header from './components/Header';

export default function App(){
  return (
    <AuthProvider>
      <Header />
      <main className="container-narrow px-4 md:px-6 py-6">
        <Routes>
          {routes.map(r => <Route key={r.path} path={r.path} element={<r.element/>} />)}
        </Routes>
      </main>
    </AuthProvider>
  );
}
