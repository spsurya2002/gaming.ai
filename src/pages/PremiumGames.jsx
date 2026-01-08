import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import GameCard from '../components/GameCard'

const PremiumGames = () => {
  const [games, setGames] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    fetchGames()
  }, [])

  const fetchGames = async () => {
    try {
      const response = await axios.get('/api/games?category=premium')
      setGames(response.data)
    } catch (error) {
      console.error('Error fetching games:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-black mb-4">
            <span className="text-white">PREMIUM</span>
            <span className="text-neon-purple text-glow ml-4">COLLECTION</span>
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Exclusive games available only for elite members. Unlock unlimited access.
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="text-neon-purple text-xl">Loading premium games...</div>
          </div>
        ) : games.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-400 text-xl">No premium games available at the moment.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {games.map((game) => (
              <GameCard key={game._id} game={game} isPremium={true} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default PremiumGames

