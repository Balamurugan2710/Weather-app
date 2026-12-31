const API_KEY = 'cb957730ed9a42c799b133244263112';

export async function fetchWeather(city, signal) {
  const response = await fetch(
    `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${encodeURIComponent(city)}`,
    { signal },
  );
  const data = await response.json();

  if (!response.ok || data.error) {
    throw new Error(data.error?.message || 'Unable to load weather data.');
  }

  return data;
}
