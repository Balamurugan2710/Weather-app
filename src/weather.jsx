import { useEffect, useState } from 'react';
import Wind from './assets/windspeed.jpg';
import Thermometer from './assets/thermometer.webp';
import { fetchWeather } from './fetchweather';


function Weather({ city }) {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!city) return;

    const controller = new AbortController();
    setLoading(true);
    setError('');

    fetchWeather(city, controller.signal)
      .then(setWeather)
      .catch((fetchError) => {
        if (fetchError.name !== 'AbortError') {
          setError(fetchError.message);
          setWeather(null);
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [city]);

  return (
    <main className="maincard">
      <section className="numcard" aria-live="polite">
        {loading && <p className="status-message">Loading weather...</p>}
        {error && <p className="status-message error-message">{error}</p>}
        {!loading && !error && weather && (
          <>
            <div className="weather">
              <img
                className="condition-icon"
                src={`https:${weather.current.condition.icon}`}
                alt={weather.current.condition.text}
              />
              <h1>{(weather.current.temp_c)}°C</h1>
              <p className="condition">{weather.current.condition.text}</p>
              <h2>{weather.location.name}, {weather.location.country}</h2>
            </div>
            <div className="location">
              <p>Latitude: {weather.location.lat}</p>
              <p>Longitude: {weather.location.lon}</p>
            </div>
            <div className="conditions">
              <div className="condition-item">
                <img src={Wind} alt="" />
                <p>Wind: {weather.current.wind_kph} km/h</p>
              </div>
              <div className="condition-item">
                <img src={Thermometer} alt="" />
                <p>Humidity: {weather.current.humidity}%</p>
              </div>
            </div>
          </>
        )}
      </section>
    </main>
  );
}

export default Weather;