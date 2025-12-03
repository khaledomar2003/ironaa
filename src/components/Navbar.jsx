import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { useCart } from '../contexts/CartContext'
import { useState } from 'react'

const Navbar = () => {
  const { user, logout } = useAuth()
  const { getCartCount } = useCart()
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = useState('')
  const [showImageSearch, setShowImageSearch] = useState(false)

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/category/search?q=${encodeURIComponent(searchQuery)}`)
      setSearchQuery('')
    }
  }

  const handleImageSearch = (e) => {
    const file = e.target.files[0]
    if (file) {
      // In a real app, this would upload to an image search API
      // For demo, we'll just navigate to search results
      navigate('/category/search?image=true')
      setShowImageSearch(false)
    }
  }

  return (
    <nav className="sticky top-0 z-50 glass border-b border-cyan/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-3xl font-bold bg-gradient-to-r from-cyan to-purple bg-clip-text text-transparent neon-cyan">
              IRONA
            </span>
          </Link>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="flex-1 max-w-2xl mx-8 hidden md:flex">
            <div className="relative w-full">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                className="w-full bg-navy-light border border-cyan/30 rounded-lg px-4 py-2 pr-20 text-white placeholder-gray-400 focus:outline-none focus:border-cyan focus:ring-2 focus:ring-cyan/20"
              />
              <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center space-x-2">
                <label className="cursor-pointer p-1 hover:bg-cyan/10 rounded">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageSearch}
                    className="hidden"
                  />
                  <svg className="w-5 h-5 text-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </label>
                <button
                  type="submit"
                  className="px-4 py-1 bg-cyan text-navy-dark rounded-lg hover:bg-cyan-light transition-colors font-semibold"
                >
                  Search
                </button>
              </div>
            </div>
          </form>

          {/* Mobile Search Toggle */}
          <div className="md:hidden">
            <button
              onClick={() => setShowImageSearch(!showImageSearch)}
              className="p-2 text-cyan hover:bg-cyan/10 rounded-lg"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-4">
            {user ? (
              <>
                {user.role === 'admin' ? (
                  <Link
                    to="/admin/dashboard"
                    className="px-4 py-2 bg-purple/20 text-purple rounded-lg hover:bg-purple/30 transition-colors font-semibold"
                  >
                    Admin Panel
                  </Link>
                ) : (
                  <>
                    <Link
                      to="/cart"
                      className="relative p-2 text-cyan hover:bg-cyan/10 rounded-lg transition-colors"
                    >
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                      {getCartCount() > 0 && (
                        <span className="absolute -top-1 -right-1 bg-purple text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                          {getCartCount()}
                        </span>
                      )}
                    </Link>
                    <span className="text-gray-300 hidden sm:inline">{user.name}</span>
                  </>
                )}
                <button
                  onClick={logout}
                  className="px-4 py-2 text-gray-300 hover:text-white transition-colors"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-4 py-2 text-cyan hover:text-cyan-light transition-colors"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 btn-primary"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>

        {/* Mobile Search Bar */}
        {showImageSearch && (
          <div className="pb-4 md:hidden">
            <form onSubmit={handleSearch} className="flex space-x-2">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                className="flex-1 bg-navy-light border border-cyan/30 rounded-lg px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:border-cyan"
              />
              <label className="cursor-pointer p-2 bg-cyan/20 rounded-lg hover:bg-cyan/30">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageSearch}
                  className="hidden"
                />
                <svg className="w-5 h-5 text-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </label>
              <button
                type="submit"
                className="px-4 py-2 bg-cyan text-navy-dark rounded-lg font-semibold"
              >
                Search
              </button>
            </form>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar

