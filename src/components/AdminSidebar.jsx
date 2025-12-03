import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

const AdminSidebar = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const { logout } = useAuth()

  const menuItems = [
    { path: '/admin/dashboard', label: 'Dashboard', icon: '📊' },
    { path: '/admin/products', label: 'Products', icon: '📦' },
    { path: '/admin/categories', label: 'Categories', icon: '📁' },
    { path: '/admin/orders', label: 'Orders', icon: '🛒' }
  ]

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="hidden lg:block w-64 bg-navy-light border-r border-cyan/20 min-h-screen fixed left-0 top-0">
      <div className="p-6 border-b border-cyan/20">
        <Link to="/admin/dashboard" className="flex items-center space-x-2">
          <span className="text-2xl font-bold bg-gradient-to-r from-cyan to-purple bg-clip-text text-transparent">
            IRONA
          </span>
          <span className="text-purple text-sm font-semibold">Admin</span>
        </Link>
      </div>

      <nav className="p-4 space-y-2">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${
                isActive
                  ? 'bg-cyan/20 text-cyan border border-cyan/30'
                  : 'text-gray-300 hover:bg-navy hover:text-white'
              }`}
            >
              <span className="text-xl">{item.icon}</span>
              <span className="font-semibold">{item.label}</span>
            </Link>
          )
        })}
      </nav>

      <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-cyan/20">
        <button
          onClick={handleLogout}
          className="w-full px-4 py-3 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30 transition-colors font-semibold"
        >
          Logout
        </button>
        <Link
          to="/"
          className="block mt-2 w-full px-4 py-3 bg-cyan/20 text-cyan rounded-lg hover:bg-cyan/30 transition-colors font-semibold text-center"
        >
          View Store
        </Link>
      </div>
    </div>
  )
}

export default AdminSidebar

