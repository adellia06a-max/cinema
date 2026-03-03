import { Link } from 'react-router-dom';

const Navbar = () => (
  <nav>
    <Link to="/" className="logo">MOVIE-KG</Link>
    <div className="nav-links">
      <Link to="/">Главная</Link>
      <Link to="/series">Сериалы</Link>
      <Link to="/news">Новости</Link>
      <Link to="/about">О нас</Link>
    </div>
  </nav>
);
export default Navbar;