import { useState, type ChangeEvent } from "react";
import "./weather.css";
interface weatherData {
  name: string;
  main: {
    temp: number;
    humidity: number;
  };
  weather: { description: string }[];
}

function Weather() {
  const [city, setCity] = useState<string>("");
  const [weather, setWeather] = useState<weatherData | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  const API_KEY = "e0116791608cd6ddcca4186d90e62744";
  const FetchData = async () => {
    try {
      setWeather(null);
      setLoading(true);
      setError("");
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
      );

      if (!response.ok) {
        throw new Error("City not found");
      }
      const data: weatherData = await response.json();
      setWeather(data);
    } catch (err) {
      setError("Netwrok error ");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="app-container">
      <h1>🌦️ Weather App</h1>
      {loading && <p className="loading"> Data is loading...</p>}
      {error && <p className="error">Error is coming now</p>}
      <input
        value={city}
        onChange={(e: ChangeEvent<HTMLInputElement>) => setCity(e.target.value)}
      />
      <br />
      <br />
      <button onClick={FetchData}>Get weather</button>
      {weather && (
        <div className="weather-info">
          <h2>{weather.name}</h2>
          <p>🌡️ Temperature: {weather.main.temp}°C</p>
          <p>💧 Humidity: {weather.main.humidity}%</p>
          <p>🌤️ Condition: {weather.weather[0].description}</p>
        </div>
      )}
    </div>
  );
}

export default Weather;
