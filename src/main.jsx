import { StrictMode, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import Navbar from './navbar.jsx';
import Weather from './weather.jsx';

function App() {
  const [city, setCity] = useState('London');

  return (
    <>
      <Navbar onSearch={setCity} />
      <Weather city={city} />
    </>
  );
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
