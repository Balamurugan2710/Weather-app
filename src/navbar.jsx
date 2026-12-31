import { useState } from 'react';

function Navbar({ onSearch }) {
  const [city, setCity] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    const searchCity = city.trim();
    if (searchCity) onSearch(searchCity);
  }

  return (
<>
<div className="navcard">
      <h3>Weather App</h3>
      <form className="searchbox" onSubmit={handleSubmit}>
        <input
          aria-label="City name"
          placeholder="Enter city name"
          type="text"
          className="input-box"
          value={city}
          onChange={(event) => setCity(event.target.value)}
        />
        <button type="submit" className="btn-solid theme-primary">Search</button>
      </form>
      </div>
  </>
  );
}

export default Navbar;