import React, { createContext, useState, useContext, useEffect } from 'react';
import * as auth from '../services/auth';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(auth.getCurrentUser());

  useEffect(() => {
    // whenever page loads, sync
    setUser(auth.getCurrentUser());
  }, []);

  async function signIn(email, password) {
    const u = await auth.signIn(email, password);
    setUser(u);
    return u;
  }

  async function signUp(name, email, password) {
    const u = await auth.signUp(name, email, password);
    setUser(u);
    return u;
  }

  function signOut() {
    auth.signOut();
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, signIn, signUp, signOut }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext);
