import { useState } from 'react'
import Header from './components/Header.jsx'
import FoodList from './components/FoodList.jsx'
import Cart from './components/Cart.jsx'
import './App.css'

function App() {
  const foods = [
    {
      id: 1,
      name: 'Pizza',
      price: 250,
      image:
        'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 2,
      name: 'Burger',
      price: 150,
      image:
        'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 3,
      name: 'Pasta',
      price: 200,
      image:
        'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 4,
      name: 'Sandwich',
      price: 100,
      image:
        'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=800&q=80',
    },
  ]

  const [cartItems, setCartItems] = useState([])
  const [toastMessage, setToastMessage] = useState('')

  const addToCart = (food) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === food.id)

      if (existingItem) {
        return prevItems.map((item) =>
          item.id === food.id ? { ...item, quantity: item.quantity + 1 } : item,
        )
      }

      return [...prevItems, { ...food, quantity: 1 }]
    })
  }

  const removeFromCart = (itemId) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== itemId))
  }

  const incrementQuantity = (itemId) => {
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === itemId ? { ...item, quantity: item.quantity + 1 } : item,
      ),
    )
  }

  const decrementQuantity = (itemId) => {
    setCartItems((prevItems) =>
      prevItems
        .map((item) =>
          item.id === itemId ? { ...item, quantity: item.quantity - 1 } : item,
        )
        .filter((item) => item.quantity > 0),
    )
  }

  const totalCartCount = cartItems.reduce((count, item) => count + item.quantity, 0)

  const handleBuy = () => {
    if (cartItems.length === 0) {
      return
    }

    setCartItems([])
    setToastMessage('Order placed successfully!')

    window.setTimeout(() => {
      setToastMessage('')
    }, 2200)
  }

  return (
    <div className="app">
      <Header cartCount={totalCartCount} />
      <div className="content-layout">
        <div className="menu-column">
          <FoodList foods={foods} addToCart={addToCart} />
        </div>
        <div className="cart-column">
          <Cart
            cartItems={cartItems}
            removeFromCart={removeFromCart}
            incrementQuantity={incrementQuantity}
            decrementQuantity={decrementQuantity}
            onBuy={handleBuy}
          />
        </div>
      </div>
      {toastMessage && (
        <div className="toast" role="status" aria-live="polite">
          {toastMessage}
        </div>
      )}
    </div>
  )
}

export default App
