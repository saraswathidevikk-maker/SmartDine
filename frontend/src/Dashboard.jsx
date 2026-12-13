
import { useState, useEffect } from 'react'
import './Dashboard.css'
import Restaurants from './Restaurants'
import FoodMenu from './FoodMenu'
import Cart from './Cart'
import Orders from './Orders'

function Dashboard({ username, token, onLogout }) {
  const [currentPage, setCurrentPage] = useState('dashboard')
  const [selectedRestaurant, setSelectedRestaurant] = useState(null)
  const [cartItems, setCartItems] = useState([])
  const [orders, setOrders] = useState([])
  const [placingOrder, setPlacingOrder] = useState(false)
  const [ordersLoading, setOrdersLoading] = useState(true)
  const [message, setMessage] = useState('')

  // Load previous orders from Django
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await fetch(
          'http://127.0.0.1:8000/api/orders/',
          {
            method: 'GET',
            headers: {
              Authorization: `Token ${token}`,
              'Content-Type': 'application/json',
            },
          }
        )

        if (!response.ok) {
          throw new Error('Could not load your orders.')
        }

        const data = await response.json()
        setOrders(data)
      } catch (error) {
        setMessage(error.message)
      } finally {
        setOrdersLoading(false)
      }
    }

    fetchOrders()
  }, [token])

  // Add food to cart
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

  // Update food quantity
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

  // Remove food from cart
  const removeFromCart = (id) => {
    setCartItems((previousItems) =>
      previousItems.filter((item) => item.id !== id)
    )
  }

  // Place order using database food prices
  const placeOrder = async () => {
    if (cartItems.length === 0 || placingOrder) return

    setPlacingOrder(true)
    setMessage('')

    const orderData = {
      items: cartItems.map((item) => ({
        food: item.id,
        quantity: item.quantity,
      })),
    }

    try {
      const response = await fetch(
        'http://127.0.0.1:8000/api/orders/place/',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Token ${token}`,
          },
          body: JSON.stringify(orderData),
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(
          data.message || JSON.stringify(data) ||
          'Unable to place your order.'
        )
      }

      setOrders((previousOrders) => [
        data.order,
        ...previousOrders,
      ])

      setCartItems([])
      setMessage(data.message || 'Order placed successfully!')
      setCurrentPage('orders')
    } catch (error) {
      setMessage(error.message)
    } finally {
      setPlacingOrder(false)
    }
  }

  // Restaurants page
  if (currentPage === 'restaurants') {
    return (
      <Restaurants
        onBack={() => setCurrentPage('dashboard')}
        onSelectRestaurant={(restaurant) => {
          setSelectedRestaurant(restaurant)
          setCurrentPage('food')
        }}
      />
    )
  }

  // Food menu page
  if (currentPage === 'food') {
    return (
      <FoodMenu
        restaurant={selectedRestaurant}
        onBack={() => {
          if (selectedRestaurant) {
            setCurrentPage('restaurants')
          } else {
            setCurrentPage('dashboard')
          }
        }}
        onAddToCart={addToCart}
      />
    )
  }

  // Cart page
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

  // Orders page
  if (currentPage === 'orders') {
    return (
      <Orders
        orders={orders}
        loading={ordersLoading}
        message={message}
        onBack={() => {
          setMessage('')
          setCurrentPage('dashboard')
        }}
      />
    )
  }

  // Main dashboard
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
              onClick={() => {
                setSelectedRestaurant(null)
                setCurrentPage('food')
              }}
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
              onClick={() => {
                setMessage('')
                setCurrentPage('orders')
              }}
              style={{ cursor: 'pointer' }}
            >
              <div className="card-icon">📦</div>
              <h3>My Orders</h3>
              <h3>{orders.length} orders</h3>
              <p>Keep track of your food orders.</p>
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
