import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../contexts/CartContext'
import { useAuth } from '../contexts/AuthContext'

const Checkout = () => {
  const { cart, getCartTotal, clearCart } = useCart()
  const { user } = useAuth()
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '',
    address: '',
    city: '',
    zipCode: '',
    country: '',
    paymentMethod: 'card'
  })

  const [errors, setErrors] = useState({})

  const subtotal = getCartTotal()
  const shipping = subtotal > 100 ? 0 : 10
  const total = subtotal + shipping

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
    // Clear error when user starts typing
    if (errors[e.target.name]) {
      setErrors({
        ...errors,
        [e.target.name]: ''
      })
    }
  }

  const validate = () => {
    const newErrors = {}
    if (!formData.name.trim()) newErrors.name = 'Name is required'
    if (!formData.email.trim()) newErrors.email = 'Email is required'
    if (!formData.phone.trim()) newErrors.phone = 'Phone is required'
    if (!formData.address.trim()) newErrors.address = 'Address is required'
    if (!formData.city.trim()) newErrors.city = 'City is required'
    if (!formData.zipCode.trim()) newErrors.zipCode = 'Zip code is required'
    if (!formData.country.trim()) newErrors.country = 'Country is required'

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (validate()) {
      // Save order to localStorage
      const order = {
        id: `order-${Date.now()}`,
        customer: formData,
        items: cart,
        subtotal,
        shipping,
        total,
        status: 'pending',
        date: new Date().toISOString()
      }

      const orders = JSON.parse(localStorage.getItem('irona_orders') || '[]')
      orders.push(order)
      localStorage.setItem('irona_orders', JSON.stringify(orders))

      // Clear cart
      clearCart()

      // Navigate to confirmation
      navigate('/order-confirmation', { state: { order } })
    }
  }

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-white mb-8">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Customer Information */}
              <div className="glass rounded-xl p-6 border border-cyan/20">
                <h2 className="text-2xl font-bold text-white mb-6">Customer Information</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-300 mb-2 font-semibold">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className={`w-full bg-navy-light border rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 ${
                        errors.name ? 'border-red-500 focus:ring-red-500/20' : 'border-cyan/30 focus:border-cyan focus:ring-cyan/20'
                      }`}
                      placeholder="John Doe"
                    />
                    {errors.name && <p className="text-red-400 text-sm mt-1">{errors.name}</p>}
                  </div>

                  <div>
                    <label className="block text-gray-300 mb-2 font-semibold">Email *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`w-full bg-navy-light border rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 ${
                        errors.email ? 'border-red-500 focus:ring-red-500/20' : 'border-cyan/30 focus:border-cyan focus:ring-cyan/20'
                      }`}
                      placeholder="john@example.com"
                    />
                    {errors.email && <p className="text-red-400 text-sm mt-1">{errors.email}</p>}
                  </div>

                  <div>
                    <label className="block text-gray-300 mb-2 font-semibold">Phone *</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className={`w-full bg-navy-light border rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 ${
                        errors.phone ? 'border-red-500 focus:ring-red-500/20' : 'border-cyan/30 focus:border-cyan focus:ring-cyan/20'
                      }`}
                      placeholder="+1 234 567 8900"
                    />
                    {errors.phone && <p className="text-red-400 text-sm mt-1">{errors.phone}</p>}
                  </div>
                </div>
              </div>

              {/* Shipping Address */}
              <div className="glass rounded-xl p-6 border border-cyan/20">
                <h2 className="text-2xl font-bold text-white mb-6">Shipping Address</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-gray-300 mb-2 font-semibold">Address *</label>
                    <input
                      type="text"
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      className={`w-full bg-navy-light border rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 ${
                        errors.address ? 'border-red-500 focus:ring-red-500/20' : 'border-cyan/30 focus:border-cyan focus:ring-cyan/20'
                      }`}
                      placeholder="123 Main Street"
                    />
                    {errors.address && <p className="text-red-400 text-sm mt-1">{errors.address}</p>}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-gray-300 mb-2 font-semibold">City *</label>
                      <input
                        type="text"
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                        className={`w-full bg-navy-light border rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 ${
                          errors.city ? 'border-red-500 focus:ring-red-500/20' : 'border-cyan/30 focus:border-cyan focus:ring-cyan/20'
                        }`}
                        placeholder="New York"
                      />
                      {errors.city && <p className="text-red-400 text-sm mt-1">{errors.city}</p>}
                    </div>

                    <div>
                      <label className="block text-gray-300 mb-2 font-semibold">Zip Code *</label>
                      <input
                        type="text"
                        name="zipCode"
                        value={formData.zipCode}
                        onChange={handleChange}
                        className={`w-full bg-navy-light border rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 ${
                          errors.zipCode ? 'border-red-500 focus:ring-red-500/20' : 'border-cyan/30 focus:border-cyan focus:ring-cyan/20'
                        }`}
                        placeholder="10001"
                      />
                      {errors.zipCode && <p className="text-red-400 text-sm mt-1">{errors.zipCode}</p>}
                    </div>

                    <div>
                      <label className="block text-gray-300 mb-2 font-semibold">Country *</label>
                      <input
                        type="text"
                        name="country"
                        value={formData.country}
                        onChange={handleChange}
                        className={`w-full bg-navy-light border rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 ${
                          errors.country ? 'border-red-500 focus:ring-red-500/20' : 'border-cyan/30 focus:border-cyan focus:ring-cyan/20'
                        }`}
                        placeholder="United States"
                      />
                      {errors.country && <p className="text-red-400 text-sm mt-1">{errors.country}</p>}
                    </div>
                  </div>
                </div>
              </div>

              {/* Payment Method */}
              <div className="glass rounded-xl p-6 border border-cyan/20">
                <h2 className="text-2xl font-bold text-white mb-6">Payment Method</h2>
                <div className="space-y-3">
                  {['card', 'paypal', 'cash'].map((method) => (
                    <label
                      key={method}
                      className={`flex items-center p-4 rounded-lg border-2 cursor-pointer transition-all ${
                        formData.paymentMethod === method
                          ? 'border-cyan bg-cyan/10'
                          : 'border-cyan/30 bg-navy-light hover:border-cyan/50'
                      }`}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        value={method}
                        checked={formData.paymentMethod === method}
                        onChange={handleChange}
                        className="mr-3 w-5 h-5 text-cyan"
                      />
                      <span className="text-white font-semibold capitalize">{method}</span>
                    </label>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="w-full btn-primary py-4 text-lg"
              >
                Place Order
              </button>
            </form>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="glass rounded-xl p-6 border border-cyan/20 sticky top-24">
              <h2 className="text-2xl font-bold text-white mb-6">Order Summary</h2>

              <div className="space-y-3 mb-6">
                {cart.map((item) => {
                  const itemPrice = item.discount 
                    ? item.price * (1 - item.discount / 100)
                    : item.price
                  return (
                    <div key={item.id} className="flex items-center space-x-3">
                      <img
                        src={item.images[0]}
                        alt={item.name}
                        className="w-16 h-16 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <p className="text-white font-semibold text-sm">{item.name}</p>
                        <p className="text-gray-400 text-xs">Qty: {item.quantity}</p>
                      </div>
                      <p className="text-cyan font-bold">${(itemPrice * item.quantity).toFixed(2)}</p>
                    </div>
                  )
                })}
              </div>

              <div className="border-t border-cyan/20 pt-4 space-y-3">
                <div className="flex justify-between text-gray-300">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-300">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? <span className="text-cyan">Free</span> : `$${shipping.toFixed(2)}`}</span>
                </div>
                <div className="border-t border-cyan/20 pt-3">
                  <div className="flex justify-between text-white text-xl font-bold">
                    <span>Total</span>
                    <span className="text-cyan">${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Checkout

