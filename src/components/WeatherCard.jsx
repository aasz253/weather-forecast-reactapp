import { motion } from 'framer-motion';
import { FiMapPin, FiThermometer, FiWind, FiDroplet } from 'react-icons/fi';
import { getWeatherIcon } from '../data/counties';

function WeatherCard({ weather, forecast }) {
  const { location, current } = weather;
  const icon = getWeatherIcon(current.condition.code, current.is_day);
  
  const formatDate = () => {
    const date = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return date.toLocaleDateString('en-US', options);
  };

  return (
    <motion.div
      className="weather-card"
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <motion.div
        className="weather-location"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <FiMapPin />
        <h2>{location.name}</h2>
      </motion.div>
      
      <motion.p
        className="weather-country"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        {location.region}, {location.country}
      </motion.p>
      
      <motion.p
        className="weather-date"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        {formatDate()}
      </motion.p>
      
      <motion.div
        className="weather-main"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <span className="weather-icon">{icon}</span>
        <div className="weather-temp">
          {Math.round(current.temp_c)}<span>°C</span>
        </div>
      </motion.div>
      
      <motion.p
        className="weather-condition"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        {current.condition.text}
      </motion.p>
      
      <motion.div
        className="weather-stats"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.7 }}
      >
        <div className="stat">
          <FiThermometer className="stat-icon" />
          <span className="stat-value">{Math.round(current.feelslike_c)}°C</span>
          <span className="stat-label">Feels Like</span>
        </div>
        <div className="stat">
          <FiDroplet className="stat-icon" />
          <span className="stat-value">{current.humidity}%</span>
          <span className="stat-label">Humidity</span>
        </div>
        <div className="stat">
          <FiWind className="stat-icon" />
          <span className="stat-value">{Math.round(current.wind_kph)} km/h</span>
          <span className="stat-label">Wind</span>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default WeatherCard;
