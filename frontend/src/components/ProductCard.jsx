import { Link } from "react-router-dom"

const ProductCard = ({ product }) => {
  return (
    <div className="bg-white shadow-md rounded-lg overflow-hidden hover:scale-105 transition">
      {/* Product Image */}
      <img 
        src={product.images && product.images.length > 0 ? product.images[0] : "/placeholder.jpg"} 
        alt={product.name} 
        className="h-48 w-full object-cover" 
      />

      {/* Product Info */}
      <div className="p-4">
        <h3 className="text-lg font-semibold">{product.name}</h3>
        <p className="text-pink-600 font-bold">₹{product.price}</p>

        {/* Link to Product Detail Page */}
        <Link
          to={`/products/${product._id}`}   // ✅ use _id from MongoDB
          className="mt-3 inline-block bg-pink-500 text-white px-4 py-2 rounded-full hover:bg-pink-600 transition"
        >
          View Details
        </Link>
      </div>
    </div>
  )
}

export default ProductCard
