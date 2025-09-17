import React from 'react'
import { Link } from 'react-router-dom'
import { Clock, Users, Award, Lock } from 'lucide-react'
import { usePolls } from '../context/PollContext'
import { useUser } from '../context/UserContext'

const PollCard = ({ poll, variant = 'view' }) => {
  const { votePoll, userVotes } = usePolls()
  const { user, addRewardPoints } = useUser()
  const userVote = userVotes[poll.pollId]
  const hasVoted = userVote !== undefined

  const handleVote = (optionIndex) => {
    if (hasVoted) return
    
    const success = votePoll(poll.pollId, optionIndex, user.userId)
    if (success) {
      addRewardPoints(poll.rewardStructure.points)
    }
  }

  const getTimeRemaining = () => {
    const now = new Date()
    const timeLeft = poll.expiresAt - now
    const days = Math.max(0, Math.floor(timeLeft / (1000 * 60 * 60 * 24)))
    return days > 0 ? `${days} days left` : 'Expired'
  }

  if (variant === 'result') {
    return (
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-text">{poll.question}</h3>
          {poll.isPremium && <Lock className="w-5 h-5 text-accent" />}
        </div>
        
        <div className="space-y-3">
          {poll.options.map((option, index) => {
            const percentage = poll.totalVotes > 0 ? (option.votes / poll.totalVotes) * 100 : 0
            const isUserChoice = userVote === index
            
            return (
              <div key={index} className="relative">
                <div className="flex justify-between items-center mb-1">
                  <span className={`font-medium ${isUserChoice ? 'text-primary' : 'text-text'}`}>
                    {option.text}
                  </span>
                  <span className="text-sm text-gray-600">{option.votes} votes</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div 
                    className={`h-3 rounded-full transition-all duration-500 ${
                      isUserChoice ? 'bg-primary' : 'bg-gray-400'
                    }`}
                    style={{ width: `${percentage}%` }}
                  ></div>
                </div>
                <span className="text-xs text-gray-500">{percentage.toFixed(1)}%</span>
              </div>
            )
          })}
        </div>

        <div className="flex items-center justify-between mt-4 pt-4 border-t">
          <div className="flex items-center text-sm text-gray-600">
            <Users className="w-4 h-4 mr-1" />
            {poll.totalVotes} votes
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <Clock className="w-4 h-4 mr-1" />
            {getTimeRemaining()}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="card hover:shadow-lg transition-all duration-200">
      <div className="flex items-center justify-between mb-4">
        <Link to={`/poll/${poll.pollId}`} className="flex-1">
          <h3 className="font-bold text-text hover:text-primary transition-colors">
            {poll.question}
          </h3>
        </Link>
        {poll.isPremium && (
          <div className="flex items-center text-accent">
            <Lock className="w-4 h-4 mr-1" />
            <span className="text-xs font-medium">${poll.price}</span>
          </div>
        )}
      </div>

      {hasVoted ? (
        <div className="space-y-2 mb-4">
          {poll.options.map((option, index) => {
            const percentage = poll.totalVotes > 0 ? (option.votes / poll.totalVotes) * 100 : 0
            const isUserChoice = userVote === index
            
            return (
              <div key={index} className="relative">
                <div className="flex justify-between items-center mb-1">
                  <span className={`text-sm font-medium ${isUserChoice ? 'text-primary' : 'text-text'}`}>
                    {option.text}
                  </span>
                  <span className="text-xs text-gray-600">{percentage.toFixed(1)}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full transition-all duration-500 ${
                      isUserChoice ? 'bg-primary' : 'bg-gray-400'
                    }`}
                    style={{ width: `${percentage}%` }}
                  ></div>
                </div>
              </div>
            )
          })}
        </div>
      ) : (
        <div className="space-y-2 mb-4">
          {poll.options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleVote(index)}
              className="w-full text-left p-3 rounded-lg border-2 border-gray-200 hover:border-primary hover:bg-blue-50 transition-all duration-200"
            >
              <span className="font-medium text-text">{option.text}</span>
            </button>
          ))}
        </div>
      )}

      <div className="flex items-center justify-between text-sm text-gray-600">
        <div className="flex items-center">
          <Users className="w-4 h-4 mr-1" />
          {poll.totalVotes} votes
        </div>
        <div className="flex items-center">
          <Award className="w-4 h-4 mr-1" />
          +{poll.rewardStructure.points} points
        </div>
        <div className="flex items-center">
          <Clock className="w-4 h-4 mr-1" />
          {getTimeRemaining()}
        </div>
      </div>
    </div>
  )
}

export default PollCard