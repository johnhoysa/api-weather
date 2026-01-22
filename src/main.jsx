// CSS
import './css/main.css';
import './css/resources/fonts.css';
// React
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import WeatherApp from './components/WeatherApp.jsx';

const root = createRoot(document.getElementById('root'));
root.render(
  <StrictMode>
    <WeatherApp />
  </StrictMode>
);
