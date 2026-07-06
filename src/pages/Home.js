import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home-container">
      <div className="hero-section">
        <h1>🌍 Welcome to Country Explorer</h1>

        <p>
          Discover detailed information about countries around the world.
          Search countries by name, capital city, or country code and
          explore their population, region, flags, and more.
        </p>

        <Link to="/countries" className="explore-btn">
          Explore Countries
        </Link>
      </div>

      <div className="features">
        <div className="feature-card">
          <h3>🔍 Smart Search</h3>
          <p>Search countries using name, capital city, or code.</p>
        </div>

        <div className="feature-card">
          <h3>🌎 Region Filter</h3>
          <p>Browse countries by continent and region.</p>
        </div>

        <div className="feature-card">
          <h3>📊 Detailed Information</h3>
          <p>View population, region, capital, flags, and more.</p>
        </div>
      </div>
    </div>
  );
}

export default Home;
