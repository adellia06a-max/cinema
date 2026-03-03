import { useState, useEffect } from 'react';
import MovieCard from '../components/MovieCard'; 

const Series = () => {
  const [series, setSeries] = useState([]);
  const API_KEY = "2fa8f297328a4293f06805fe0c1b915d";
  const TV_API = `https://api.themoviedb.org/3/discover/tv?api_key=${API_KEY}&language=ru-RU&sort_by=popularity.desc`;

  useEffect(() => {
    fetch(TV_API)
      .then(res => res.json())
      .then(data => setSeries(data.results || []));
  }, []);

  return (
    <div className="container">
      <h1 className="section-title">Популярные сериалы</h1>
      <div className="movie-grid">
        {series.map(item => (
          <MovieCard key={item.id} movie={{...item, title: item.name}} /> 
        ))}
      </div>
    </div>
  );
};

export default Series;