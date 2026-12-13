
import { useEffect, useState } from 'react'
import './Restaurants.css'

function Restaurants({ onBack, onSelectRestaurant }) {
  const [restaurants, setRestaurants] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetch('http://127.0.0.1:8000/api/restaurants/')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Unable to load restaurants.')
        }
        return response.json()
      })
      .then((data) => {
        setRestaurants(data)
        setLoading(false)
      })
      .catch(() => {
        setError('Could not load restaurants. Please try again.')
        setLoading(false)
      })
  }, [])

  return (
    <div className="restaurants-page">
      <header className="restaurants-header">
        <h1>SmartDine</h1>
        <button onClick={onBack}>← Dashboard</button>
      </header>

      <main className="restaurants-content">
        <section className="restaurants-banner">
          <h2>Discover Restaurants</h2>
          <p>Find delicious food from your favourite restaurants.</p>
        </section>

        <h2 className="restaurants-title">
          Popular Restaurants
        </h2>

        {loading && <p>Loading restaurants...</p>}

        {error && <p>{error}</p>}

        {!loading && !error && restaurants.length === 0 && (
          <p>No restaurants available yet.</p>
        )}

        <div className="restaurant-grid">
          {restaurants.map((restaurant) => (
            <div
              className="restaurant-card"
              key={restaurant.id}
              onClick={() => onSelectRestaurant(restaurant)}
              style={{ cursor: 'pointer' }}
            >
              <div className="restaurant-image">
                {restaurant.image ? (
                  <img
                    src={restaurant.image}
                    alt={restaurant.name}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      borderRadius: 'inherit'
                    }}
                  />
                ) : (
                  '🍽️'
                )}
              </div>

              <div className="restaurant-details">
                <h3>{restaurant.name}</h3>
                <p>{restaurant.description}</p>

                <div className="restaurant-info">
                  <span>📍 {restaurant.address}</span>
                </div>

                <p>Click to explore menu →</p>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}

export default Restaurants
