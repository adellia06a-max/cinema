import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

const MovieDetail = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    fetch(`https://api.themoviedb.org/3/movie/${id}?api_key=2fa8f297328a4293f06805fe0c1b915d&language=ru-RU`)
      .then(res => res.json()).then(data => setMovie(data));
  }, [id]);

  if (!movie) return <div className="container">Загрузка...</div>;

  return (
    <div className="container detail-container">
      <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt="" />
      <div>
        <h1>{movie.title}</h1>
        <p style={{color: '#ffcc00'}}>Рейтинг: {movie.vote_average}</p>
        <p>{movie.overview}</p>
        <p><b>Релиз:</b> {movie.release_date}</p>
        <button className="play-btn">Смотреть онлайн</button>
      </div>
    </div>
  );
};
export default MovieDetail;