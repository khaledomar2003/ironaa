import { Link, useLocation } from 'react-router-dom'

const MobileAdminNav = () => {
  const location = useLocation()

  const menuItems = [
    { path: '/admin/dashboard', label: 'Dashboard', icon: '📊' },
    { path: '/admin/products', label: 'Products', icon: '📦' },
    { path: '/admin/categories', label: 'Categories', icon: '📁' },
    { path: '/admin/orders', label: 'Orders', icon: '🛒' }
  ]

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-navy-light border-t border-cyan/20 z-50">
      <div className="flex justify-around">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex flex-col items-center justify-center px-4 py-3 flex-1 ${
                isActive ? 'text-cyan' : 'text-gray-400'
              }`}
            >
              <span className="text-2xl mb-1">{item.icon}</span>
              <span className="text-xs font-semibold">{item.label}</span>
            </Link>
          )
        })}
      </div>
    </div>
  )
}

export default MobileAdminNav

