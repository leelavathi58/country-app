
import { useParams ,useNavigate} from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

function CountryDetails() {
  const { code } = useParams();
  const [country, setCountry] = useState(null);
  const navigate = useNavigate();
useEffect(() => {
  axios
    .get(
      `https://restcountries.com/v3.1/alpha/${code}`
    )
    .then((res) => setCountry(res.data[0]))
    .catch((err) => console.log(err));
}, [code]);

  if (!country) return <h2>Loading...</h2>;

return (
  <div className="details-container">

    <button
      className="back-btn"
      onClick={() => window.history.back()}
    >
      ← Back
    </button>

    <h1>{country.name.common}</h1>

 <img
  src={country.flags.png}
  alt={country.name.common}
  className="country-flag"
/>

    <p>
      <strong>Official Name:</strong>{" "}
      {country.name.official}
    </p>

    <p>
      <strong>Capital:</strong>{" "}
      {country.capital?.[0]}
    </p>

    <p>
      <strong>Region:</strong>{" "}
      {country.region}
    </p>

    <p>
      <strong>Sub Region:</strong>{" "}
      {country.subregion}
    </p>

    <p>
      <strong>Population:</strong>{" "}
      {country.population.toLocaleString()}
    </p>

    <p>
      <strong>Area:</strong>{" "}
      {country.area.toLocaleString()} km²
    </p>

    <p>
      <strong>Country Code:</strong>{" "}
      {country.cca2}
    </p>
    <p>
  <strong>Languages:</strong>{" "}
  {country.languages
    ? Object.values(country.languages).join(", ")
    : "N/A"}
</p>

<p>
  <strong>Currencies:</strong>{" "}
  {country.currencies
    ? Object.values(country.currencies)
        .map((c) => c.name)
        .join(", ")
    : "N/A"}
</p>

<a
  href={country.maps?.googleMaps}
  target="_blank"
  rel="noreferrer"
  className="map-btn"
>
  📍 View on Google Maps
</a>

  </div>
);
}

export default CountryDetails;