import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, TrendingUp, Users, Award, BarChart3 } from 'lucide-react'
import { usePolls } from '../context/PollContext'
import { useUser } from '../context/UserContext'
import AnalyticsChart from './AnalyticsChart'

const Analytics = () => {
  const { polls, getTrendingTopics } = usePolls()
  const { user } = useUser()
  const trendingTopics = getTrendingTopics()

  const userPolls = polls.filter(poll => poll.creatorUserId === user.userId)
  const totalVotes = userPolls.reduce((sum, poll) => sum + poll.totalVotes, 0)
  const avgVotesPerPoll = userPolls.length > 0 ? Math.round(totalVotes / userPolls.length) : 0

  const categoryData = polls.reduce((acc, poll) => {
    acc[poll.category] = (acc[poll.category] || 0) + poll.totalVotes
    return acc
  }, {})

  const weeklyData = [
    { day: 'Mon', votes: 45 },
    { day: 'Tue', votes: 62 },
    { day: 'Wed', votes: 38 },
    { day: 'Thu', votes: 71 },
    { day: 'Fri', votes: 89 },
    { day: 'Sat', votes: 56 },
    { day: 'Sun', votes: 43 }
  ]

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="px-4 py-6 text-white">
        <div className="max-w-screen-md mx-auto">
          <div className="flex items-center mb-6">
            <Link to="/" className="mr-4">
              <ArrowLeft className="w-6 h-6" />
            </Link>
            <h1 className="text-2xl font-semibold">Analytics</h1>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="bg-white rounded-t-3xl min-h-96 px-4 py-6">
        <div className="max-w-screen-md mx-auto">
          {/* Overview Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-blue-50 rounded-lg p-4 text-center">
              <BarChart3 className="w-6 h-6 text-blue-600 mx-auto mb-2" />
              <div className="text-xl font-bold text-text">{userPolls.length}</div>
              <div className="text-xs text-gray-600">Polls Created</div>
            </div>
            
            <div className="bg-green-50 rounded-lg p-4 text-center">
              <Users className="w-6 h-6 text-green-600 mx-auto mb-2" />
              <div className="text-xl font-bold text-text">{totalVotes}</div>
              <div className="text-xs text-gray-600">Total Votes</div>
            </div>
            
            <div className="bg-purple-50 rounded-lg p-4 text-center">
              <TrendingUp className="w-6 h-6 text-purple-600 mx-auto mb-2" />
              <div className="text-xl font-bold text-text">{avgVotesPerPoll}</div>
              <div className="text-xs text-gray-600">Avg per Poll</div>
            </div>
            
            <div className="bg-yellow-50 rounded-lg p-4 text-center">
              <Award className="w-6 h-6 text-yellow-600 mx-auto mb-2" />
              <div className="text-xl font-bold text-text">{user.rewardPoints}</div>
              <div className="text-xs text-gray-600">Total Points</div>
            </div>
          </div>

          {/* Weekly Votes Chart */}
          <div className="card mb-8">
            <h3 className="text-lg font-bold text-text mb-4">Weekly Vote Activity</h3>
            <AnalyticsChart data={weeklyData} variant="bar" />
          </div>

          {/* Category Distribution */}
          <div className="card mb-8">
            <h3 className="text-lg font-bold text-text mb-4">Category Distribution</h3>
            <AnalyticsChart data={Object.entries(categoryData).map(([category, votes]) => ({ category, votes }))} variant="pie" />
          </div>

          {/* Trending Topics */}
          <div className="card">
            <h3 className="text-lg font-bold text-text mb-4 flex items-center">
              <TrendingUp className="w-5 h-5 mr-2 text-primary" />
              Trending Topics
            </h3>
            <div className="space-y-4">
              {trendingTopics.map((topic, index) => (
                <div key={topic.category} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center">
                    <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">
                      {index + 1}
                    </div>
                    <span className="font-medium text-text">{topic.category}</span>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-text">{topic.votes}</div>
                    <div className="text-xs text-gray-600">votes</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Analytics