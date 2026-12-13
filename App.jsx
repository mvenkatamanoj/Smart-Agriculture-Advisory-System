

import './App.css'
import CropAdvisor from './components/CropAdvisor'
import Weather from './components/Weather'
import Irrigation from './components/Irrigation'
import FarmingTips from './components/FarmingTips'
function App() {
  return (
    <div className="app">

      {/* Navigation bar */}


<nav className="navbar">
  <div className="logo">
    🌱 AgroGuide
  </div>

  <div className="nav-links">
    <a href="#home">Home</a>
    <a href="#weather">Weather</a>
    <a href="#crop-advisor">Crop Advisor</a>
    <a href="#irrigation">Irrigation</a>
  </div>
</nav>

     

      {/* Main heading */}
      <section className="hero">
        <h1>Smart Agriculture Advisory System</h1>
        <p>
          Smart farming starts with better information.
          Explore weather, crop recommendations and irrigation tips.
        </p>
      </section>

      {/* Application features */}
      <section className="features">

        <div className="feature-card">
          <h3>🌤️ Weather Updates</h3>
          <p>Check temperature, humidity and rainfall information.</p>
        </div>

        <div className="feature-card">
          <h3>🌾 Crop Advisor</h3>
          <p>Explore crop suggestions based on soil type and season.</p>
        </div>

        <div className="feature-card">
          <h3>💧 Irrigation Guide</h3>
          <p>Get basic watering suggestions for different crops.</p>
        </div>

        <div className="feature-card">
          <h3>📚 Farming Tips</h3>
          <p>Learn useful information about agricultural practices.</p>
        </div>

      </section>

      <section className="features">
         <CropAdvisor />
      </section>

      <section className="features">
  <Weather />
</section>

      <section className="features">
        <Irrigation />
      </section>

      <section className="features">
        <FarmingTips />
      </section>

      <section className="features">
  <FarmingTips />
</section>

    </div>
  )
}

export default App
