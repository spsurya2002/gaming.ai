import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'

const PremiumGameDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [game, setGame] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchGame()
  }, [id])

  const fetchGame = async () => {
    try {
      const response = await axios.get(`/api/games/${id}`)
      setGame(response.data)
    } catch (error) {
      console.error('Error fetching game:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleUnlock = () => {
    // In a real app, this would integrate with a payment system
    alert(`Unlock functionality would be implemented here for ${game.title} at $${game.price}`)
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-neon-purple text-xl">Loading game details...</div>
      </div>
    )
  }

  if (!game) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-400 text-xl mb-4">Game not found</p>
          <button
            onClick={() => navigate('/premium')}
            className="px-6 py-3 bg-neon-purple rounded-lg text-white font-semibold hover:opacity-90 transition-opacity"
          >
            Back to Premium Games
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <button
          onClick={() => navigate('/premium')}
          className="mb-8 text-neon-teal hover:text-neon-cyan flex items-center space-x-2 transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          <span>Back to Premium Collection</span>
        </button>

        <div className="bg-dark-card/50 backdrop-blur-sm rounded-lg border-2 border-neon-purple/50 p-8 md:p-12">
          {/* Game Icon and Title */}
          <div className="text-center mb-8">
            <div className="inline-block w-24 h-24 rounded-lg bg-gradient-to-br from-neon-purple to-neon-cyan border-2 border-neon-purple flex items-center justify-center mb-6">
              <svg className="w-16 h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
            </div>
            <h1 className="text-4xl md:text-5xl font-black text-white uppercase mb-3">
              {game.title}
            </h1>
            <div className="inline-block px-4 py-2 bg-neon-purple/20 border border-neon-purple rounded-full">
              <span className="text-neon-purple uppercase font-semibold text-sm">ELITE</span>
            </div>
          </div>

          {/* Description */}
          <div className="mb-8">
            <p className="text-gray-300 text-lg leading-relaxed text-center">
              {game.description}
            </p>
          </div>

          {/* Features */}
          {game.features && game.features.length > 0 && (
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-4 uppercase">Features</h2>
              <ul className="space-y-3">
                {game.features.map((feature, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <svg className="w-6 h-6 text-green-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-gray-300 text-lg">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Pricing and CTA */}
          <div className="bg-dark-bg rounded-lg p-6 border border-neon-purple/30 mb-6">
            <div className="text-center">
              <p className="text-gray-400 uppercase text-sm mb-2">ONE-TIME PAYMENT</p>
              <div className="mb-6">
                <span className="text-6xl font-black text-neon-purple text-glow">
                  ${game.price}
                </span>
              </div>
              <button
                onClick={handleUnlock}
                className="w-full py-4 bg-gradient-to-r from-neon-purple to-neon-cyan rounded-lg text-white font-bold uppercase text-lg hover:opacity-90 transition-opacity"
              >
                UNLOCK NOW
              </button>
            </div>
          </div>

          {/* Additional Info */}
          <div className="text-center text-gray-400 text-sm">
            <p>Lifetime access • No recurring charges • Instant unlock</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PremiumGameDetail

