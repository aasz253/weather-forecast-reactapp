import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSearch, FiMapPin, FiThermometer, FiWind, FiDroplet, FiEye, FiCloud, FiSunset, FiSunrise, FiAlertCircle, FiRefreshCw } from 'react-icons/fi';
import { kenyaCounties, popularCities, getWeatherIcon, getBackgroundGradient } from './data/counties';
import { weatherAPI, getUserLocation } from './services/weatherApi';
import WeatherCard from './components/WeatherCard';
import CountySelector from './components/CountySelector';
import SearchResults from './components/SearchResults';
import './App.css';

function App() {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [showSearch, setShowSearch] = useState(false);
  const [userLocation, setUserLocation] = useState(null);
  const [locationLoaded, setLocationLoaded] = useState(false);
  const [selectedCounty, setSelectedCounty] = useState(null);
  const [backgroundGradient, setBackgroundGradient] = useState('');
  const [activeTab, setActiveTab] = useState('kenya');

  useEffect(() => {
    loadUserLocation();
  }, []);

  useEffect(() => {
    if (weather) {
      setBackgroundGradient(getBackgroundGradient(weather.current.condition.code, weather.current.is_day));
    }
  }, [weather]);

  const loadUserLocation = async () => {
    try {
      const location = await getUserLocation();
      setUserLocation(location);
      await fetchWeather(`${location.lat},${location.lon}`);
      setLocationLoaded(true);
    } catch (err) {
      console.log('Location access denied, using default location');
      fetchWeather('Nairobi');
      setLocationLoaded(true);
    }
  };

  const fetchWeather = async (location) => {
    setLoading(true);
    setError(null);
    try {
      const [weatherData, forecastData] = await Promise.all([
        weatherAPI.getCurrentWeather(location),
        weatherAPI.getForecast(location, 3),
      ]);
      setWeather(weatherData);
      setForecast(forecastData);
    } catch (err) {
      setError(err.message || 'Failed to fetch weather data');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (query) => {
    setSearchQuery(query);
    if (query.length < 2) {
      setSearchResults([]);
      setShowSearch(false);
      return;
    }
    
    try {
      const results = await weatherAPI.searchLocations(query);
      setSearchResults(results.slice(0, 10));
      setShowSearch(true);
    } catch (err) {
      console.error('Search error:', err);
    }
  };

  const handleSelectLocation = (location) => {
    setShowSearch(false);
    setSearchQuery('');
    setSelectedCounty(null);
    fetchWeather(location.name);
  };

  const handleCountySelect = (county) => {
    setSelectedCounty(county);
    fetchWeather(`${county.lat},${county.lon}`);
  };

  const refreshWeather = () => {
    if (selectedCounty) {
      fetchWeather(`${selectedCounty.lat},${selectedCounty.lon}`);
    } else if (weather?.location?.name) {
      fetchWeather(weather.location.name);
    }
  };

  return (
    <div className="app" style={{ background: backgroundGradient || 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
      <div className="particles">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="particle"
            initial={{ opacity: 0 }}
            animate={{
              opacity: [0, 0.5, 0],
              y: [-20, window.innerHeight + 20],
              x: Math.random() * 20 - 10,
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              delay: Math.random() * 5,
            }}
          />
        ))}
      </div>

      <div className="container">
        <header className="header">
          <motion.div
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="logo"
          >
            <span className="logo-icon">🌤️</span>
            <h1>WeatherHub</h1>
          </motion.div>
          
          <motion.div
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="location-status"
          >
            {locationLoaded && userLocation && (
              <span className="location-badge">
                <FiMapPin /> Current Location
              </span>
            )}
          </motion.div>
        </header>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="search-container"
        >
          <div className="search-box">
            <FiSearch className="search-icon" />
            <input
              type="text"
              placeholder="Search for any city or location..."
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
              onFocus={() => searchQuery.length >= 2 && setShowSearch(true)}
            />
            {searchQuery && (
              <button className="clear-btn" onClick={() => {
                setSearchQuery('');
                setShowSearch(false);
              }}>
                ×
              </button>
            )}
          </div>
          
          <AnimatePresence>
            {showSearch && searchResults.length > 0 && (
              <SearchResults
                results={searchResults}
                onSelect={handleSelectLocation}
                onClose={() => setShowSearch(false)}
              />
            )}
          </AnimatePresence>
        </motion.div>

        <div className="tabs">
          <button
            className={`tab ${activeTab === 'kenya' ? 'active' : ''}`}
            onClick={() => setActiveTab('kenya')}
          >
            🇰🇪 Kenya Counties
          </button>
          <button
            className={`tab ${activeTab === 'world' ? 'active' : ''}`}
            onClick={() => setActiveTab('world')}
          >
            🌍 World Cities
          </button>
        </div>

        <AnimatePresence mode="wait">
          {activeTab === 'kenya' && (
            <motion.div
              key="kenya"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
            >
              <CountySelector
                counties={kenyaCounties}
                selectedCounty={selectedCounty}
                onSelect={handleCountySelect}
                weather={weather}
              />
            </motion.div>
          )}
          
          {activeTab === 'world' && (
            <motion.div
              key="world"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <CountySelector
                counties={popularCities}
                selectedCounty={selectedCounty}
                onSelect={handleCountySelect}
                weather={weather}
                isWorld
              />
            </motion.div>
          )}
        </AnimatePresence>

        {loading && (
          <motion.div
            className="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className="spinner"></div>
            <p>Loading weather data...</p>
          </motion.div>
        )}

        {error && (
          <motion.div
            className="error"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <FiAlertCircle />
            <p>{error}</p>
            <button onClick={refreshWeather}>Try Again</button>
          </motion.div>
        )}

        {!loading && !error && weather && (
          <>
            <WeatherCard weather={weather} forecast={forecast} />
            
            {forecast && forecast.forecast?.forecastday?.length > 0 && (
              <motion.div
                className="forecast-section"
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                <h2 className="section-title">3-Day Forecast</h2>
                <div className="forecast-grid">
                  {forecast.forecast.forecastday.map((day, index) => (
                    <motion.div
                      key={day.date}
                      className="forecast-card"
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.3 + index * 0.1 }}
                    >
                      <div className="forecast-date">
                        {index === 0 ? 'Today' : index === 1 ? 'Tomorrow' : day.date}
                      </div>
                      <div className="forecast-icon">
                        {getWeatherIcon(day.day.condition.code, true)}
                      </div>
                      <div className="forecast-temp">
                        <span className="max-temp">{Math.round(day.day.maxtemp_c)}°</span>
                        <span className="min-temp">{Math.round(day.day.mintemp_c)}°</span>
                      </div>
                      <div className="forecast-condition">{day.day.condition.text}</div>
                      <div className="forecast-details">
                        <span><FiDroplet /> {day.day.daily_chance_of_rain}%</span>
                        <span><FiWind /> {Math.round(day.day.maxwind_kph)} km/h</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {forecast && forecast.forecast?.forecastday?.[0] && (
              <motion.div
                className="extra-info"
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                <div className="info-card">
                  <FiSunrise className="info-icon" />
                  <div className="info-content">
                    <span className="info-label">Sunrise</span>
                    <span className="info-value">{forecast.forecast.forecastday[0].astro.sunrise}</span>
                  </div>
                </div>
                <div className="info-card">
                  <FiSunset className="info-icon" />
                  <div className="info-content">
                    <span className="info-label">Sunset</span>
                    <span className="info-value">{forecast.forecast.forecastday[0].astro.sunset}</span>
                  </div>
                </div>
                <div className="info-card">
                  <FiThermometer className="info-icon" />
                  <div className="info-content">
                    <span className="info-label">Feels Like</span>
                    <span className="info-value">{Math.round(weather.current.feelslike_c)}°C</span>
                  </div>
                </div>
                <div className="info-card">
                  <FiDroplet className="info-icon" />
                  <div className="info-content">
                    <span className="info-label">Humidity</span>
                    <span className="info-value">{weather.current.humidity}%</span>
                  </div>
                </div>
                <div className="info-card">
                  <FiWind className="info-icon" />
                  <div className="info-content">
                    <span className="info-label">Wind</span>
                    <span className="info-value">{Math.round(weather.current.wind_kph)} km/h</span>
                  </div>
                </div>
                <div className="info-card">
                  <FiEye className="info-icon" />
                  <div className="info-content">
                    <span className="info-label">Visibility</span>
                    <span className="info-value">{weather.current.vis_km} km</span>
                  </div>
                </div>
                <div className="info-card">
                  <FiCloud className="info-icon" />
                  <div className="info-content">
                    <span className="info-label">Cloud</span>
                    <span className="info-value">{weather.current.cloud}%</span>
                  </div>
                </div>
              </motion.div>
            )}
          </>
        )}

        <footer className="footer">
          <p>© 2026 <strong>SifunaCodex</strong>. Weather data by <a href="https://www.weatherapi.com/" target="_blank" rel="noopener noreferrer">WeatherAPI</a></p>
          <button className="refresh-btn" onClick={refreshWeather}>
            <FiRefreshCw /> Refresh
          </button>
        </footer>
      </div>
    </div>
  );
}

export default App;
