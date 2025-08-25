import React, {UseState} from 'react'

import {FaSearch} from "react-icons/fa"
import "./SearchBar.css";

export const SearchBar = () => {
   const [input, setInput] = UseState("");

   const fetchData = (value) => {
    fetch(`https://api.tvmaze.com/search/shows?q=${value}`)
   }

   const handleChange = (value) => {
    setInput(value)
    fetchData(value)
   }

    return (
    <div className = "input-wrapper"> 
      <FaSearch id="search-icon" />
      <input placeholder="Type to search..." 
      value={input}
      onChange={(e) => handleChange(e.target.value)}
      />
    </div>
    );
}