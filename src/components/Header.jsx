function Header({ cartCount }) {
  return (
    <div className="header">
      <h1 className="header-title">Food Delivery</h1>
      <p className="header-count">Cart Items: {cartCount}</p>
    </div>
  )
}

export default Header