import React from "react";
import "../styles/searchbar.css";

const SearchBar = ({ onSearch }) => {
  return (
    <input
      type="text"
      placeholder="Search products..."
      onChange={(e) => onSearch(e.target.value)}
      className="search-input"
    />
  );
};

export default SearchBar;