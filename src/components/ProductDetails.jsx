
import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { useContext } from 'react'
import { CartContext } from '../CartContext/CartContext'

function ProductDetails() {
  const { addToCart } = useContext(CartContext)
  const { id } = useParams()

  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error('Product not found')
        }
        return response.json()
      })
      .then((data) => {
        setProduct(data)
        setLoading(false)
      })
      .catch((error) => {
        setError(error.message)
        setLoading(false)
      })
  }, [id])

  if (loading) return <p>Loading product details...</p>
  if (error) return <p>{error}</p>

  return (
    <div className="product-details">
      <img src={product.image} alt={product.title} />

      <div>
        <h1>{product.title}</h1>
        <p>{product.description}</p>
        <h2>${product.price}</h2>
        <p>⭐ {product.rating.rate} / 5</p>
        <button onClick={() => addToCart(product)}>
  Add to Cart
</button>
      </div>
    </div>
  )
}

export default ProductDetails
