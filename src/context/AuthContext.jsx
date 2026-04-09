import React, { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [wishlist, setWishlist] = useState([]);

  // Load from local storage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('cinematica_user');
    const storedWishlist = localStorage.getItem('cinematica_wishlist');
    
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    if (storedWishlist) {
      setWishlist(JSON.parse(storedWishlist));
    }
  }, []);

  const login = (email, password) => {
    // Mock login logic
    const loggedInUser = { email, name: email.split('@')[0] };
    setUser(loggedInUser);
    localStorage.setItem('cinematica_user', JSON.stringify(loggedInUser));
  };

  const signup = (name, email, password) => {
    // Mock signup logic
    const newUser = { name, email };
    setUser(newUser);
    localStorage.setItem('cinematica_user', JSON.stringify(newUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('cinematica_user');
  };

  const addToWishlist = (movie) => {
    if (!user) return false; // Not allowed
    
    // Check if already in wishlist
    if (!wishlist.some(item => item.id === movie.id)) {
      const newWishlist = [...wishlist, movie];
      setWishlist(newWishlist);
      localStorage.setItem('cinematica_wishlist', JSON.stringify(newWishlist));
    }
    return true;
  };

  const removeFromWishlist = (movieId) => {
    const newWishlist = wishlist.filter(item => item.id !== movieId);
    setWishlist(newWishlist);
    localStorage.setItem('cinematica_wishlist', JSON.stringify(newWishlist));
  };

  const isInWishlist = (movieId) => {
    return wishlist.some(item => item.id === movieId);
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      login, 
      signup, 
      logout,
      wishlist,
      addToWishlist,
      removeFromWishlist,
      isInWishlist
    }}>
      {children}
    </AuthContext.Provider>
  );
};
