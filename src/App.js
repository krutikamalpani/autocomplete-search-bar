import { useState, useEffect } from "react";
import "./styles.css";

export default function App() {
  const [searchInput, setSearchInput] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  // cache is a key-value pair data of objects where key
  // would be searchInput and value would be data for that
  // particular search input
  const [cache, setCache] = useState({});

  const fetchData = async () => {
    if (cache[searchInput]) {
      console.log("CACHE Call", searchInput);
      setSuggestions(cache[searchInput]);
      return;
    }
    console.log("API Call", searchInput);
    const result = await fetch(
      "https://dummyjson.com/recipes/search?limit=500&q=" + searchInput
    );
    const data = await result.json();
    if (data) console.log(data);
    setSuggestions(data?.recipes);
    setCache((prev) => ({ ...prev, [searchInput]: data?.recipes }));
  };

  // useEffect(() => {
  //   if (suggestions) {
  //     setShowSuggestions(true);
  //   } else {
  //     setShowSuggestions(false);
  //   }
  // }, [suggestions]);

  useEffect(() => {
    const timer = setTimeout(fetchData, 300);

    return () => {
      clearTimeout(timer);
    };
  }, [searchInput]);

  const handleSearchInputChange = (e) => {
    setSearchInput(e.target.value);
  };

  return (
    <div className="App">
      <h2>Autocomplete Search Bar</h2>
      <div>
        <input
          className="search-bar"
          type="text"
          value={searchInput}
          onChange={(e) => handleSearchInputChange(e)}
          placeholder="Type here to search"
          onFocus={() => setShowSuggestions(true)}
          onBlur={() => setShowSuggestions(false)}
        />
        {showSuggestions && (
          <div className="suggestion-container">
            {suggestions.map((suggestion) => (
              <span
                className="result"
                key={suggestion.id}
                onClick={() => setSearchInput(suggestion.name)}
              >
                {suggestion.name}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
