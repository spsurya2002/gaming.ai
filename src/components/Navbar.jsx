import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const Navbar = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <nav className="border-b border-neon-purple/30 bg-dark-bg/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="w-12 h-12 rounded-full border-2 border-neon-teal flex items-center justify-center group-hover:border-glow group-hover:border-neon-teal transition-all">
              <span className="text-neon-teal font-bold text-xl">z2a</span>
            </div>
            <span className="text-white text-xl font-bold bg-gradient-to-r from-white to-neon-purple bg-clip-text text-transparent">
              GAMING
            </span>
          </Link>

          <div className="flex items-center space-x-6">
            <Link 
              to="/free-games" 
              className="text-white hover:text-neon-teal transition-colors uppercase text-sm font-semibold"
            >
              FREE GAMES
            </Link>
            <div className="w-px h-6 bg-neon-purple/30"></div>
            <Link 
              to="/premium" 
              className="text-white hover:text-neon-purple transition-colors uppercase text-sm font-semibold"
            >
              PREMIUM
            </Link>
            
            {user ? (
              <div className="flex items-center space-x-4">
                <span className="text-white text-sm">{user.username}</span>
                <button
                  onClick={handleLogout}
                  className="w-10 h-10 rounded-full border-2 border-neon-teal flex items-center justify-center hover:bg-neon-teal/20 transition-all"
                >
                  <svg className="w-5 h-5 text-neon-teal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="w-10 h-10 rounded-full border-2 border-neon-teal flex items-center justify-center hover:bg-neon-teal/20 transition-all"
              >
                <svg className="w-5 h-5 text-neon-teal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar

