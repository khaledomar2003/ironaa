import { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const storedUser = localStorage.getItem('irona_user')
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
    setLoading(false)
  }, [])

  const login = (email, password) => {
    // Demo admin credentials
    if (email === 'admin@irona.com' && password === 'admin123') {
      const adminUser = {
        id: 'admin-1',
        name: 'Admin',
        email: 'admin@irona.com',
        role: 'admin'
      }
      setUser(adminUser)
      localStorage.setItem('irona_user', JSON.stringify(adminUser))
      return { success: true, user: adminUser }
    }

    // Check for existing customer
    const customers = JSON.parse(localStorage.getItem('irona_customers') || '[]')
    const customer = customers.find(c => c.email === email && c.password === password)
    
    if (customer) {
      const userData = { ...customer, role: 'customer' }
      delete userData.password
      setUser(userData)
      localStorage.setItem('irona_user', JSON.stringify(userData))
      return { success: true, user: userData }
    }

    return { success: false, error: 'Invalid email or password' }
  }

  const register = (name, email, password) => {
    const customers = JSON.parse(localStorage.getItem('irona_customers') || '[]')
    
    if (customers.find(c => c.email === email)) {
      return { success: false, error: 'Email already registered' }
    }

    const newCustomer = {
      id: `customer-${Date.now()}`,
      name,
      email,
      password,
      role: 'customer'
    }

    customers.push(newCustomer)
    localStorage.setItem('irona_customers', JSON.stringify(customers))

    const userData = { ...newCustomer }
    delete userData.password
    setUser(userData)
    localStorage.setItem('irona_user', JSON.stringify(userData))

    return { success: true, user: userData }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('irona_user')
  }

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading }}>
      {children}
    </AuthContext.Provider>
  )
}

