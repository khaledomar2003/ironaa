const AdminOrders = () => {
  const orders = JSON.parse(localStorage.getItem('irona_orders') || '[]').reverse()

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50'
      case 'processing':
        return 'bg-blue-500/20 text-blue-400 border-blue-500/50'
      case 'shipped':
        return 'bg-purple-500/20 text-purple-400 border-purple-500/50'
      case 'delivered':
        return 'bg-green-500/20 text-green-400 border-green-500/50'
      default:
        return 'bg-gray-500/20 text-gray-400 border-gray-500/50'
    }
  }

  const updateStatus = (orderId, newStatus) => {
    const allOrders = JSON.parse(localStorage.getItem('irona_orders') || '[]')
    const order = allOrders.find(o => o.id === orderId)
    if (order) {
      order.status = newStatus
      localStorage.setItem('irona_orders', JSON.stringify(allOrders))
      window.location.reload()
    }
  }

  return (
    <div className="min-h-screen bg-navy-dark pb-20 lg:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Order Management</h1>
          <p className="text-gray-400">View and manage all customer orders</p>
        </div>

        {orders.length === 0 ? (
          <div className="glass rounded-xl border border-cyan/20 p-12 text-center">
            <svg className="w-24 h-24 text-gray-600 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <h3 className="text-2xl font-semibold text-gray-400 mb-2">No orders yet</h3>
            <p className="text-gray-500">Orders will appear here when customers make purchases</p>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <div
                key={order.id}
                className="glass rounded-xl border border-cyan/20 p-6"
              >
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-white mb-1">Order #{order.id}</h3>
                    <p className="text-gray-400">
                      {new Date(order.date).toLocaleString()}
                    </p>
                  </div>
                  <div className="flex items-center space-x-4 mt-4 lg:mt-0">
                    <select
                      value={order.status}
                      onChange={(e) => updateStatus(order.id, e.target.value)}
                      className={`px-4 py-2 rounded-lg border font-semibold bg-navy-light text-white focus:outline-none ${getStatusColor(order.status)}`}
                    >
                      <option value="pending">Pending</option>
                      <option value="processing">Processing</option>
                      <option value="shipped">Shipped</option>
                      <option value="delivered">Delivered</option>
                    </select>
                    <span className="text-cyan text-2xl font-bold">${order.total.toFixed(2)}</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-4">
                  <div>
                    <h4 className="text-white font-semibold mb-2">Customer Information</h4>
                    <div className="text-gray-300 space-y-1 text-sm">
                      <p><span className="font-semibold">Name:</span> {order.customer.name}</p>
                      <p><span className="font-semibold">Email:</span> {order.customer.email}</p>
                      <p><span className="font-semibold">Phone:</span> {order.customer.phone}</p>
                    </div>
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-2">Shipping Address</h4>
                    <div className="text-gray-300 text-sm">
                      <p>{order.customer.address}</p>
                      <p>{order.customer.city}, {order.customer.zipCode}</p>
                      <p>{order.customer.country}</p>
                    </div>
                  </div>
                </div>

                <div className="border-t border-cyan/20 pt-4">
                  <h4 className="text-white font-semibold mb-3">Order Items</h4>
                  <div className="space-y-2">
                    {order.items.map((item) => {
                      const itemPrice = item.discount 
                        ? item.price * (1 - item.discount / 100)
                        : item.price
                      return (
                        <div
                          key={item.id}
                          className="flex items-center space-x-4 p-3 bg-navy-light rounded-lg"
                        >
                          <img
                            src={item.images[0]}
                            alt={item.name}
                            className="w-16 h-16 object-cover rounded-lg"
                            onError={(e) => {
                              e.target.src = 'https://via.placeholder.com/64x64/1a2f47/00d9ff?text=Product'
                            }}
                          />
                          <div className="flex-1">
                            <p className="text-white font-semibold">{item.name}</p>
                            <p className="text-gray-400 text-sm">Quantity: {item.quantity}</p>
                          </div>
                          <p className="text-cyan font-bold">${(itemPrice * item.quantity).toFixed(2)}</p>
                        </div>
                      )
                    })}
                  </div>
                </div>

                <div className="border-t border-cyan/20 pt-4 mt-4 flex justify-end">
                  <div className="text-right space-y-1">
                    <p className="text-gray-300">
                      Subtotal: <span className="text-white">${order.subtotal.toFixed(2)}</span>
                    </p>
                    <p className="text-gray-300">
                      Shipping: <span className="text-white">
                        {order.shipping === 0 ? 'Free' : `$${order.shipping.toFixed(2)}`}
                      </span>
                    </p>
                    <p className="text-xl font-bold text-white pt-2">
                      Total: <span className="text-cyan">${order.total.toFixed(2)}</span>
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default AdminOrders

