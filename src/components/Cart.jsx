function Cart({ cartItems, removeFromCart, incrementQuantity, decrementQuantity, onBuy }) {
  const totalPrice = cartItems.reduce((total, item) => total + item.price * item.quantity, 0)

  return (
    <div className="section">
      <h2>Cart</h2>
      {cartItems.length === 0 ? (
        <p className="empty">Cart is empty</p>
      ) : (
        <div>
          {cartItems.map((item) => (
            <div key={item.id} className="card compact">
              <div>
                <p className="item-price">{item.name}</p>
                <div className="qty-controls">
                  <button className="btn qty-btn" onClick={() => decrementQuantity(item.id)}>
                    -
                  </button>
                  <span className="qty-value">{item.quantity}</span>
                  <button className="btn qty-btn" onClick={() => incrementQuantity(item.id)}>
                    +
                  </button>
                </div>
                <p className="item-price">₹{item.price * item.quantity}</p>
              </div>
              <button className="btn remove" onClick={() => removeFromCart(item.id)}>
                Remove
              </button>
            </div>
          ))}
          <h3 className="total">Total: ₹{totalPrice}</h3>
          <button className="btn buy-btn" onClick={onBuy}>
            Buy
          </button>
        </div>
      )}
    </div>
  )
}

export default Cart