import './Stats.css';

const Stats = () => {
  const datos = [
    { etiqueta: 'Libros', valor: '+5,000' },
    { etiqueta: 'Usuarios', valor: '1,200' },
    { etiqueta: 'Sedes', valor: '4' }
  ];

  return (
    <section className="stats">
      {datos.map((item, index) => (
        <div key={index} className="stats__item">
          <h2 className="stats__number">{item.valor}</h2>
          <p className="stats__label">{item.etiqueta}</p>
        </div>
      ))}
    </section>
  );
};

export default Stats;