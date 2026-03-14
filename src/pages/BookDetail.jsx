import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getLibroPorId } from "../services/api";
import Notification from "../components/Notification";
import "./BookDetail.css";

const BookDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [libro, setLibro] = useState(null);
  const [mostrarNotificacion, setMostrarNotificacion] = useState(false);

  useEffect(() => {
    const cargarLibro = async () => {
      try {
        const data = await getLibroPorId(id);
        setLibro(data);
      } catch (error) {
        console.error("Error al cargar el libro:", error);
      }
    };

    cargarLibro();
  }, [id]);

  if (!libro) {
    return <p>Cargando libro...</p>;
  }

  const manejarReserva = () => {
    setMostrarNotificacion(true);
    setTimeout(() => setMostrarNotificacion(false), 3000);
  };

  return (
    <div className="book-detail">
      <button className="book-detail__back" onClick={() => navigate(-1)}>
        ← Volver
      </button>

      <div className="book-detail__content">
        <img
          src={libro.imagen}
          alt={libro.titulo}
          className="book-detail__image"
        />

        <div className="book-detail__info">
          <h1 className="book-detail__title">{libro.titulo}</h1>
          <h2 className="book-detail__author">{libro.autor}</h2>

          <p className="book-detail__description">
            Esta es una descripción detallada del libro "{libro.titulo}".
            Aquí puedes añadir más datos si quieres.
          </p>

          <span className="book-detail__isbn">ISBN: {libro.isbn}</span>

          <button
            className="book-detail__reserve"
            onClick={manejarReserva}
          >
            Reservar Libro
          </button>
        </div>
      </div>

      <Notification
        mensaje={`¡Has reservado "${libro.titulo}" con éxito!`}
        mostrar={mostrarNotificacion}
        alCerrar={() => setMostrarNotificacion(false)}
      />
    </div>
  );
};

export default BookDetail;