import { Link } from 'react-router-dom';

const MovieCard = ({ movie }) => (
  <div className="movie-card">
    {movie.vote_average >= 9 && <span className="badge">Рекомендуем</span>}
    <img src={movie.poster_path ? `https://image.tmdb.org/t/p/w500${movie.poster_path} `: "https://via.placeholder.com/500x750"} alt={movie.title} />
    <div className="card-info">
      <h4>{movie.title || movie.name}</h4>
      <p>Рейтинг: {movie.vote_average}</p>
      <Link to={`/movie/${movie.id}`} className="detail-link">Подробнее</Link>
    </div>
  </div>
);
export default MovieCard;