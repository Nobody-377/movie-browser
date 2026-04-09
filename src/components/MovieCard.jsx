import './MovieCard.css';
import cat from '../assets/catsayingno.gif'

const MovieCard = ({ movie, onClick }) => {
  const posterUrl = movie.poster_path 
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` 
    : cat;

  const year = movie.release_date ? movie.release_date.split('-')[0] : 'N/A';
  const movieType = "Movie";

  return (
    <div className="movie-card" onClick={() => onClick(movie.id)}>
      <div className="movie-poster-container">
        <img src={posterUrl} alt={movie.title} className="movie-poster" loading="lazy" />
        <div className="movie-overlay">
          <span className="movie-year">{year}</span>
        </div>
      </div>
      <div className="movie-info">
        <h3 className="movie-title" title={movie.title}>{movie.title}</h3>
        <p className={`movie-type type-movie`}>{movieType}</p>
      </div>
    </div>
  );
};

export default MovieCard;
