import { Link, useLocation } from 'react-router-dom'

const OrderConfirmation = () => {
  const location = useLocation()
  const order = location.state?.order

  if (!order) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-white mb-4">No order found</h2>
          <Link to="/" className="text-cyan hover:text-cyan-light">
            Return to Home
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <div className="w-24 h-24 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-12 h-12 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="text-5xl font-bold text-white mb-4">Order Confirmed!</h1>
          <p className="text-gray-400 text-lg">Thank you for your purchase</p>
          <p className="text-cyan mt-2">Order ID: {order.id}</p>
        </div>

        <div className="glass rounded-xl p-8 border border-cyan/20 mb-8">
          <h2 className="text-2xl font-bold text-white mb-6">Order Details</h2>

          <div className="space-y-4 mb-8">
            {order.items.map((item) => {
              const itemPrice = item.discount 
                ? item.price * (1 - item.discount / 100)
                : item.price
              return (
                <div key={item.id} className="flex items-center space-x-4 pb-4 border-b border-cyan/10">
                  <img
                    src={item.images[0]}
                    alt={item.name}
                    className="w-20 h-20 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <h3 className="text-white font-semibold">{item.name}</h3>
                    <p className="text-gray-400 text-sm">Quantity: {item.quantity}</p>
                  </div>
                  <p className="text-cyan font-bold">${(itemPrice * item.quantity).toFixed(2)}</p>
                </div>
              )
            })}
          </div>

          <div className="space-y-2 pt-4 border-t border-cyan/20">
            <div className="flex justify-between text-gray-300">
              <span>Subtotal</span>
              <span>${order.subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-300">
              <span>Shipping</span>
              <span>{order.shipping === 0 ? <span className="text-cyan">Free</span> : `$${order.shipping.toFixed(2)}`}</span>
            </div>
            <div className="flex justify-between text-white text-xl font-bold pt-2">
              <span>Total</span>
              <span className="text-cyan">${order.total.toFixed(2)}</span>
            </div>
          </div>
        </div>

        <div className="glass rounded-xl p-8 border border-cyan/20 mb-8">
          <h2 className="text-2xl font-bold text-white mb-6">Shipping Information</h2>
          <div className="space-y-2 text-gray-300">
            <p><span className="font-semibold text-white">Name:</span> {order.customer.name}</p>
            <p><span className="font-semibold text-white">Email:</span> {order.customer.email}</p>
            <p><span className="font-semibold text-white">Phone:</span> {order.customer.phone}</p>
            <p><span className="font-semibold text-white">Address:</span> {order.customer.address}</p>
            <p><span className="font-semibold text-white">City:</span> {order.customer.city}, {order.customer.zipCode}</p>
            <p><span className="font-semibold text-white">Country:</span> {order.customer.country}</p>
          </div>
        </div>

        <div className="text-center">
          <Link to="/" className="btn-primary inline-block px-8 py-4">
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  )
}

export default OrderConfirmation

