// Sample products data with realistic fashion items
export const categories = [
  {
    id: 'clothes',
    name: 'Clothes',
    coverImage: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=600&fit=crop',
    description: 'Premium clothing collection'
  },
  {
    id: 'bags',
    name: 'Bags',
    coverImage: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&h=600&fit=crop',
    description: 'Stylish bags and handbags'
  },
  {
    id: 'accessories',
    name: 'Accessories',
    coverImage: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&h=600&fit=crop',
    description: 'Fashion accessories and jewelry'
  }
]

export let products = [
  // Clothes
  {
    id: '1',
    name: 'Premium Cotton T-Shirt',
    category: 'clothes',
    price: 49.99,
    discount: 10,
    description: 'Comfortable premium cotton t-shirt with modern fit. Perfect for everyday wear.',
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=600&h=800&fit=crop'
    ],
    stock: 50,
    rating: 4.5,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Black', 'White', 'Navy']
  },
  {
    id: '2',
    name: 'Designer Denim Jacket',
    category: 'clothes',
    price: 129.99,
    discount: 0,
    description: 'Classic denim jacket with modern design. Durable and stylish.',
    images: [
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?w=600&h=800&fit=crop'
    ],
    stock: 30,
    rating: 4.8,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Blue', 'Black']
  },
  {
    id: '3',
    name: 'Elegant Blazer',
    category: 'clothes',
    price: 199.99,
    discount: 15,
    description: 'Professional blazer perfect for business and formal occasions.',
    images: [
      'https://images.unsplash.com/photo-1594938291221-94f313b0e69e?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=800&fit=crop'
    ],
    stock: 25,
    rating: 4.7,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Navy', 'Black', 'Gray']
  },
  {
    id: '4',
    name: 'Casual Hoodie',
    category: 'clothes',
    price: 79.99,
    discount: 20,
    description: 'Comfortable hoodie with premium fabric. Perfect for casual wear.',
    images: [
      'https://images.unsplash.com/photo-1556821840-3a63f95609a4?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&h=800&fit=crop'
    ],
    stock: 40,
    rating: 4.6,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Black', 'Gray', 'Navy']
  },
  {
    id: '5',
    name: 'Summer Dress',
    category: 'clothes',
    price: 89.99,
    discount: 0,
    description: 'Beautiful summer dress with elegant design. Light and comfortable.',
    images: [
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=600&h=800&fit=crop'
    ],
    stock: 35,
    rating: 4.9,
    sizes: ['XS', 'S', 'M', 'L'],
    colors: ['White', 'Pink', 'Blue']
  },
  {
    id: '6',
    name: 'Classic Jeans',
    category: 'clothes',
    price: 99.99,
    discount: 10,
    description: 'Premium quality jeans with perfect fit. Durable and stylish.',
    images: [
      'https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1582418702059-97ebafb9b0c5?w=600&h=800&fit=crop'
    ],
    stock: 60,
    rating: 4.5,
    sizes: ['28', '30', '32', '34', '36'],
    colors: ['Blue', 'Black']
  },
  // Bags
  {
    id: '7',
    name: 'Leather Handbag',
    category: 'bags',
    price: 249.99,
    discount: 0,
    description: 'Premium leather handbag with elegant design. Perfect for any occasion.',
    images: [
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=600&h=800&fit=crop'
    ],
    stock: 20,
    rating: 4.8,
    colors: ['Brown', 'Black', 'Tan']
  },
  {
    id: '8',
    name: 'Designer Backpack',
    category: 'bags',
    price: 179.99,
    discount: 15,
    description: 'Stylish backpack with multiple compartments. Perfect for work and travel.',
    images: [
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=600&h=800&fit=crop'
    ],
    stock: 30,
    rating: 4.7,
    colors: ['Black', 'Navy', 'Gray']
  },
  {
    id: '9',
    name: 'Luxury Clutch Bag',
    category: 'bags',
    price: 149.99,
    discount: 0,
    description: 'Elegant clutch bag for evening events. Compact and sophisticated.',
    images: [
      'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&h=800&fit=crop'
    ],
    stock: 25,
    rating: 4.6,
    colors: ['Gold', 'Silver', 'Black']
  },
  {
    id: '10',
    name: 'Travel Tote Bag',
    category: 'bags',
    price: 119.99,
    discount: 20,
    description: 'Spacious tote bag perfect for shopping and daily use. Durable and stylish.',
    images: [
      'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=600&h=800&fit=crop'
    ],
    stock: 40,
    rating: 4.5,
    colors: ['Beige', 'Black', 'Navy']
  },
  {
    id: '11',
    name: 'Crossbody Bag',
    category: 'bags',
    price: 99.99,
    discount: 10,
    description: 'Compact crossbody bag with adjustable strap. Perfect for hands-free convenience.',
    images: [
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=800&fit=crop'
    ],
    stock: 35,
    rating: 4.4,
    colors: ['Black', 'Brown', 'Red']
  },
  {
    id: '12',
    name: 'Premium Briefcase',
    category: 'bags',
    price: 299.99,
    discount: 0,
    description: 'Professional briefcase with premium materials. Ideal for business professionals.',
    images: [
      'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=800&fit=crop'
    ],
    stock: 15,
    rating: 4.9,
    colors: ['Black', 'Brown']
  },
  // Accessories
  {
    id: '13',
    name: 'Silver Watch',
    category: 'accessories',
    price: 199.99,
    discount: 15,
    description: 'Elegant silver watch with premium design. Perfect for any occasion.',
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600&h=800&fit=crop'
    ],
    stock: 30,
    rating: 4.7,
    colors: ['Silver', 'Gold']
  },
  {
    id: '14',
    name: 'Leather Belt',
    category: 'accessories',
    price: 59.99,
    discount: 0,
    description: 'Genuine leather belt with classic buckle. Durable and stylish.',
    images: [
      'https://images.unsplash.com/photo-1624222247344-550fb60583fd?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1624222247344-550fb60583fd?w=600&h=800&fit=crop'
    ],
    stock: 50,
    rating: 4.5,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Brown', 'Black']
  },
  {
    id: '15',
    name: 'Sunglasses',
    category: 'accessories',
    price: 129.99,
    discount: 20,
    description: 'Premium sunglasses with UV protection. Stylish and functional.',
    images: [
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&h=800&fit=crop'
    ],
    stock: 45,
    rating: 4.6,
    colors: ['Black', 'Brown', 'Blue']
  },
  {
    id: '16',
    name: 'Gold Necklace',
    category: 'accessories',
    price: 349.99,
    discount: 0,
    description: 'Elegant gold necklace with intricate design. A timeless piece.',
    images: [
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?w=600&h=800&fit=crop'
    ],
    stock: 20,
    rating: 4.9,
    colors: ['Gold', 'Rose Gold']
  },
  {
    id: '17',
    name: 'Leather Wallet',
    category: 'accessories',
    price: 79.99,
    discount: 10,
    description: 'Premium leather wallet with multiple card slots. Compact and elegant.',
    images: [
      'https://images.unsplash.com/photo-1627123424574-724758594e93?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=800&fit=crop'
    ],
    stock: 40,
    rating: 4.5,
    colors: ['Brown', 'Black']
  },
  {
    id: '18',
    name: 'Scarf Collection',
    category: 'accessories',
    price: 49.99,
    discount: 0,
    description: 'Luxurious silk scarf with beautiful patterns. Versatile and elegant.',
    images: [
      'https://images.unsplash.com/photo-1583292650898-7d22cd27ca6f?w=600&h=800&fit=crop',
      'https://images.unsplash.com/photo-1601925260368-ae2f83d1216a?w=600&h=800&fit=crop'
    ],
    stock: 35,
    rating: 4.4,
    colors: ['Multicolor', 'Blue', 'Red', 'Green']
  }
]

// Initialize products in localStorage if not exists
if (!localStorage.getItem('irona_products')) {
  localStorage.setItem('irona_products', JSON.stringify(products))
} else {
  products = JSON.parse(localStorage.getItem('irona_products'))
}

export const getProducts = () => {
  return JSON.parse(localStorage.getItem('irona_products') || JSON.stringify(products))
}

export const getProductById = (id) => {
  const allProducts = getProducts()
  return allProducts.find(p => p.id === id)
}

export const getProductsByCategory = (category) => {
  const allProducts = getProducts()
  return allProducts.filter(p => p.category === category)
}

export const searchProducts = (query) => {
  const allProducts = getProducts()
  const lowerQuery = query.toLowerCase()
  return allProducts.filter(p =>
    p.name.toLowerCase().includes(lowerQuery) ||
    p.description.toLowerCase().includes(lowerQuery) ||
    p.category.toLowerCase().includes(lowerQuery)
  )
}

