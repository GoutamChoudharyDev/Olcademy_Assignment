import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiSearch } from "react-icons/fi";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  // Hamburger toggle
  const toggleMenu = () => setIsOpen(!isOpen);

  // Search submit
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchTerm)}`);
    }
  };

  return (
    <nav className="bg-gradient-to-r from-purple-900 via-pink-800 to-purple-900 p-4 shadow-xl rounded-2xl mt-3 fixed top-0 left-1/2 transform -translate-x-1/2 w-[92%] z-50">
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center">

        {/* Logo */}
        <div className="flex justify-between w-full md:w-auto items-center mb-4 md:mb-0">
          <Link to="/" className="flex items-center text-white lg:text-2xl md:text-xl font-extrabold tracking-wide">
            <span>🌸</span>
            <span className="ml-2">Perfume<span className="text-pink-400">Shop</span></span>
          </Link>

          {/* Hamburger */}
          <button onClick={toggleMenu} className="md:hidden text-white focus:outline-none">
            <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Search Bar */}
        <form
          onSubmit={handleSearchSubmit}
          className="w-full md:w-1/3 relative mb-4 md:mb-0 md:mr-4"
        >
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search perfumes..."
            className="w-full pl-12 pr-4 py-2 rounded-full bg-white/80 backdrop-blur-sm text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-400 shadow-inner transition"
          />
          <FiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500 w-5 h-5" />
        </form>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-6 items-center text-white font-medium">
          <Link to="/" className="hover:text-pink-400 transition">Home</Link>
          <Link to="/products" className="hover:text-pink-400 transition">Products</Link>
          <Link to="/about" className="hover:text-pink-400 transition">About</Link>
          <Link to="/contact" className="hover:text-pink-400 transition">Contact</Link>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden flex flex-col space-y-3 mt-4 text-white font-medium">
          <Link to="/" className="hover:text-pink-400 transition">Home</Link>
          <Link to="/products" className="hover:text-pink-400 transition">Products</Link>
          <Link to="/about" className="hover:text-pink-400 transition">About</Link>
          <Link to="/contact" className="hover:text-pink-400 transition">Contact</Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
