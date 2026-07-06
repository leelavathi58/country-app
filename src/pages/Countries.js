
import { useEffect, useState } from "react";
import axios from "axios";
import CountryCard from "../components/CountryCard";

function Countries() {
  const [countries, setCountries] = useState([]);
const [sort, setSort] = useState(
  localStorage.getItem("sort") || ""
);
  const [loading, setLoading] = useState(true);
const [search, setSearch] = useState("");
const [region, setRegion] = useState(
  localStorage.getItem("region") || ""
);

useEffect(() => {
  const savedCountries =
    localStorage.getItem("countries");

  if (savedCountries) {
    setCountries(JSON.parse(savedCountries));
    setLoading(false);
    return;
  }

  axios
    .get(
      "https://restcountries.com/v3.1/all?fields=name,capital,region,population,flags,cca2,cca3"
    )
    .then((res) => {
      setCountries(res.data);

      localStorage.setItem(
        "countries",
        JSON.stringify(res.data)
      );

      setLoading(false);
    })
    .catch((err) => {
      console.log(err);
      setLoading(false);
    });
}, []);
useEffect(() => {
  const savedPosition =
    sessionStorage.getItem("scrollPosition");

  if (savedPosition) {
    window.scrollTo(
      0,
      parseInt(savedPosition)
    );
  }
}, []);
useEffect(() => {
  if (countries.length > 0) {
    const savedPosition =
      sessionStorage.getItem("scrollPosition");

    if (savedPosition) {
      setTimeout(() => {
        window.scrollTo(
          0,
          parseInt(savedPosition)
        );
      }, 100);
    }
  }
}, [countries]);
useEffect(() => {
  localStorage.setItem("region", region);
}, [region]);

useEffect(() => {
  localStorage.setItem("sort", sort);
}, [sort]);
const filteredCountries = countries.filter((country) => {
  const term = search.trim().toLowerCase();

  const nameMatch =
    country.name?.common?.toLowerCase().includes(term);

  const capitalMatch =
    country.capital?.[0]?.toLowerCase().includes(term);

  const codeMatch =
    country.cca2?.toLowerCase() === term ||
    country.cca3?.toLowerCase() === term;

  const matchesRegion =
    region === "" || country.region === region;

  return (
    (nameMatch || capitalMatch || codeMatch) &&
    matchesRegion
  );
});
let sortedCountries = [...filteredCountries];

if (sort === "az") {
  sortedCountries.sort((a, b) =>
    a.name.common.localeCompare(b.name.common)
  );
}

if (sort === "za") {
  sortedCountries.sort((a, b) =>
    b.name.common.localeCompare(a.name.common)
  );
}

if (sort === "high") {
  sortedCountries.sort(
    (a, b) => b.population - a.population
  );
}

if (sort === "low") {
  sortedCountries.sort(
    (a, b) => a.population - b.population
  );
}

 if (loading) {
  return (
    <div className="spinner-container">
      <div className="spinner"></div>
    </div>
  );
}

  return (
    <div className="countries-container">
      <h1>🌍 Explore Countries</h1>

      <input
        type="text"
        placeholder="Search by country name, code, capital..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-box"
      />
      <select
  className="sort-box"
  value={sort}
  onChange={(e) => setSort(e.target.value)}
>
  <option value="">Sort Countries</option>
  <option value="az">Name A-Z</option>
  <option value="za">Name Z-A</option>
  <option value="high">Population High-Low</option>
  <option value="low">Population Low-High</option>
</select>

      <select
       className="region-filter"
  value={region}
  onChange={(e) => setRegion(e.target.value)}
>
  <option value="">All Regions</option>
  <option value="Africa">Africa</option>
  <option value="Americas">Americas</option>
  <option value="Asia">Asia</option>
  <option value="Europe">Europe</option>
  <option value="Oceania">Oceania</option>
</select>

      <p className="result-count">
       🌍 Showing {sortedCountries.length} Countries
      </p>

      <div className="country-grid">
        {sortedCountries.length > 0 ? (
         sortedCountries.map((country) => (
            <CountryCard
              key={country.cca3}
              country={country}
            />
          ))
        ) : (
          <h2>No countries found</h2>
        )}
      </div>
    </div>
  );
}

export default Countries;