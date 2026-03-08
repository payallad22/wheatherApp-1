import React from 'react';
import './SearchBar.css';

const SearchBar = ({ onSearch, city, setCity }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(city);
  };

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <div className="search-input-wrapper">
        <input
          type="text"
          className="search-input"
          placeholder="Enter city name..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button type="submit" className="search-button">
          <span className="search-icon">🔍</span>
          Search
        </button>
      </div>
    </form>
  );
};

export default SearchBar;
