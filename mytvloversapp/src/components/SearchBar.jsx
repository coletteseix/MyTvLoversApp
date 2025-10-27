import React, { useState, useEffect } from 'react';
import { FaSearch } from "react-icons/fa";
import "./SearchBar.css";

export const SearchBar = ({ setResults }) => {
   const [input, setInput] = useState("");

  useEffect(() => {
    if (input !== "") {
      fetch(`https://api.tvmaze.com/search/shows?q=${input}`)
        .then((response) => response.json())
        .then((data) => console.log(data));
    }
  }, [input, setResults]);

  const handleChange = (e) => {
    setInput(e.target.value);
  };
  return (
    <div className = "input-wrapper"> 
      <FaSearch id="search-icon" />
      <input 
        placeholder="Enter your fave show name..." 
        value={input}
        onChange={handleChange}
      />
    </div>
  );
};