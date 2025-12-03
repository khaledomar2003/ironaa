import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isAdmin, setIsAdmin] = useState(false)
  const [error, setError] = useState('')
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    const result = login(email, password)
    if (result.success) {
      if (result.user.role === 'admin') {
        navigate('/admin/dashboard')
      } else {
        navigate('/')
      }
    } else {
      setError(result.error || 'Invalid credentials')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 bg-navy-dark">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <Link to="/" className="inline-block">
            <span className="text-5xl font-bold bg-gradient-to-r from-cyan to-purple bg-clip-text text-transparent neon-cyan">
              IRONA
            </span>
          </Link>
          <p className="text-gray-400 mt-2">Sign in to your account</p>
        </div>

        <div className="glass rounded-2xl p-8 border border-cyan/30">
          <div className="flex space-x-4 mb-6">
            <button
              onClick={() => setIsAdmin(false)}
              className={`flex-1 py-2 rounded-lg font-semibold transition-colors ${
                !isAdmin
                  ? 'bg-cyan text-navy-dark'
                  : 'bg-navy-light text-gray-400 hover:text-white'
              }`}
            >
              Customer
            </button>
            <button
              onClick={() => setIsAdmin(true)}
              className={`flex-1 py-2 rounded-lg font-semibold transition-colors ${
                isAdmin
                  ? 'bg-purple text-white'
                  : 'bg-navy-light text-gray-400 hover:text-white'
              }`}
            >
              Admin
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="bg-red-500/20 border border-red-500/50 text-red-400 px-4 py-3 rounded-lg">
                {error}
              </div>
            )}

            {isAdmin && (
              <div className="bg-cyan/10 border border-cyan/30 text-cyan px-4 py-3 rounded-lg text-sm">
                <p className="font-semibold mb-1">Demo Admin Credentials:</p>
                <p>Email: admin@irona.com</p>
                <p>Password: admin123</p>
              </div>
            )}

            <div>
              <label className="block text-gray-300 mb-2 font-semibold">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-navy-light border border-cyan/30 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan focus:ring-2 focus:ring-cyan/20"
                placeholder="Enter your email"
              />
            </div>

            <div>
              <label className="block text-gray-300 mb-2 font-semibold">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full bg-navy-light border border-cyan/30 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan focus:ring-2 focus:ring-cyan/20"
                placeholder="Enter your password"
              />
            </div>

            <button
              type="submit"
              className="w-full btn-primary py-3 text-lg"
            >
              Sign In
            </button>
          </form>

          {!isAdmin && (
            <p className="mt-6 text-center text-gray-400">
              Don't have an account?{' '}
              <Link to="/register" className="text-cyan hover:text-cyan-light font-semibold">
                Sign up
              </Link>
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

export default Login

