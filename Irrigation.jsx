
import { useState } from 'react'

function Irrigation() {

  const [crop, setCrop] = useState('Rice')
  const [rain, setRain] = useState('No')
  const [suggestion, setSuggestion] = useState('')

  function getIrrigationAdvice() {

    if (rain === 'Yes') {
      setSuggestion(
        'Rainfall has occurred recently. Check soil moisture before providing additional irrigation.'
      )
    } else {

      const advice = {
        Rice: 'Rice generally requires consistent water availability. Monitor field water levels.',
        Wheat: 'Wheat needs adequate soil moisture, especially during important growth stages.',
        Cotton: 'Cotton requires irrigation based on soil moisture and crop growth stage.',
        Groundnut: 'Groundnut needs suitable soil moisture, particularly during flowering and pod development.',
        Maize: 'Maize requires adequate water during flowering and grain formation.'
      }

      setSuggestion(advice[crop])
    }
  }

  return (
    <div className="feature-card">

      <h2>💧 Irrigation Guide</h2>

      <label>Select Crop:</label>

      <select
        value={crop}
        onChange={(e) => setCrop(e.target.value)}
      >
        <option value="Rice">Rice</option>
        <option value="Wheat">Wheat</option>
        <option value="Cotton">Cotton</option>
        <option value="Groundnut">Groundnut</option>
        <option value="Maize">Maize</option>
      </select>

      <br /><br />

      <label>Has it rained recently?</label>

      <select
        value={rain}
        onChange={(e) => setRain(e.target.value)}
      >
        <option value="No">No</option>
        <option value="Yes">Yes</option>
      </select>

      <br /><br />

      <button onClick={getIrrigationAdvice}>
        Get Irrigation Advice
      </button>

      {suggestion && (
        <div>
          <h3>Irrigation Suggestion:</h3>
          <p>{suggestion}</p>
        </div>
      )}

    </div>
  )
}

export default Irrigation
