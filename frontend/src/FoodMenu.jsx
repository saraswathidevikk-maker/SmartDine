
import './FoodMenu.css'

function FoodMenu({ onBack, onAddToCart }) {
  const foods = [
    { id: 1, name: 'Veg Burger', category: 'Fast Food', price: 120, emoji: '🍔' },
    { id: 2, name: 'Margherita Pizza', category: 'Italian', price: 250, emoji: '🍕' },
    { id: 3, name: 'Masala Dosa', category: 'South Indian', price: 80, emoji: '🥞' },
    { id: 4, name: 'Veg Biryani', category: 'Indian', price: 180, emoji: '🍛' },
    { id: 5, name: 'French Fries', category: 'Snacks', price: 100, emoji: '🍟' },
    { id: 6, name: 'Chocolate Cake', category: 'Desserts', price: 150, emoji: '🍰' },
  ]

  return (
    <div className="food-page">
      <header className="food-header">
        <h1>SmartDine</h1>
        <button onClick={onBack}>← Dashboard</button>
      </header>

      <main className="food-content">
        <section className="food-banner">
          <h2>Explore Our Food Menu</h2>
          <p>Delicious food is just a click away!</p>
        </section>

        <h2 className="food-title">Popular Food Items</h2>

        <div className="food-grid">
          {foods.map((food) => (
            <div className="food-card" key={food.id}>
              <div className="food-image">{food.emoji}</div>

              <div className="food-details">
                <h3>{food.name}</h3>
                <p>{food.category}</p>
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
