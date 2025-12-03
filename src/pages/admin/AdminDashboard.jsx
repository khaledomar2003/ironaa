import { Link } from 'react-router-dom'
import { getProducts } from '../../data/products'
import { categories } from '../../data/products'

const AdminDashboard = () => {
  const products = getProducts()
  const orders = JSON.parse(localStorage.getItem('irona_orders') || '[]')
  const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0)

  const stats = [
    {
      title: 'Total Products',
      value: products.length,
      icon: '📦',
      color: 'cyan',
      link: '/admin/products'
    },
    {
      title: 'Total Categories',
      value: categories.length,
      icon: '📁',
      color: 'purple',
      link: '/admin/categories'
    },
    {
      title: 'Total Orders',
      value: orders.length,
      icon: '🛒',
      color: 'cyan',
      link: '/admin/orders'
    },
    {
      title: 'Total Revenue',
      value: `$${totalRevenue.toFixed(2)}`,
      icon: '💰',
      color: 'purple',
      link: '/admin/orders'
    }
  ]

  return (
    <div className="min-h-screen bg-navy-dark pb-20 lg:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Admin Dashboard</h1>
          <p className="text-gray-400">Welcome to the Irona Admin Panel</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat) => (
            <Link
              key={stat.title}
              to={stat.link}
              className="glass rounded-xl p-6 border border-cyan/20 hover:border-cyan/50 transition-all card-hover"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-4xl">{stat.icon}</span>
                <div className={`w-12 h-12 rounded-lg bg-${stat.color}/20 flex items-center justify-center`}>
                  <svg className={`w-6 h-6 text-${stat.color}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
              <h3 className="text-gray-400 text-sm mb-1">{stat.title}</h3>
              <p className={`text-3xl font-bold text-${stat.color}`}>{stat.value}</p>
            </Link>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="glass rounded-xl p-6 border border-cyan/20">
            <h2 className="text-2xl font-bold text-white mb-4">Quick Actions</h2>
            <div className="space-y-3">
              <Link
                to="/admin/products"
                className="block w-full btn-primary text-center py-3"
              >
                Manage Products
              </Link>
              <Link
                to="/admin/categories"
                className="block w-full btn-secondary text-center py-3"
              >
                Manage Categories
              </Link>
              <Link
                to="/admin/orders"
                className="block w-full bg-purple/20 border-2 border-purple/50 text-purple px-6 py-3 rounded-lg font-semibold text-center hover:bg-purple/30 transition-colors"
              >
                View Orders
              </Link>
            </div>
          </div>

          <div className="glass rounded-xl p-6 border border-cyan/20">
            <h2 className="text-2xl font-bold text-white mb-4">Recent Orders</h2>
            {orders.length === 0 ? (
              <p className="text-gray-400">No orders yet</p>
            ) : (
              <div className="space-y-3">
                {orders.slice(-5).reverse().map((order) => (
                  <div
                    key={order.id}
                    className="flex items-center justify-between p-3 bg-navy-light rounded-lg"
                  >
                    <div>
                      <p className="text-white font-semibold">{order.id}</p>
                      <p className="text-gray-400 text-sm">
                        {new Date(order.date).toLocaleDateString()}
                      </p>
                    </div>
                    <p className="text-cyan font-bold">${order.total.toFixed(2)}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard

