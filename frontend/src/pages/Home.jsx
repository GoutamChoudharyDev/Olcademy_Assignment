import { useEffect, useState } from "react"
import axios from "axios"
import Navbar from "../components/Navbar"
import ProductCard from "../components/ProductCard"
import Footer from "../components/Footer"

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([])

  // Fetch products from backend using axios
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/products") // ✅ Adjust port if backend is 5000
        setFeaturedProducts(res.data.slice(0, 6)) // first 6 as featured
      } catch (err) {
        console.error("Error fetching products:", err)
      }
    }
    fetchProducts()
  }, [])

  return (
    <div>
      {/* Hero Section */}
      <section
        className="relative min-h-screen bg-center bg-cover flex flex-col"
        style={{ backgroundImage: `url('/perfumeBG3.jpg')` }}
      >
        <div className="absolute inset-0 bg-black/10"></div>
        <Navbar />

        {/* Hero Content */}
        <div className="relative flex flex-col items-center justify-center text-center text-white flex-grow px-6">
          <h1 className="text-4xl md:text-6xl font-bold drop-shadow-lg">
            Discover Your Signature Scent
          </h1>
          <p className="mt-4 text-lg md:text-xl drop-shadow-md">
            Premium perfumes crafted for elegance and lasting impression.
          </p>
          <button className="mt-6 bg-white text-purple-600 px-6 py-2 rounded-lg font-semibold hover:bg-gray-200 transition">
            Shop Now
          </button>
        </div>
      </section>

      {/* Featured Products */}
      <section className="container mx-auto px-6 py-12">
        <h2 className="text-3xl font-semibold text-gray-800 mb-8 text-center">
          Featured Perfumes
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {featuredProducts.length > 0 ? (
            featuredProducts.map((p) => (
              <ProductCard key={p._id} product={p} /> 
            ))
          ) : (
            <p className="text-center text-gray-500">Loading perfumes...</p>
          )}
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default Home
