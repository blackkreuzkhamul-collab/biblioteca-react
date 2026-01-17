import { useState } from 'react';
import SearchBar from '../components/SearchBar';
import FilterBar from '../components/FilterBar';
import BookCard from '../components/BookCard'; // Importamos el nuevo componente
import { librosMock } from '../data/libros';
import './Catalogo.css'; // Crearemos este archivo para la cuadrícula

const Catalogo = () => {
  const [libros, setLibros] = useState(librosMock);

  const filtrarLibros = (termino) => {
    const filtrados = librosMock.filter(libro => 
      libro.titulo.toLowerCase().includes(termino.toLowerCase()) ||
      libro.autor.toLowerCase().includes(termino.toLowerCase())
    );
    setLibros(filtrados);
  };

const filtrarPorCategoria = (cat) => {
    if (cat === 'Todos') {
      setLibros(librosMock);
    } else {
      const filtrados = librosMock.filter(libro => libro.categoria === cat);
      setLibros(filtrados);
    }
  };

  return (
    <main className="catalogo">
      <header className="catalogo__header">
        <h2 className="catalogo__title">Explora nuestro Catálogo</h2>
        <SearchBar onSearch={filtrarLibros} />
        <FilterBar onFilterChange={filtrarPorCategoria} />
      </header>
      
      {/* Usamos BEM para el contenedor de la lista */}
      <section className="catalogo__grid">
        {libros.length > 0 ? (
          libros.map(libro => (
            <BookCard key={libro.id} libro={libro} />
          ))
        ) : (
          <p className="catalogo__empty">No se encontraron libros con ese nombre.</p>
        )}
      </section>
    </main>
  );
};

export default Catalogo;