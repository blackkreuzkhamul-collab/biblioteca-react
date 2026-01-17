import './Testimonials.css';

const Testimonials = () => {
  const opiniones = [
    { id: 1, usuario: "Ana G.", texto: "La mejor biblioteca digital que he usado." },
    { id: 2, usuario: "Carlos M.", texto: "El sistema de reserva es rapidísimo." }
  ];

  return (
    <section className="testimonials">
      <h2 className="testimonials__title">Lo que dicen nuestros lectores</h2>
      <div className="testimonials__container">
        {opiniones.map(op => (
          <div key={op.id} className="testimonials__card">
            <p className="testimonials__text">"{op.texto}"</p>
            <span className="testimonials__author">- {op.usuario}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;