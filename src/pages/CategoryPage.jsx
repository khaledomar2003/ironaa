import { useParams, useSearchParams } from 'react-router-dom'
import { categories, getProductsByCategory, searchProducts } from '../data/products'
import ProductCard from '../components/ProductCard'

const CategoryPage = () => {
  const { categoryName } = useParams()
  const [searchParams] = useSearchParams()
  const searchQuery = searchParams.get('q')
  const isImageSearch = searchParams.get('image')

  let products = []
  let pageTitle = ''
  let pageDescription = ''

  if (searchQuery) {
    products = searchProducts(searchQuery)
    pageTitle = `Search Results for "${searchQuery}"`
    pageDescription = `Found ${products.length} products`
  } else if (isImageSearch) {
    // For demo, show all products when image search is used
    products = getProductsByCategory('clothes').concat(
      getProductsByCategory('bags'),
      getProductsByCategory('accessories')
    )
    pageTitle = 'Image Search Results'
    pageDescription = 'Products similar to your image'
  } else {
    const category = categories.find(c => c.id === categoryName)
    if (category) {
      products = getProductsByCategory(categoryName)
      pageTitle = category.name
      pageDescription = category.description
    }
  }

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
            {pageTitle}
          </h1>
          <p className="text-gray-400 text-lg">{pageDescription}</p>
        </div>

        {products.length === 0 ? (
          <div className="text-center py-16">
            <svg className="w-24 h-24 text-gray-600 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h3 className="text-2xl font-semibold text-gray-400 mb-2">No products found</h3>
            <p className="text-gray-500">Try adjusting your search or browse our categories</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default CategoryPage

