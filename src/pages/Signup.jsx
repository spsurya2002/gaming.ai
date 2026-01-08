import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const Signup = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { register } = useAuth()
  const navigate = useNavigate()

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
    setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match')
      return
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }

    setLoading(true)

    const result = await register(
      formData.username,
      formData.email,
      formData.password
    )
    
    if (result.success) {
      navigate('/')
    } else {
      setError(result.message)
    }
    
    setLoading(false)
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        {/* Logo Icon */}
        <div className="flex justify-center mb-8">
          <div className="w-20 h-20 rounded-lg bg-gradient-to-br from-neon-teal to-neon-purple flex items-center justify-center border-2 border-neon-teal">
            <span className="text-3xl font-bold text-white">Z2A</span>
          </div>
        </div>

        {/* Title */}
        <h1 className="text-4xl font-black text-center mb-2 text-white uppercase tracking-wider">
          ENTER THE ARENA
        </h1>
        <p className="text-center text-gray-400 mb-8">
          Create your account to start gaming
        </p>

        {/* Signup Form */}
        <div className="bg-dark-card/50 backdrop-blur-sm rounded-lg border-2 border-neon-teal/30 p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="bg-red-500/20 border border-red-500 rounded-lg p-3 text-red-400 text-sm">
                {error}
              </div>
            )}

            <div>
              <label className="block text-neon-teal text-sm font-semibold uppercase mb-2">
                USERNAME
              </label>
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                placeholder="Enter username"
                className="w-full px-4 py-3 bg-dark-bg border-2 border-neon-teal/50 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-neon-teal transition-colors"
                required
                minLength={3}
              />
            </div>

            <div>
              <label className="block text-neon-teal text-sm font-semibold uppercase mb-2">
                EMAIL
              </label>
              <div className="relative">
                <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                  <svg className="w-5 h-5 text-neon-teal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  className="w-full pl-12 pr-4 py-3 bg-dark-bg border-2 border-neon-teal/50 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-neon-teal transition-colors"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-neon-teal text-sm font-semibold uppercase mb-2">
                PASSWORD
              </label>
              <div className="relative">
                <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                  <svg className="w-5 h-5 text-neon-teal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className="w-full pl-12 pr-4 py-3 bg-dark-bg border-2 border-neon-teal/50 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-neon-teal transition-colors"
                  required
                  minLength={6}
                />
              </div>
            </div>

            <div>
              <label className="block text-neon-teal text-sm font-semibold uppercase mb-2">
                CONFIRM PASSWORD
              </label>
              <div className="relative">
                <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                  <svg className="w-5 h-5 text-neon-teal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className="w-full pl-12 pr-4 py-3 bg-dark-bg border-2 border-neon-teal/50 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-neon-teal transition-colors"
                  required
                  minLength={6}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 bg-gradient-to-r from-neon-teal to-neon-purple rounded-lg text-white font-bold uppercase text-lg hover:opacity-90 transition-opacity disabled:opacity-50 flex items-center justify-center space-x-2"
            >
              <span>ENTER ARENA</span>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-gray-400">
              Already have an account?{' '}
              <Link to="/login" className="text-neon-teal hover:text-neon-cyan underline font-semibold">
                LOGIN
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Signup

