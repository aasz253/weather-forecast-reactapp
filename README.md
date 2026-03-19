# WeatherHub - Beautiful Animated Weather App

A stunning, animated React weather application that provides weather information for all 47 Kenya counties and popular cities worldwide. Features location access, search functionality, and responsive design.

## Features

- **All 47 Kenya Counties** - Weather data for every county in Kenya
- **World Cities** - Popular cities from around the globe
- **Location Access** - Automatically detects your current location
- **Smart Search** - Search for any city or location worldwide
- **3-Day Forecast** - Extended weather predictions
- **Detailed Weather Info** - Temperature, humidity, wind, UV index, sunrise/sunset
- **Animated UI** - Beautiful particle effects and smooth animations
- **Responsive Design** - Optimized for phones, tablets, and laptops
- **Dynamic Backgrounds** - Gradient changes based on weather conditions

## Setup Instructions

### 1. Get Your Free Weather API Key

1. Visit [WeatherAPI.com](https://www.weatherapi.com/)
2. Sign up for a free account
3. Copy your API key from the dashboard

### 2. Configure the App

Create a `.env` file in the project root with your API key:

```env
VITE_WEATHER_API_KEY=your_api_key_here
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Run the Development Server

```bash
npm run dev
```

### 5. Build for Production

```bash
npm run build
```

The built files will be in the `dist` folder, ready to deploy to any hosting service.

## Project Structure

```
weatherapp/
├── src/
│   ├── components/
│   │   ├── WeatherCard.jsx      # Main weather display card
│   │   ├── CountySelector.jsx   # County/city selection grid
│   │   └── SearchResults.jsx    # Search dropdown results
│   ├── data/
│   │   └── counties.js         # Kenya counties & world cities data
│   ├── services/
│   │   └── weatherApi.js        # Weather API integration
│   ├── App.jsx                  # Main application component
│   ├── App.css                  # Application styles
│   └── main.jsx                 # Application entry point
├── .env                        # Environment variables (create this)
├── index.html                  # HTML entry point
└── package.json                # Project dependencies
```

## Technologies Used

- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **Framer Motion** - Animations
- **React Icons** - Icon library
- **Axios** - HTTP client
- **WeatherAPI.com** - Weather data provider

## Copyright

© 2026 **SifunaCodex**. All rights reserved.

Weather data provided by [WeatherAPI.com](https://www.weatherapi.com/)

## License

This project is for educational and personal use.
