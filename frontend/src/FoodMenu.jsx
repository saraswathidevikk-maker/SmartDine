
import { useEffect, useState } from 'react'
import './FoodMenu.css'

function FoodMenu({ restaurant, onBack, onAddToCart }) {
  const [foods, setFoods] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchFoods = async () => {
      try {
        const url = restaurant
          ? `http://127.0.0.1:8000/api/foods/?restaurant=${restaurant.id}`
          : 'http://127.0.0.1:8000/api/foods/'

        const response = await fetch(url)

        if (!response.ok) {
          throw new Error('Unable to load food items.')
        }

        const data = await response.json()
        setFoods(data)
      } catch (error) {
        setError(error.message)
      } finally {
        setLoading(false)
      }
    }

    fetchFoods()
  }, [restaurant])

  return (
    <div className="food-page">
      <header className="food-header">
        <h1>SmartDine</h1>
        <button onClick={onBack}>
          ← Back
        </button>
      </header>

      <main className="food-content">
        <section className="food-banner">
          <h2>
            {restaurant
              ? `${restaurant.name} Menu`
              : 'Explore Our Food Menu'}
          </h2>
          <p>Delicious food is just a click away!</p>
        </section>

        <h2 className="food-title">Available Food Items</h2>

        {loading && <p>Loading food items...</p>}

        {error && <p>{error}</p>}

        {!loading && !error && foods.length === 0 && (
          <p>No food items available for this restaurant yet.</p>
        )}

        <div className="food-grid">
          {foods.map((food) => (
            <div className="food-card" key={food.id}>
              <div className="food-image">
                {food.image ? (
                  <img
                    src={food.image}
                    alt={food.name}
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

              <div className="food-details">
                <h3>{food.name}</h3>
                <p>{food.description}</p>
                <strong>₹{food.price}</strong>

                <button
                  className="add-cart-button"
                  onClick={() => onAddToCart(food)}
                >
                  Add to Cart 🛒
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}

export default FoodMenu
