import { useState, useEffect } from 'react';
import { fetchWeatherApi } from 'openmeteo';

const params = {
  latitude: 30.16,
  longitude: -97.44,
  current: [
    'temperature_2m',
    'wind_speed_10m',
    'wind_gusts_10m',
    'apparent_temperature',
    'is_day'
  ],
  wind_speed_unit: 'mph',
  temperature_unit: 'fahrenheit',
  precipitation_unit: 'inch'
};

const url = 'https://api.open-meteo.com/v1/forecast';

function WeatherApp() {
  const [temperature, setTemperature] = useState(null);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function getWeatherData() {
      try {
        setLoading(true);
        const responses = await fetchWeatherApi(url, params);
        const response = responses[0];

        // Data for timezone and location
        const utcOffsetSeconds = response.utcOffsetSeconds();
        const current = response.current();

        const weatherData = {
          current: {
            time: new Date((Number(current.time()) + utcOffsetSeconds) * 1000),
            temperature2m: current.variables(0).value(),
            windSpeed10m: current.variables(1).value(),
            windGusts10m: current.variables(2).value(),
            apparentTemperature: current.variables(3).value(),
            isDay: current.variables(4).value()
          }
        };

        const atxTemp = Math.floor(weatherData.current.temperature2m);
        const isDay = weatherData.current.isDay;
        let weatherMessage = '';

        if (isDay == 1) {
          // daytime
          weatherMessage =
            atxTemp > 85
              ? "It's hot out, lets go for swim 🏊‍♀️"
              : atxTemp < 60
                ? "It's chilly out, time to grab a coat 🧥"
                : 'Great weather for a bike ride! 🚲';
        } else {
          // night time
          weatherMessage =
            atxTemp > 85
              ? 'Why is it still so hot out at night? 🥵'
              : atxTemp < 60
                ? "It's chilly out tonight, time for a camp fire 🔥"
                : 'Great weather for having dinner outside 🧺';
        }

        setTemperature(atxTemp);
        setMessage(weatherMessage);
        setError(null);
      } catch (err) {
        console.error('Error fetching weather data:', err);
        setError('Failed to load weather data');
      } finally {
        setLoading(false);
      }
    }

    getWeatherData();
  }, []);

  if (loading) {
    return (
      <div className="mt-4">
        <p>Loading weather data...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="mt-4">
        <p>Error: {error}</p>
      </div>
    );
  }

  return (
    <div className="mt-4">
      <p>Current Temp in Austin is: <span>{temperature} °F</span></p>
      <p>{message}</p>
    </div>
  );
}

export default WeatherApp;
