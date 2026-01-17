import { useNavigate } from 'react-router-dom'; // Importamos la herramienta de navegación
import './Hero.css';

const Hero = () => {
  const navigate = useNavigate(); // Creamos la función para navegar

  return (
    <section className="hero">
      <div className="hero__container">
        <h1 className="hero__title">Bienvenido a la Biblioteca Digital</h1>
        <p className="hero__subtitle">
          Encuentra miles de libros y gestiónalos de forma sencilla.
        </p>
        {/* Al hacer clic, saltamos a la ruta /catalogo */}
        <button 
          className="hero__button hero__button--explore"
          onClick={() => navigate('/catalogo')}
        >
          Explorar Catálogo
        </button>
      </div>
    </section>
  );
};

export default Hero;