

import { useState } from 'react'

function Weather() {

  const [city, setCity] = useState('Kakinada')
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function getWeather() {
    try {
      setLoading(true)
      setError('')
      setWeather(null)

      // Step 1: Find the city coordinates
      const geoResponse = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`
      )

      const geoData = await geoResponse.json()

      if (!geoData.results || geoData.results.length === 0) {
        throw new Error('City not found')
      }

      const { latitude, longitude } = geoData.results[0]

      // Step 2: Get weather information
      const weatherResponse = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,precipitation,wind_speed_10m`
      )

      const weatherData = await weatherResponse.json()

      setWeather(weatherData.current)

    } catch (err) {
      setError(err.message || 'Unable to get weather information')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="feature-card">

      <h2>🌤️ Weather Updates</h2>

      <input
        type="text"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="Enter city name"
      />

      <button onClick={getWeather} disabled={loading}>
        {loading ? 'Loading...' : 'Get Weather'}
      </button>

      {error && <p>{error}</p>}

      {weather && (
        <div>
          <h3>Weather Information</h3>
          <p>Temperature: {weather.temperature_2m} °C</p>
          <p>Humidity: {weather.relative_humidity_2m} %</p>
          <p>Rainfall: {weather.precipitation} mm</p>
          <p>Wind Speed: {weather.wind_speed_10m} km/h</p>
        </div>
      )}

    </div>
  )
}

export default Weather
