import "./App.css";
import { useState, useEffect } from "react";

function App() {
  const [countries, setCountries] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRegion, setSelectedRegion] = useState("All");
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchCountries() {
      try {
        const response = await fetch(
          "https://countries.dev/countries?fields=name,flags,flag,capital,population,region",
        );

        if (!response.ok) {
          throw new Error("Failed to fetch countries");
        }

        const data = await response.json();
        setCountries(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setIsLoading(false);
      }
    }

    fetchCountries();
  }, []);

  const filteredCountries = countries.filter((country) => {
    const matchesSearch = country.name.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesRegion = selectedRegion === "All" || country.region === selectedRegion;

    return matchesSearch && matchesRegion;
  });

  return (
    <div className="app">
      <header>
        <h1>Country Explorer</h1>
        <p>Discover countries around the world!</p>
      </header>

      <div className="search-container">
        <input
          type="text"
          placeholder="Search for a country..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="filter-container">
        <select value={selectedRegion} onChange={(e) => setSelectedRegion(e.target.value)}>
          <option value="All">All Regions</option>
          <option value="Africa">Africa</option>
          <option value="Americas">Americas</option>
          <option value="Asia">Asia</option>
          <option value="Europe">Europe</option>
          <option value="Oceania">Oceania</option>
        </select>
      </div>

      {isLoading ? (
        <p>Loading countries...</p>
      ) : error ? (
        <p>{error}</p>
      ) : filteredCountries.length === 0 ? (
        <p>No countries found.</p>
      ) : (
        <div className="countries-container">
          {filteredCountries.map((country) => (
            <div className="country-card" key={country.name}>
              <h2>{country.name}</h2>

              <img src={country.flags.svg} alt={`${country.name} flag`} />

              <p>Capital: {country.capital}</p>
              <p>Population: {country.population.toLocaleString()}</p>
              <p>Region: {country.region}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
