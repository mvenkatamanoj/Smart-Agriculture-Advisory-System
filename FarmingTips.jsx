
function FarmingTips() {

  const tips = [
    {
      title: 'Soil Health',
      description: 'Test your soil regularly to understand its nutrient levels and maintain soil fertility.'
    },
    {
      title: 'Water Management',
      description: 'Avoid unnecessary irrigation and check soil moisture before watering crops.'
    },
    {
      title: 'Crop Rotation',
      description: 'Growing different crops in sequence can help maintain soil health.'
    },
    {
      title: 'Weather Monitoring',
      description: 'Check weather forecasts before planning irrigation and other farm activities.'
    }
  ]

  return (
    <div className="feature-card">

      <h2>📚 Farming Tips</h2>

      {tips.map((tip, index) => (
        <div key={index}>
          <h3>{tip.title}</h3>
          <p>{tip.description}</p>
        </div>
      ))}

    </div>
  )
}

export default FarmingTips
