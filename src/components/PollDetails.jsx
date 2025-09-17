import React from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Share, Users, Clock, Award } from 'lucide-react'
import { usePolls } from '../context/PollContext'
import PollCard from './PollCard'

const PollDetails = () => {
  const { id } = useParams()
  const { getPollById } = usePolls()
  const poll = getPollById(id)

  if (!poll) {
    return (
      <div className="min-h-screen gradient-bg flex items-center justify-center">
        <div className="text-white text-center">
          <h2 className="text-2xl font-semibold mb-2">Poll Not Found</h2>
          <Link to="/" className="text-blue-200 hover:underline">
            Return to Dashboard
          </Link>
        </div>
      </div>
    )
  }

  const shareUrl = `${window.location.origin}/poll/${poll.pollId}`

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: poll.question,
          text: `Vote on this poll: ${poll.question}`,
          url: shareUrl
        })
      } catch (err) {
        console.log('Error sharing:', err)
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(shareUrl)
      alert('Poll link copied to clipboard!')
    }
  }

  const getTimeRemaining = () => {
    const now = new Date()
    const timeLeft = poll.expiresAt - now
    const days = Math.max(0, Math.floor(timeLeft / (1000 * 60 * 60 * 24)))
    const hours = Math.max(0, Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)))
    
    if (days > 0) return `${days} days, ${hours} hours left`
    if (hours > 0) return `${hours} hours left`
    return 'Expired'
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="px-4 py-6 text-white">
        <div className="max-w-screen-md mx-auto">
          <div className="flex items-center justify-between mb-6">
            <Link to="/" className="flex items-center">
              <ArrowLeft className="w-6 h-6 mr-2" />
              <span>Back</span>
            </Link>
            <button 
              onClick={handleShare}
              className="flex items-center bg-white bg-opacity-20 backdrop-blur-sm rounded-lg px-4 py-2 hover:bg-opacity-30 transition-all duration-200"
            >
              <Share className="w-5 h-5 mr-2" />
              Share
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="bg-white rounded-t-3xl min-h-96 px-4 py-6">
        <div className="max-w-screen-md mx-auto">
          {/* Poll Card */}
          <div className="mb-8">
            <PollCard poll={poll} variant="result" />
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div className="bg-blue-50 rounded-lg p-4 text-center">
              <Users className="w-8 h-8 text-primary mx-auto mb-2" />
              <div className="text-2xl font-bold text-text">{poll.totalVotes}</div>
              <div className="text-sm text-gray-600">Total Votes</div>
            </div>
            
            <div className="bg-green-50 rounded-lg p-4 text-center">
              <Award className="w-8 h-8 text-green-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-text">{poll.rewardStructure.points}</div>
              <div className="text-sm text-gray-600">Points Reward</div>
            </div>
            
            <div className="bg-purple-50 rounded-lg p-4 text-center">
              <Clock className="w-8 h-8 text-purple-600 mx-auto mb-2" />
              <div className="text-lg font-bold text-text">{getTimeRemaining()}</div>
              <div className="text-sm text-gray-600">Time Remaining</div>
            </div>
          </div>

          {/* Poll Details */}
          <div className="card">
            <h3 className="text-lg font-bold text-text mb-4">Poll Details</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Category:</span>
                <span className="font-medium text-text">{poll.category}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Created:</span>
                <span className="font-medium text-text">
                  {poll.createdAt.toLocaleDateString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Expires:</span>
                <span className="font-medium text-text">
                  {poll.expiresAt.toLocaleDateString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Type:</span>
                <span className="font-medium text-text">
                  {poll.isPremium ? `Premium ($${poll.price})` : 'Free'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PollDetails