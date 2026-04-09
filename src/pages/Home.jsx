import React, { useState, useEffect } from 'react';
import SearchBar from '../components/SearchBar';
import MovieCard from '../components/MovieCard';
import MovieDetails from '../components/MovieDetails';

const API_KEY = import.meta.env.VITE_TMDB_API_KEY ; 

const Home = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [selectedMovie, setSelectedMovie] = useState(null);

  const fetchMovies = async (query) => {
    setLoading(true);
    setError('');
    
    try {
      const response = await fetch(`https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${query}`);
      const data = await response.json();
      
      if (data.results && data.results.length > 0) {
        setMovies(data.results);
      } else {
        setError('No movies found.');
        setMovies([]);
      }
    } catch (err) {
      setError('An error occurred while fetching movies. Please try again.');
      setMovies([]);
    } finally {
      setLoading(false);
    }
  };

  // Initial fetch with a default popular query
  useEffect(() => {
    fetchMovies('inception');
  }, []);

  return (
    <>
      <main>
        <SearchBar onSearch={fetchMovies} />

        {loading ? (
          <div className="loading">
            <div style={{ paddingBottom: '1rem' }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--accent-color)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="animate-spin">
                <line x1="12" y1="2" x2="12" y2="6"></line>
                <line x1="12" y1="18" x2="12" y2="22"></line>
                <line x1="4.93" y1="4.93" x2="7.76" y2="7.76"></line>
                <line x1="16.24" y1="16.24" x2="19.07" y2="19.07"></line>
                <line x1="2" y1="12" x2="6" y2="12"></line>
                <line x1="18" y1="12" x2="22" y2="12"></line>
                <line x1="4.93" y1="19.07" x2="7.76" y2="16.24"></line>
                <line x1="16.24" y1="7.76" x2="19.07" y2="4.93"></line>
              </svg>
            </div>
            Searching database...
          </div>
        ) : error ? (
          <div className="error">{error}</div>
        ) : movies.length > 0 ? (
          <div className="movies-grid">
            {movies.map((movie) => (
              <MovieCard 
                key={movie.id} 
                movie={movie} 
                onClick={setSelectedMovie} 
              />
            ))}
          </div>
        ) : (
          <div className="empty-state">No movies to display. Search for something!</div>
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

export default Home;
