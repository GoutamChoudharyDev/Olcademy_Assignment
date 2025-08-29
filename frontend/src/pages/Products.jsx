import { useEffect, useState } from "react"
import ProductCard from "../components/ProductCard"
import Navbar from "../components/Navbar"
import Footer from "../components/Footer"
import axios from "axios"

const Products = () => {
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)

    // const products = [
    //     { id: 1, name: "Rose Perfume", price: 1200, image: "/perfume1.jpg" },
    //     { id: 2, name: "Lavender Mist", price: 1500, image: "/perfume2.jpg" },
    //     { id: 3, name: "Classic Elegance", price: 1800, image: "/perfume3.jpg" },
    //     { id: 4, name: "Ocean Breeze", price: 1900, image: "/perfume4.jpg" },
    //     { id: 5, name: "Mystic Oud", price: 2000, image: "/perfume5.jpg" },
    // ]

    useEffect(() => {
        axios.get("http://localhost:5000/api/products")
            .then(res => {
                setProducts(res.data)
                setLoading(false)
            })
            .catch(err => {
                console.error("Error fetching products:", err)
                setLoading(false)
            })
    }, [])

    if (loading) {
        return <p className="text-center mt-20">Loading products...</p>
    }

    return (
        <div>
            <Navbar />
            <div className="pt-24 container mx-auto px-6">
                <h2 className="text-3xl font-semibold text-gray-800 mb-8 text-center">
                    All Perfumes
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                    {products.length > 0 ? (
                        products.map((p) => (
                            <ProductCard key={p._id} product={p} />
                        ))
                    ) : (
                        <p className="text-center col-span-3 text-gray-600">No products found</p>
                    )}
                </div>
            </div>
            <Footer />
        </div>
    )
}

export default Products
