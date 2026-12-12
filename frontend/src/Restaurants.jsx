
import './Restaurants.css'

function Restaurants({ onBack }) {
  const restaurants = [
    {
      id: 1,
      name: 'Spice Garden',
      category: 'Indian • North Indian',
      rating: '4.5',
      time: '25–35 min',
      price: '₹200 for two',
      emoji: '🍛',
    },
    {
      id: 2,
      name: 'Pizza Palace',
      category: 'Italian • Pizza',
      rating: '4.6',
      time: '20–30 min',
      price: '₹350 for two',
      emoji: '🍕',
    },
    {
      id: 3,
      name: 'Burger House',
      category: 'Fast Food • Burgers',
      rating: '4.3',
      time: '20–30 min',
      price: '₹250 for two',
      emoji: '🍔',
    },
    {
      id: 4,
      name: 'South Indian Cafe',
      category: 'South Indian • Vegetarian',
      rating: '4.7',
      time: '15–25 min',
      price: '₹150 for two',
      emoji: '🥞',
    },
  ]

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

        <div className="restaurant-grid">
          {restaurants.map((restaurant) => (
            <div className="restaurant-card" key={restaurant.id}>
              <div className="restaurant-image">
                {restaurant.emoji}
              </div>

              <div className="restaurant-details">
                <h3>{restaurant.name}</h3>
                <p>{restaurant.category}</p>

                <div className="restaurant-info">
                  <span>⭐ {restaurant.rating}</span>
                  <span>🕒 {restaurant.time}</span>
                </div>

                <p className="restaurant-price">
                  {restaurant.price}
                </p>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}

export default Restaurants
