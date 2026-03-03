import { useState, useEffect } from 'react';
import MovieCard from '../components/MovieCard';

const Home = () => {
  const [movies, setMovies] = useState([]);
  const [term, setTerm] = useState('');
  const API_KEY = "2fa8f297328a4293f06805fe0c1b915d";

  const fetchMovies = (url) => {
    fetch(url).then(res => res.json()).then(data => setMovies(data.results || []));
  };

  useEffect(() => {
    fetchMovies(`https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&language=ru-RU`);
  }, []);

  const onSearch = (e) => {
    e.preventDefault();
    const url = term 
      ? `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&language=ru-RU&query=${term}`
      : `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&language=ru-RU`;
    fetchMovies(url);
  };

  return (
    <div className="container">
      <div className="header-section">
        <h1>Популярные фильмы</h1>
        <form onSubmit={onSearch} className="search-form">
          <input placeholder="Поиск фильма..." value={term} onChange={e => setTerm(e.target.value)} />
          <button type="submit">Найти</button>
        </form>
      </div>
      <div className="movie-grid">
        {movies.map(m => <MovieCard key={m.id} movie={m} />)}
      </div>
    </div>
  );
};
export default Home;