import './SearchBar.css';

const SearchBar = ({ onSearch }) => {
  return (
    <div className="search-bar">
      <input 
        type="text" 
        className="search-bar__input" 
        placeholder="Buscar por título, autor o ISBN..." 
        onChange={(e) => onSearch(e.target.value)}
      />
      <button className="search-bar__button">Buscar</button>
    </div>
  );
};

export default SearchBar;