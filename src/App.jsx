
import { useState, useEffect, useContext } from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import ProductDetails from './components/ProductDetails'
import Cart from './components/Cart'
import { CartContext } from './CartContext/CartContext'
import './App.css'

function Home() {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [sortOrder, setSortOrder] = useState('')

  const { cart, addToCart } = useContext(CartContext)

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  )

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then((response) => {
        if (!response.ok) throw new Error('Something went wrong')
        return response.json()
      })
      .then((data) => {
  if (!Array.isArray(data)) {
    throw new Error('Invalid product data received')
  }

  setProducts(data)
  setLoading(false)
})
      .catch((error) => {
        setError(error.message)
        setLoading(false)
      })
  }, [])

  useEffect(() => {
  fetch('https://fakestoreapi.com/products/categories')
    .then((response) => {
      if (!response.ok) {
        throw new Error('Failed to fetch categories')
      }
      return response.json()
    })
    .then((data) => setCategories(data))
    .catch((error) => {
      console.error('Category loading failed:', error)
      setCategories([])
    })
}, [])

  let filteredProducts = products.filter((product) => {
    const matchesSearch = product.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase())

    const matchesCategory =
      selectedCategory === 'all' ||
      product.category === selectedCategory

    return matchesSearch && matchesCategory
  })

  if (sortOrder === 'low-high') {
    filteredProducts.sort((a, b) => a.price - b.price)
  } else if (sortOrder === 'high-low') {
    filteredProducts.sort((a, b) => b.price - a.price)
  }

  return (
    <div className="app">
      <nav className="navbar">
        <h2 className="logo">ShopEase</h2>
        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/cart">Cart ({cartCount})</Link>
        </div>
      </nav>

      <section className="hero">
        <h1>Welcome to ShopEase</h1>
        <p>Discover amazing products at great prices.</p>
        <button onClick={() => {
          document.querySelector('.products')?.scrollIntoView({
            behavior: 'smooth'
          })
        }}>
          Shop Now
        </button>
      </section>

      <section className="products">
        <h2>Our Products</h2>

        <div className="filter-container">
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />

          <select
            value={selectedCategory}
            onChange={(event) => setSelectedCategory(event.target.value)}
          >
            <option value="all">All Categories</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>

          <select
            value={sortOrder}
            onChange={(event) => setSortOrder(event.target.value)}
          >
            <option value="">Sort By Price</option>
            <option value="low-high">Low to High</option>
            <option value="high-low">High to Low</option>
          </select>
        </div>

        {loading && <p>Loading products...</p>}
        {error && <p>Unable to load products. Please try again.</p>}

        {!loading && !error && filteredProducts.length === 0 && (
          <p>No products found.</p>
        )}

        <div className="product-container">
          {filteredProducts.map((product) => (
            <div
              className="product-card"
              key={product.id}
            >
              <img
  src={product.image}
  alt={product.title}
  loading="lazy"
  onError={(event) => {
    event.target.alt = 'Product image unavailable'
  }}
/>
              <h3>{product.title}</h3>
              <p className="price">${product.price}</p>
              <p>⭐ {product.rating.rate} / 5</p>

              <Link
                to={`/product/${product.id}`}
                className="view-button"
              >
                View Details
              </Link>

              <button
                type="button"
                onClick={() => addToCart(product)}
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/product/:id" element={<ProductDetails />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="*" element={<h1>404 - Page Not Found</h1>} />
    </Routes>
  )
}

export default App
