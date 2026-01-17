import { Link } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar__logo">
        <Link to="/" className="navbar__link">Mi Biblioteca</Link>
      </div>
      <ul className="navbar__menu">
        <li className="navbar__item">
          <Link to="/" className="navbar__link">Inicio</Link>
        </li>
        <li className="navbar__item">
          <Link to="/catalogo" className="navbar__link">Catálogo</Link>
        </li>
        <li className="navbar__item">
          <Link to="/prestamos" className="navbar__link">Mis Préstamos</Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;