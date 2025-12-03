import { useState, useEffect } from 'react'
import { getProducts, categories } from '../../data/products'
import { Link } from 'react-router-dom'

const AdminProducts = () => {
  const [products, setProducts] = useState([])
  const [showModal, setShowModal] = useState(false)
  const [editingProduct, setEditingProduct] = useState(null)
  const [formData, setFormData] = useState({
    name: '',
    category: 'clothes',
    price: '',
    discount: '',
    description: '',
    stock: '',
    images: ['']
  })

  useEffect(() => {
    loadProducts()
  }, [])

  const loadProducts = () => {
    setProducts(getProducts())
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleImageChange = (index, value) => {
    const newImages = [...formData.images]
    newImages[index] = value
    setFormData(prev => ({
      ...prev,
      images: newImages
    }))
  }

  const addImageField = () => {
    setFormData(prev => ({
      ...prev,
      images: [...prev.images, '']
    }))
  }

  const removeImageField = (index) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index)
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const allProducts = getProducts()
    
    const productData = {
      ...formData,
      id: editingProduct?.id || `product-${Date.now()}`,
      price: parseFloat(formData.price),
      discount: parseFloat(formData.discount) || 0,
      stock: parseInt(formData.stock),
      images: formData.images.filter(img => img.trim() !== ''),
      rating: editingProduct?.rating || 4.5
    }

    if (editingProduct) {
      const index = allProducts.findIndex(p => p.id === editingProduct.id)
      allProducts[index] = productData
    } else {
      allProducts.push(productData)
    }

    localStorage.setItem('irona_products', JSON.stringify(allProducts))
    loadProducts()
    setShowModal(false)
    resetForm()
  }

  const handleEdit = (product) => {
    setEditingProduct(product)
    setFormData({
      name: product.name,
      category: product.category,
      price: product.price.toString(),
      discount: (product.discount || 0).toString(),
      description: product.description,
      stock: product.stock.toString(),
      images: product.images.length > 0 ? product.images : ['']
    })
    setShowModal(true)
  }

  const handleDelete = (productId) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      const allProducts = getProducts()
      const filtered = allProducts.filter(p => p.id !== productId)
      localStorage.setItem('irona_products', JSON.stringify(filtered))
      loadProducts()
    }
  }

  const handlePriceChange = (productId, change) => {
    const allProducts = getProducts()
    const product = allProducts.find(p => p.id === productId)
    if (product) {
      product.price = Math.max(0, product.price + change)
      localStorage.setItem('irona_products', JSON.stringify(allProducts))
      loadProducts()
    }
  }

  const resetForm = () => {
    setFormData({
      name: '',
      category: 'clothes',
      price: '',
      discount: '',
      description: '',
      stock: '',
      images: ['']
    })
    setEditingProduct(null)
  }

  return (
    <div className="min-h-screen bg-navy-dark pb-20 lg:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">Product Management</h1>
            <p className="text-gray-400">Manage all products in your store</p>
          </div>
          <button
            onClick={() => {
              resetForm()
              setShowModal(true)
            }}
            className="btn-primary px-6 py-3"
          >
            + Add Product
          </button>
        </div>

        <div className="glass rounded-xl border border-cyan/20 overflow-hidden">
          <div className="overflow-x-auto -mx-4 sm:mx-0">
            <table className="w-full min-w-[600px]">
              <thead className="bg-navy-light border-b border-cyan/20">
                <tr>
                  <th className="px-6 py-4 text-left text-gray-300 font-semibold">Image</th>
                  <th className="px-6 py-4 text-left text-gray-300 font-semibold">Name</th>
                  <th className="px-6 py-4 text-left text-gray-300 font-semibold">Category</th>
                  <th className="px-6 py-4 text-left text-gray-300 font-semibold">Price</th>
                  <th className="px-6 py-4 text-left text-gray-300 font-semibold">Stock</th>
                  <th className="px-6 py-4 text-left text-gray-300 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product.id} className="border-b border-cyan/10 hover:bg-navy-light/50">
                    <td className="px-6 py-4">
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="w-16 h-16 object-cover rounded-lg"
                        onError={(e) => {
                          e.target.src = 'https://via.placeholder.com/64x64/1a2f47/00d9ff?text=Product'
                        }}
                      />
                    </td>
                    <td className="px-6 py-4 text-white font-semibold">{product.name}</td>
                    <td className="px-6 py-4 text-gray-300 capitalize">{product.category}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-2">
                        <span className="text-cyan font-bold">${product.price.toFixed(2)}</span>
                        <button
                          onClick={() => handlePriceChange(product.id, 10)}
                          className="text-green-400 hover:text-green-300 text-sm"
                          title="Increase by $10"
                        >
                          ↑
                        </button>
                        <button
                          onClick={() => handlePriceChange(product.id, -10)}
                          className="text-red-400 hover:text-red-300 text-sm"
                          title="Decrease by $10"
                        >
                          ↓
                        </button>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-300">{product.stock}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => handleEdit(product)}
                          className="px-3 py-1 bg-cyan/20 text-cyan rounded-lg hover:bg-cyan/30 transition-colors"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(product.id)}
                          className="px-3 py-1 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30 transition-colors"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Modal */}
        {showModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="glass rounded-xl border border-cyan/20 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-white">
                    {editingProduct ? 'Edit Product' : 'Add New Product'}
                  </h2>
                  <button
                    onClick={() => {
                      setShowModal(false)
                      resetForm()
                    }}
                    className="text-gray-400 hover:text-white"
                  >
                    ✕
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-gray-300 mb-2 font-semibold">Product Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full bg-navy-light border border-cyan/30 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-cyan"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-300 mb-2 font-semibold">Category *</label>
                    <select
                      name="category"
                      value={formData.category}
                      onChange={handleInputChange}
                      required
                      className="w-full bg-navy-light border border-cyan/30 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-cyan"
                    >
                      {categories.map(cat => (
                        <option key={cat.id} value={cat.id} className="bg-navy-light">
                          {cat.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-gray-300 mb-2 font-semibold">Price ($) *</label>
                      <input
                        type="number"
                        name="price"
                        value={formData.price}
                        onChange={handleInputChange}
                        required
                        min="0"
                        step="0.01"
                        className="w-full bg-navy-light border border-cyan/30 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-cyan"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-300 mb-2 font-semibold">Discount (%)</label>
                      <input
                        type="number"
                        name="discount"
                        value={formData.discount}
                        onChange={handleInputChange}
                        min="0"
                        max="100"
                        className="w-full bg-navy-light border border-cyan/30 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-cyan"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-300 mb-2 font-semibold">Stock *</label>
                    <input
                      type="number"
                      name="stock"
                      value={formData.stock}
                      onChange={handleInputChange}
                      required
                      min="0"
                      className="w-full bg-navy-light border border-cyan/30 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-cyan"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-300 mb-2 font-semibold">Description *</label>
                    <textarea
                      name="description"
                      value={formData.description}
                      onChange={handleInputChange}
                      required
                      rows="4"
                      className="w-full bg-navy-light border border-cyan/30 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-cyan"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-300 mb-2 font-semibold">Images (URLs) *</label>
                    {formData.images.map((img, index) => (
                      <div key={index} className="flex items-center space-x-2 mb-2">
                        <input
                          type="url"
                          value={img}
                          onChange={(e) => handleImageChange(index, e.target.value)}
                          placeholder="https://example.com/image.jpg"
                          className="flex-1 bg-navy-light border border-cyan/30 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-cyan"
                        />
                        {formData.images.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeImageField(index)}
                            className="px-3 py-2 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30"
                          >
                            Remove
                          </button>
                        )}
                      </div>
                    ))}
                    <button
                      type="button"
                      onClick={addImageField}
                      className="mt-2 px-4 py-2 bg-cyan/20 text-cyan rounded-lg hover:bg-cyan/30 transition-colors"
                    >
                      + Add Image
                    </button>
                  </div>

                  <div className="flex space-x-4 pt-4">
                    <button
                      type="submit"
                      className="flex-1 btn-primary py-3"
                    >
                      {editingProduct ? 'Update Product' : 'Add Product'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setShowModal(false)
                        resetForm()
                      }}
                      className="flex-1 btn-secondary py-3"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default AdminProducts

