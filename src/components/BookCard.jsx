import { Link } from 'react-router-dom';
import './BookCard.css';

const BookCard = ({ libro }) => {
  return (
    <article className="book-card">
      <img 
        src={libro.imagen || 'https://via.placeholder.com/150'} 
        alt={libro.imagen} 
        className="book-card__image" 
      />
      <div className="book-card__info">
        <h3 className="book-card__title">{libro.titulo}</h3>
        <p className="book-card__author">{libro.autor}</p>
        <span className="book-card__isbn">ISBN: {libro.isbn}</span>
        
        {/* Usamos Link para ir a la ruta dinámica /libro/id */}
        <Link to={`/libro/${libro.id}`} className="book-card__button">
          Ver detalles
        </Link>
      </div>
    </article>
  );
};

export default BookCard;