function FoodItem({ food, addToCart }) {
  return (
    <div className="card">
      <img className="food-image" src={food.image} alt={food.name} />
      <h3 className="item-title">{food.name}</h3>
      <p className="item-price">Price: ₹{food.price}</p>
      <button className="btn" onClick={() => addToCart(food)}>
        Add to Cart
      </button>
    </div>
  )
}

export default FoodItem