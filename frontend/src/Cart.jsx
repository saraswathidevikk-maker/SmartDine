
import './Cart.css'

function Cart({
  cartItems,
  onUpdateQuantity,
  onRemove,
  onBack,
  onPlaceOrder
}) {
  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )

  const handlePlaceOrder = () => {
    if (cartItems.length === 0) {
      return
    }

    onPlaceOrder()
  }

  return (
    <div className="cart-page">
      <header className="cart-header">
        <h1>SmartDine</h1>
        <button onClick={onBack}>← Dashboard</button>
      </header>

      <main className="cart-content">
        <h2>My Shopping Cart 🛒</h2>

        {cartItems.length === 0 ? (
          <div className="empty-cart">
            <h3>Your cart is empty!</h3>
            <p>Add some delicious food from our menu.</p>
            <button onClick={onBack}>Continue Shopping</button>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {cartItems.map((item) => (
                <div className="cart-item" key={item.id}>
                  <div className="cart-item-emoji">
                    {item.emoji}
                  </div>

                  <div className="cart-item-details">
                    <h3>{item.name}</h3>
                    <p>₹{item.price}</p>

                    <div className="quantity-controls">
                      <button onClick={() => onUpdateQuantity(item.id, -1)}>
                        −
                      </button>

                      <span>{item.quantity}</span>

                      <button onClick={() => onUpdateQuantity(item.id, 1)}>
                        +
                      </button>
                    </div>
                  </div>

                  <div className="cart-item-total">
                    <strong>
                      ₹{item.price * item.quantity}
                    </strong>

                    <button
                      className="remove-button"
                      onClick={() => onRemove(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="cart-summary">
              <h3>Order Summary</h3>

              <p>
                Total Amount: <strong>₹{total}</strong>
              </p>

              <button onClick={onBack}>
                Continue Shopping
              </button>

              <button
                className="place-order-button"
                onClick={handlePlaceOrder}
              >
                Place Order
              </button>
            </div>
          </>
        )}
      </main>
    </div>
  )
}

export default Cart
