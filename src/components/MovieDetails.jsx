import React, { useEffect, useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import './MovieDetails.css';
import cat from '../assets/catsayingno.gif'

const MovieDetails = ({ movieId, onClose, apiKey }) => {
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { user, isInWishlist, addToWishlist, removeFromWishlist } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleWishlistToggle = () => {
    if (!user) {
      onClose();
      navigate('/login');
      return;
    }

    if (isInWishlist(details.id)) {
      removeFromWishlist(details.id);
    } else {
      addToWishlist({
        id: details.id,
        title: details.title,
        poster_path: details.poster_path,
        release_date: details.release_date
      });
    }
  };

  useEffect(() => {
    const fetchDetails = async () => {
      setLoading(true);
      setError('');
      try {
        const response = await fetch(`https://api.themoviedb.org/3/movie/${movieId}?api_key=${apiKey}&append_to_response=credits`);
        const data = await response.json();
        
        if (!data.status_code) {
          setDetails(data);
        } else {
          setError(data.status_message || 'Failed to fetch details');
        }
      } catch (err) {
        setError('Network error occurred.');
      } finally {
        setLoading(false);
      }
    };

    if (movieId) {
      fetchDetails();
    }
  }, [movieId, apiKey]);

  if (!movieId) return null;

  return (
    <div className={`modal-overlay ${movieId ? 'active' : ''}`} onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>

        {loading ? (
          <div className="modal-loading">
            <div className="spinner"></div>
            <p>Loading details...</p>
          </div>
        ) : error ? (
          <div className="modal-error">{error}</div>
        ) : details && (
          <div className="details-body">
            <div className="details-poster-wrapper">
              <img 
                src={details.poster_path ? `https://image.tmdb.org/t/p/w500${details.poster_path}` : cat} 
                alt={details.title} 
                className="details-poster" 
              />
            </div>
            
            <div className="details-info">
              <h2 className="details-title">
                {details.title} <span className="details-year">({details.release_date ? details.release_date.split('-')[0] : 'N/A'})</span>
              </h2>
              
              <button 
                className={`wishlist-btn ${isInWishlist(details.id) ? 'in-wishlist' : ''}`}
                onClick={handleWishlistToggle}
              >
                {isInWishlist(details.id) ? '♥ Remove from Wishlist' : '♡ Add to Wishlist'}
              </button>
              
              <div className="details-meta">
                <span className="meta-item">{details.runtime} min</span>
                <span className="meta-item">{details.genres ? details.genres.map(g => g.name).join(', ') : 'N/A'}</span>
              </div>
              
              <div className="details-ratings">
                <div className="rating-pill">
                  <span className="rating-icon">⭐</span>
                  <span className="rating-value">{details.vote_average ? details.vote_average.toFixed(1) : 'N/A'}</span>
                  <span className="rating-source">TMDB</span>
                </div>
              </div>

              <div className="details-plot">
                <h3>Synopsis</h3>
                <p>{details.overview}</p>
              </div>
              
              <div className="details-crew">
                <div className="crew-section">
                  <h4>Director</h4>
                  <p>{details.credits?.crew?.find(c => c.job === 'Director')?.name || 'N/A'}</p>
                </div>
                <div className="crew-section">
                  <h4>Cast</h4>
                  <p>{details.credits?.cast?.slice(0, 5).map(c => c.name).join(', ') || 'N/A'}</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MovieDetails;
