

import { useState } from 'react'

function CropAdvisor() {

  const [soil, setSoil] = useState('Alluvial')
  const [season, setSeason] = useState('Kharif')
  const [crops, setCrops] = useState([])

  const cropData = {
    Alluvial: {
      Kharif: ['Rice', 'Maize', 'Cotton'],
      Rabi: ['Wheat', 'Mustard', 'Peas'],
      Summer: ['Watermelon', 'Cucumber']
    },
    Black: {
      Kharif: ['Cotton', 'Soybean', 'Millets'],
      Rabi: ['Wheat', 'Chickpea'],
      Summer: ['Sunflower', 'Vegetables']
    },
    Red: {
      Kharif: ['Groundnut', 'Millets', 'Pulses'],
      Rabi: ['Horse Gram', 'Chickpea'],
      Summer: ['Watermelon', 'Groundnut']
    },
    Sandy: {
      Kharif: ['Pearl Millet', 'Groundnut'],
      Rabi: ['Barley', 'Mustard'],
      Summer: ['Watermelon', 'Muskmelon']
    }
  }

  function recommendCrops() {
    const suggestedCrops = cropData[soil][season]
    setCrops(suggestedCrops)
  }

  return (
    <div className="feature-card">

      <h2>🌾 Crop Advisor</h2>

      <label>Select Soil Type:</label>

      <select
        value={soil}
        onChange={(e) => setSoil(e.target.value)}
      >
        <option value="Alluvial">Alluvial Soil</option>
        <option value="Black">Black Soil</option>
        <option value="Red">Red Soil</option>
        <option value="Sandy">Sandy Soil</option>
      </select>

      <br /><br />

      <label>Select Season:</label>

      <select
        value={season}
        onChange={(e) => setSeason(e.target.value)}
      >
        <option value="Kharif">Kharif</option>
        <option value="Rabi">Rabi</option>
        <option value="Summer">Summer</option>
      </select>

      <br /><br />

      <button onClick={recommendCrops}>
        Recommend Crops
      </button>

      {crops.length > 0 && (
        <div>
          <h3>Suggested Crops:</h3>
          <ul>
            {crops.map((crop, index) => (
              <li key={index}>{crop}</li>
            ))}
          </ul>
        </div>
      )}

    </div>
  )
}

export default CropAdvisor
