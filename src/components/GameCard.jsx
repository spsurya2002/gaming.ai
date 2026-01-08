import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const GameCard = ({ game, isPremium = false }) => {
  const [isFlipped, setIsFlipped] = useState(false)
  const navigate = useNavigate()

  const handleClick = () => {
    if (isFlipped) {
      setIsFlipped(false)
    } else {
      setIsFlipped(true)
    }
  }

  const handleCardClick = (e) => {
    if (isFlipped) {
      setIsFlipped(false)
    } else {
      handleClick()
    }
  }

  const handleViewDetails = (e) => {
    e.stopPropagation()
    if (isPremium) {
      navigate(`/premium/${game._id}`)
    }
  }

  return (
    <div 
      className="relative w-full h-80 cursor-pointer perspective-1000"
      onClick={handleCardClick}
    >
      <div className={`card-flip w-full h-full ${isFlipped ? 'flipped' : ''}`}>
        {/* Front of card */}
        <div className="card-front absolute w-full h-full">
          <div className="relative w-full h-full bg-dark-card rounded-lg border-2 border-neon-teal/30 hover:border-neon-teal transition-all duration-300 overflow-hidden group">
            {/* Game Controller Icon */}
            <div className="absolute top-2 right-2 w-12 h-12 opacity-0 group-hover:opacity-100 transition-opacity">
              <svg className="w-full h-full text-neon-teal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
            </div>

            {/* Game Number/Icon */}
            <div className="flex items-center justify-center h-32 bg-gradient-to-br from-dark-card to-dark-bg">
              <div className="w-20 h-20 rounded-lg bg-dark-bg border-2 border-neon-teal/50 flex items-center justify-center">
                <span className="text-4xl font-bold text-white">
                  {game.title.match(/\d+/)?.[0] || '?'}
                </span>
              </div>
            </div>

            {/* Game Title */}
            <div className="p-4">
              <h3 className="text-xl font-bold text-white uppercase mb-2">
                {game.title}
              </h3>
              {isPremium && (
                <div className="flex items-center justify-center mb-2">
                  <span className="px-3 py-1 bg-neon-purple/20 border border-neon-purple rounded-full text-xs text-neon-purple uppercase font-semibold">
                    ELITE
                  </span>
                </div>
              )}
              <div className="flex items-center justify-center">
                <span className="px-4 py-1 bg-dark-bg border border-neon-teal/50 rounded-full text-xs text-neon-teal uppercase">
                  {game.category === 'premium' ? 'PREMIUM' : 'ARCADE'}
                </span>
              </div>
            </div>

            {/* Click to flip hint */}
            {!isFlipped && (
              <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 text-xs text-neon-teal/70 opacity-0 group-hover:opacity-100 transition-opacity">
                CLICK TO FLIP
              </div>
            )}
          </div>
        </div>

        {/* Back of card */}
        <div className="card-back absolute w-full h-full">
          <div className="w-full h-full bg-gradient-to-br from-dark-card to-dark-bg rounded-lg border-2 border-neon-purple/50 p-6 flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-bold text-white mb-3 uppercase">
                {game.title}
              </h3>
              <p className="text-gray-300 text-sm mb-4 line-clamp-3">
                {game.description}
              </p>
              
              {game.features && game.features.length > 0 && (
                <div className="space-y-2">
                  <h4 className="text-neon-teal text-sm font-semibold uppercase">Features:</h4>
                  <ul className="space-y-1">
                    {game.features.slice(0, 3).map((feature, index) => (
                      <li key={index} className="text-gray-400 text-xs flex items-center">
                        <span className="text-neon-teal mr-2">✓</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {isPremium && (
              <button
                onClick={handleViewDetails}
                className="w-full py-2 bg-gradient-to-r from-neon-purple to-neon-cyan rounded-lg text-white font-bold uppercase text-sm hover:opacity-90 transition-opacity"
              >
                View Details
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default GameCard

