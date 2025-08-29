import { useParams } from "react-router-dom"
import { useEffect, useState } from "react"
import axios from "axios"

const ProductDetail = () => {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [reviews, setReviews] = useState([])

  // Form states
  const [user, setUser] = useState("")
  const [comment, setComment] = useState("")
  const [rating, setRating] = useState(5)

  useEffect(() => {
    axios.get(`http://localhost:5000/api/products/${id}`)
      .then(res => {
        setProduct(res.data.product)
        setReviews(res.data.reviews)
      })
      .catch(err => console.error(err))
  }, [id])

  const handleSubmitReview = async (e) => {
    e.preventDefault()
    try {
      await axios.post(`http://localhost:5000/api/products/${id}/reviews`, {
        user,
        comment,
        rating
      })
      setUser("")
      setComment("")
      setRating(5)
      fetchProduct() // Refresh reviews
    } catch (err) {
      console.error(err)
    }
  }

  if (!product) return <p className="text-center mt-20">Loading...</p>

  return (
    // Product Section.....
    <div className="pt-24 container mx-auto px-6">
      <div className="flex flex-col md:flex-row gap-6">
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full md:w-1/2 h-80 object-cover rounded-lg shadow"
        />
        <div>
          <h2 className="text-3xl font-semibold">{product.name}</h2>
          <p className="text-gray-600 mt-2">{product.description}</p>
          <p className="text-pink-600 font-bold mt-4">₹{product.price}</p>
          <button className="mt-4 bg-pink-500 text-white px-6 py-2 rounded-lg hover:bg-pink-600">
            Add to Cart
          </button>
        </div>
      </div>

      {/* Reviews Section */}
      <div className="mt-10">
        <h3 className="text-2xl font-semibold mb-4">Customer Reviews</h3>
        {reviews.length > 0 ? (
          reviews.map((r, i) => (
            <div key={i} className="border-b py-3">
              <p className="font-semibold">{r.user}</p>
              <p className="text-yellow-500">Rating: {r.rating}⭐</p>
              <p className="text-gray-600">{r.comment}</p>
            </div>
          ))
        ) : (
          <p>No reviews yet.</p>
        )}

        {/* Add Review Form */}
        <form onSubmit={handleSubmitReview} className="mt-6 border-t pt-4">
          <h4 className="text-xl font-semibold mb-2">Add a Review</h4>
          <input
            type="text"
            placeholder="Your Name"
            value={user}
            onChange={(e) => setUser(e.target.value)}
            className="border p-2 w-full mb-2 rounded"
            required
          />
          <textarea
            placeholder="Your Comment"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            className="border p-2 w-full mb-2 rounded"
            required
          />
          <select
            value={rating}
            onChange={(e) => setRating(Number(e.target.value))}
            className="border p-2 mb-2 rounded"
          >
            {[5, 4, 3, 2, 1].map(num => (
              <option key={num} value={num}>{num}⭐</option>
            ))}
          </select>
          <button
            type="submit"
            className="bg-pink-500 text-white px-6 py-2 rounded-lg hover:bg-pink-600"
          >
            Submit Review
          </button>
        </form>
      </div>
    </div>
  )
}

export default ProductDetail
