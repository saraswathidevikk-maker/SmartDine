
import './Orders.css'

function Orders({ orders, onBack }) {
  return (
    <div className="orders-page">
      <header className="orders-header">
        <h1>SmartDine</h1>
        <button onClick={onBack}>← Dashboard</button>
      </header>

      <main className="orders-content">
        <h2>My Orders 📦</h2>

        {orders.length === 0 ? (
          <div className="empty-orders">
            <h3>No orders yet!</h3>
            <p>Your placed orders will appear here.</p>
            <button onClick={onBack}>Back to Dashboard</button>
          </div>
        ) : (
          <div className="orders-list">
            {orders.map((order) => (
              <div className="order-card" key={order.id}>
                <div className="order-top">
                  <h3>Order #{order.id}</h3>
                  <span className="order-status">
                    {order.status}
                  </span>
                </div>

                <div className="order-items">
                  {order.items.map((item) => (
                    <p key={item.id}>
                      {item.emoji} {item.name} × {item.quantity}
                    </p>
                  ))}
                </div>

                <div className="order-bottom">
                  <strong>Total: ₹{order.total}</strong>
                  <span>{order.date}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}

export default Orders
