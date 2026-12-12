
import { useState } from 'react'
import './Dashboard.css'
import Restaurants from './Restaurants'
import FoodMenu from './FoodMenu'
import Cart from './Cart'
import Orders from './Orders'

function Dashboard({ username, onLogout }) {
  const [currentPage, setCurrentPage] = useState('dashboard')
  const [cartItems, setCartItems] = useState([])
  const [orders, setOrders] = useState([])

  const addToCart = (food) => {
    setCartItems((previousItems) => {
      const existingItem = previousItems.find(
        (item) => item.id === food.id
      )

      if (existingItem) {
        return previousItems.map((item) =>
          item.id === food.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }

      return [...previousItems, { ...food, quantity: 1 }]
    })

    setCurrentPage('cart')
  }

  const updateQuantity = (id, change) => {
    setCartItems((previousItems) =>
      previousItems
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + change }
            : item
        )
        .filter((item) => item.quantity > 0)
    )
  }

  const removeFromCart = (id) => {
    setCartItems((previousItems) =>
      previousItems.filter((item) => item.id !== id)
    )
  }

  const placeOrder = () => {
    if (cartItems.length === 0) return

    const total = cartItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    )

    const newOrder = {
      id: Date.now(),
      items: [...cartItems],
      total: total,
      status: 'Pending',
      date: new Date().toLocaleString()
    }

    setOrders((previousOrders) => [
      newOrder,
      ...previousOrders
    ])

    setCartItems([])
    setCurrentPage('orders')
  }

  if (currentPage === 'restaurants') {
    return (
      <Restaurants
        onBack={() => setCurrentPage('dashboard')}
      />
    )
  }

  if (currentPage === 'food') {
    return (
      <FoodMenu
        onBack={() => setCurrentPage('dashboard')}
        onAddToCart={addToCart}
      />
    )
  }

  if (currentPage === 'cart') {
    return (
      <Cart
        cartItems={cartItems}
        onUpdateQuantity={updateQuantity}
        onRemove={removeFromCart}
        onBack={() => setCurrentPage('dashboard')}
        onPlaceOrder={placeOrder}
      />
    )
  }

  if (currentPage === 'orders') {
    return (
      <Orders
        orders={orders}
        onBack={() => setCurrentPage('dashboard')}
      />
    )
  }

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>SmartDine</h1>

        <div className="header-right">
          <span>Welcome, {username}!</span>
          <button onClick={onLogout}>Logout</button>
        </div>
      </header>

      <main className="dashboard-content">
        <section className="dashboard-welcome">
          <h2>Discover Great Food!</h2>
          <p>
            Find your favourite meals and enjoy a smarter dining experience.
          </p>
        </section>

        <section className="dashboard-section">
          <h2>Explore SmartDine</h2>

          <div className="dashboard-cards">

            <div
              className="dashboard-card"
              onClick={() => setCurrentPage('restaurants')}
              style={{ cursor: 'pointer' }}
            >
              <div className="card-icon">🍽️</div>
              <h3>Restaurants</h3>
              <p>Explore restaurants near you.</p>
            </div>

            <div
              className="dashboard-card"
              onClick={() => setCurrentPage('food')}
              style={{ cursor: 'pointer' }}
            >
              <div className="card-icon">🍕</div>
              <h3>Food Menu</h3>
              <p>Discover delicious meals.</p>
            </div>

            <div
              className="dashboard-card"
              onClick={() => setCurrentPage('cart')}
              style={{ cursor: 'pointer' }}
            >
              <div className="card-icon">🛒</div>
              <h3>My Cart</h3>
              <h3>{cartItems.length} food items</h3>
              <p>View your selected food items.</p>
            </div>

            <div
              className="dashboard-card"
              onClick={() => setCurrentPage('orders')}
              style={{ cursor: 'pointer' }}
            >
              <div className="card-icon">📦</div>
              <h3>My Orders</h3>
              <h3>{orders.length} orders</h3>
              <p>Keep track of your orders.</p>
            </div>

          </div>
        </section>
      </main>

      <footer className="dashboard-footer">
        © 2026 SmartDine. All rights reserved.
      </footer>
    </div>
  )
}

export default Dashboard
