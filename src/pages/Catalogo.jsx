import { useEffect, useState } from "react";
import SearchBar from "../components/SearchBar";
import FilterBar from "../components/FilterBar";
import BookCard from "../components/BookCard";
import "./Catalogo.css";
import { getCatalogo, buscarLibros, sugerirLibros } from "../services/api";

const Catalogo = () => {
  const [libros, setLibros] = useState([]);
  const [todosLosLibros, setTodosLosLibros] = useState([]);

  const filtrarLibros = async (termino) => {
    try {
      if (!termino) {
        setLibros(todosLosLibros);
        return;
      }

      const sugerencias = await sugerirLibros(termino);
      setLibros(sugerencias);

    } catch (error) {
      console.error("Error obteniendo sugerencias:", error);
    }
  };

const filtrarPorCategoria = async (cat) => {
  try {
    if (cat === "Todos") {
      const data = await getCatalogo();
      setLibros(data);
      return;
    }

    const resultados = await librosPorCategoria(cat);
    setLibros(resultados);

  } catch (error) {
    console.error("Error filtrando categoría:", error);
  }
};

  useEffect(() => {
    const cargarCatalogo = async () => {
      try {
        const data = await getCatalogo();
        setLibros(data);
        setTodosLosLibros(data);
      } catch (error) {
        console.error("Error al cargar el catálogo:", error);
      }
    };

    cargarCatalogo();
  }, []);

  return (
    <main className="catalogo">
      <header className="catalogo__header">
        <h2 className="catalogo__title">Explora nuestro Catálogo</h2>
        <SearchBar onSearch={filtrarLibros} />
        <FilterBar onFilterChange={filtrarPorCategoria} />
      </header>

      <section className="catalogo__grid">
        {libros.length > 0 ? (
          libros.map((libro) => (
            <BookCard key={libro.id} libro={libro} />
          ))
        ) : (
          <p className="catalogo__empty">
            No se encontraron libros con ese nombre.
          </p>
        )}
      </section>
    </main>
  );
};

export default Catalogo;