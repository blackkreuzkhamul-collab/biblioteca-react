import './FilterBar.css';

const FilterBar = ({ onFilterChange }) => {
  const categorias = ['Todos', 'Clásicos', 'Realismo', 'Distopía'];

  return (
    <div className="filter-bar">
      <span className="filter-bar__label">Filtrar por categoría:</span>
      <div className="filter-bar__options">
        {categorias.map(cat => (
          <button 
            key={cat} 
            className="filter-bar__button"
            onClick={() => onFilterChange(cat)}
          >
            {cat}
          </button>
        ))}
      </div>
    </div>
  );
};

export default FilterBar;