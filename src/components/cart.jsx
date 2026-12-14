
import { useContext } from 'react'
import { Link } from 'react-router-dom'
import { CartContext } from '../CartContext/CartContext'

function Cart() {
  const {
    cart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
  } = useContext(CartContext)

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )

  return (
    <div className="cart-page">
      <h1>Shopping Cart</h1>

      {cart.length === 0 ? (
        <div>
          <h2>Your cart is empty!</h2>
          <p>Add some products to your cart.</p>
          <Link to="/" className="continue-shopping">
            Continue Shopping
          </Link>
        </div>
      ) : (
        <>
          {cart.map((item) => (
            <div key={item.id} className="cart-item">
              <img src={item.image} alt={item.title} />

              <h3>{item.title}</h3>

              <p>Price: ${item.price}</p>

              <div>
                <button onClick={() => decreaseQuantity(item.id)}>
                  −
                </button>

                <span> {item.quantity} </span>

                <button onClick={() => increaseQuantity(item.id)}>
                  +
                </button>
              </div>

              <p>
                Subtotal: ${(item.price * item.quantity).toFixed(2)}
              </p>

              <button onClick={() => removeFromCart(item.id)}>
                Remove
              </button>
            </div>
          ))}

          <h2>Grand Total: ${total.toFixed(2)}</h2>
          <Link to="/" className="continue-shopping">
            Continue Shopping
          </Link>
        </>
      )}
    </div>
  )
}

export default Cart
