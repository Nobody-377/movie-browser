import React, { useContext, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import MovieCard from '../components/MovieCard';
import MovieDetails from '../components/MovieDetails';
import '../App.css'; // Reuse app layout styles

const Wishlist = () => {
  const { user, wishlist } = useContext(AuthContext);
  const [selectedMovie, setSelectedMovie] = useState(null);

  const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

  // If user is not logged in, redirect them. This shouldn't normally be hit if UI restricts access,
  // but it's a good safeguard for direct URL access.
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <>
      <main>
        <div style={{ padding: '2rem 1.5rem', textAlign: 'center' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem', color: 'var(--text-main)' }}>Your Wishlist</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>
            {wishlist.length} {wishlist.length === 1 ? 'movie' : 'movies'} saved
          </p>
        </div>

        {wishlist.length > 0 ? (
          <div className="movies-grid">
            {wishlist.map((movie) => (
              <MovieCard 
                key={movie.id} 
                movie={movie} 
                onClick={setSelectedMovie} 
              />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            Your wishlist is currently empty. Start discovering movies from the home page!
          </div>
        )}
      </main>

      {selectedMovie && (
        <MovieDetails 
          movieId={selectedMovie} 
          apiKey={API_KEY} 
          onClose={() => setSelectedMovie(null)} 
        />
      )}
    </>
  );
};

export default Wishlist;
