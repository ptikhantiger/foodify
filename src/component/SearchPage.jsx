// src/component/SearchPage.jsx
import React from "react";
import { useGlobalSearch } from "./SearchContext";
import "./SearchPage.css";

const SearchPage = ({ addToCart }) => {
  const { query, searchResults } = useGlobalSearch();

  return (
    <div className="foodify-search-page">
      <div className="foodify-search-container">
        <h2 className="foodify-search-title">
          🔍 Search Results for: <span>{query || ""}</span>
        </h2>

        {searchResults.length === 0 ? (
          <p className="foodify-search-empty">
            No items found. Try another keyword.
          </p>
        ) : (
          <div className="foodify-search-grid">
            {searchResults.map((item) => (
              <div key={item.id} className="foodify-search-card">
                <img
                  src={item.image}
                  alt={item.name}
                  className="foodify-search-img"
                />
                <div className="foodify-search-info">
                  <h3>{item.name}</h3>
                  <p className="muted">
                    {item.cuisine} | {item.difficulty}
                  </p>
                  <div className="foodify-search-footer">
                    <span className="price">${item.id + 10}</span>
                    <button
                      onClick={() => addToCart(item)}
                      className="btn-outline"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchPage;
