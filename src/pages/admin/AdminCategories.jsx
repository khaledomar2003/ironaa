import { useState, useEffect } from 'react'
import { categories as initialCategories } from '../../data/products'

const AdminCategories = () => {
  const [categories, setCategories] = useState([])
  const [showModal, setShowModal] = useState(false)
  const [editingCategory, setEditingCategory] = useState(null)
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    coverImage: ''
  })

  useEffect(() => {
    loadCategories()
  }, [])

  const loadCategories = () => {
    const stored = localStorage.getItem('irona_categories')
    if (stored) {
      setCategories(JSON.parse(stored))
    } else {
      setCategories(initialCategories)
      localStorage.setItem('irona_categories', JSON.stringify(initialCategories))
    }
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const allCategories = [...categories]
    
    const categoryData = {
      ...formData,
      id: editingCategory?.id || formData.name.toLowerCase().replace(/\s+/g, '-')
    }

    if (editingCategory) {
      const index = allCategories.findIndex(c => c.id === editingCategory.id)
      allCategories[index] = categoryData
    } else {
      allCategories.push(categoryData)
    }

    localStorage.setItem('irona_categories', JSON.stringify(allCategories))
    loadCategories()
    setShowModal(false)
    resetForm()
  }

  const handleEdit = (category) => {
    setEditingCategory(category)
    setFormData({
      name: category.name,
      description: category.description,
      coverImage: category.coverImage
    })
    setShowModal(true)
  }

  const handleDelete = (categoryId) => {
    if (window.confirm('Are you sure you want to delete this category?')) {
      const filtered = categories.filter(c => c.id !== categoryId)
      localStorage.setItem('irona_categories', JSON.stringify(filtered))
      loadCategories()
    }
  }

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      coverImage: ''
    })
    setEditingCategory(null)
  }

  return (
    <div className="min-h-screen bg-navy-dark pb-20 lg:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">Category Management</h1>
            <p className="text-gray-400">Manage product categories</p>
          </div>
          <button
            onClick={() => {
              resetForm()
              setShowModal(true)
            }}
            className="btn-primary px-6 py-3"
          >
            + Add Category
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => (
            <div
              key={category.id}
              className="glass rounded-xl border border-cyan/20 overflow-hidden card-hover"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={category.coverImage}
                  alt={category.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/400x300/1a2f47/00d9ff?text=Category'
                  }}
                />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-white mb-2">{category.name}</h3>
                <p className="text-gray-400 mb-4">{category.description}</p>
                <div className="flex space-x-2">
                  <button
                    onClick={() => handleEdit(category)}
                    className="flex-1 px-4 py-2 bg-cyan/20 text-cyan rounded-lg hover:bg-cyan/30 transition-colors font-semibold"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(category.id)}
                    className="flex-1 px-4 py-2 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30 transition-colors font-semibold"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modal */}
        {showModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="glass rounded-xl border border-cyan/20 max-w-lg w-full">
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-white">
                    {editingCategory ? 'Edit Category' : 'Add New Category'}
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
                    <label className="block text-gray-300 mb-2 font-semibold">Category Name *</label>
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
                    <label className="block text-gray-300 mb-2 font-semibold">Description *</label>
                    <textarea
                      name="description"
                      value={formData.description}
                      onChange={handleInputChange}
                      required
                      rows="3"
                      className="w-full bg-navy-light border border-cyan/30 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-cyan"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-300 mb-2 font-semibold">Cover Image URL *</label>
                    <input
                      type="url"
                      name="coverImage"
                      value={formData.coverImage}
                      onChange={handleInputChange}
                      required
                      placeholder="https://example.com/image.jpg"
                      className="w-full bg-navy-light border border-cyan/30 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-cyan"
                    />
                  </div>

                  <div className="flex space-x-4 pt-4">
                    <button
                      type="submit"
                      className="flex-1 btn-primary py-3"
                    >
                      {editingCategory ? 'Update Category' : 'Add Category'}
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

export default AdminCategories

