import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import axios from 'axios'
import GameCard from '../components/GameCard'

const Home = () => {
  const [games, setGames] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchGames()
  }, [])

  const fetchGames = async () => {
    try {
      const response = await axios.get('/api/games?category=free')
      setGames(response.data.slice(0, 3))
    } catch (error) {
      console.error('Error fetching games:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-dark-bg via-dark-bg to-dark-card opacity-90"></div>
        <div className="relative container mx-auto px-4 py-20 text-center">
          <h1 className="text-6xl md:text-8xl font-black mb-6">
            <span className="text-white">LEVEL UP YOUR</span>
            <br />
            <span className="text-neon-teal text-glow">REALITY</span>
          </h1>
          <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
            Welcome to the nexus of next-gen gaming. Choose your portal below.
          </p>

          {/* Featured Games */}
          {!loading && games.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 max-w-6xl mx-auto">
              {games.map((game) => (
                <GameCard key={game._id} game={game} />
              ))}
            </div>
          )}

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-12">
            <Link
              to="/free-games"
              className="px-8 py-4 bg-gradient-to-r from-neon-teal to-neon-cyan rounded-lg text-white font-bold uppercase hover:opacity-90 transition-opacity"
            >
              Explore Free Games
            </Link>
            <Link
              to="/premium"
              className="px-8 py-4 bg-gradient-to-r from-neon-purple to-pink-500 rounded-lg text-white font-bold uppercase hover:opacity-90 transition-opacity"
            >
              View Premium Collection
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home

