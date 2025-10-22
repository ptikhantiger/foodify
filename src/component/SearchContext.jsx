// src/component/SearchContext.jsx
import React, { createContext, useContext, useState } from "react";

const SearchContext = createContext();

export const SearchProvider = ({ children }) => {
  const [query, setQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);

  // Function to handle search logic
  const handleSearch = async (value) => {
    setQuery(value);

    if (!value.trim()) {
      setSearchResults([]);
      return;
    }

    try {
      // You can replace this API with your own
      const res = await fetch(
        `https://dummyjson.com/recipes/search?q=${value}`
      );
      const data = await res.json();

      if (data.recipes && data.recipes.length > 0) {
        setSearchResults(data.recipes);
      } else {
        setSearchResults([]);
      }
    } catch (err) {
      console.error("Search failed:", err);
      setSearchResults([]);
    }
  };

  return (
    <SearchContext.Provider value={{ query, handleSearch, searchResults }}>
      {children}
    </SearchContext.Provider>
  );
};

export const useGlobalSearch = () => useContext(SearchContext);
