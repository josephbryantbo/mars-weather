import React, { useState, useEffect } from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import 'materialize-css/dist/css/materialize.min.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const MarsWeather = () => {
  const [weatherData, setWeatherData] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        const response = await fetch('https://api.maas2.apollorion.com/');
        const data = await response.json();
        setWeatherData([data]);
      } catch (error) {
        console.error('Error fetching weather data:', error);
        setError('Error fetching weather data');
      }
    };

    fetchWeather();
    const interval = setInterval(fetchWeather, 3600000); // Update hourly
    return () => clearInterval(interval);
  }, []);

  if (error) return <div className="red-text">{error}</div>;
  if (weatherData.length === 0) return <div>Loading Mars weather data...</div>;

  const chartData = {
    labels: weatherData.map((data) => data.terrestrial_date),
    datasets: [
      {
        label: 'Max Temperature (°C)',
        data: weatherData.map((data) => data.max_temp),
        borderColor: 'rgb(255, 99, 132)',
        tension: 0.1,
      },
      {
        label: 'Min Temperature (°C)',
        data: weatherData.map((data) => data.min_temp),
        borderColor: 'rgb(54, 162, 235)',
        tension: 0.1,
      },
    ],
  };

  return (
    <div className="container">
      <h2 className="center-align">Mars Weather</h2>
      <div className="card">
        <div className="card-content">
          <Line data={chartData} />
        </div>
      </div>

      {weatherData.map((data, index) => (
        <div key={index} className="card">
          <div className="card-content">
            <p>Terrestrial Date: {data.terrestrial_date}</p>
            <p>Sol: {data.sol}</p>
            <p>Season: {data.season}</p>
            <p>Max Temperature: {data.max_temp}°C</p>
            <p>Min Temperature: {data.min_temp}°C</p>
            <p>Pressure: {data.pressure} Pa</p>
            <p>Sunrise: {data.sunrise}</p>
            <p>Sunset: {data.sunset}</p>
            <p>Atmospheric Opacity: {data.atmo_opacity}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default MarsWeather;
