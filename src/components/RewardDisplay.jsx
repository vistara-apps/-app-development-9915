import React from 'react'
import { Award, Coins } from 'lucide-react'

const RewardDisplay = ({ points, variant = 'points' }) => {
  if (variant === 'token') {
    return (
      <div className="flex items-center bg-white bg-opacity-20 backdrop-blur-sm rounded-lg px-4 py-2">
        <Coins className="w-5 h-5 text-yellow-300 mr-2" />
        <span className="text-white font-medium">{points} tokens</span>
      </div>
    )
  }

  return (
    <div className="flex items-center bg-white bg-opacity-20 backdrop-blur-sm rounded-lg px-4 py-2">
      <Award className="w-5 h-5 text-yellow-300 mr-2" />
      <span className="text-white font-medium">{points} points</span>
    </div>
  )
}

export default RewardDisplay