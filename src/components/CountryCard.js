import { Link } from "react-router-dom";

function CountryCard({ country }) {
  return (
    <Link
  to={`/country/${country.cca3}`}
  className="country-card"
  onClick={() =>
    sessionStorage.setItem(
      "scrollPosition",
      window.scrollY
    )
  }
>
      <img
        src={country.flags?.png}
        alt={country.name.common}
      />

      <h3>{country.name.common}</h3>

      <p>
        <strong>Capital:</strong>{" "}
        {country.capital?.[0] || "N/A"}
      </p>

      <p>
        <strong>Region:</strong>{" "}
        {country.region}
      </p>

      <p>
        <strong>Population:</strong>{" "}
        {country.population.toLocaleString()}
      </p>
    </Link>
  );
}

export default CountryCard;  