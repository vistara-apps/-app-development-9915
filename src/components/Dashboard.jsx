import React from 'react'
import { Link } from 'react-router-dom'
import { Plus, TrendingUp, BarChart3, Award } from 'lucide-react'
import { useUser } from '../context/UserContext'
import { usePolls } from '../context/PollContext'
import PollCard from './PollCard'
import RewardDisplay from './RewardDisplay'

const Dashboard = () => {
  const { user } = useUser()
  const { polls, getTrendingTopics } = usePolls()
  const trendingTopics = getTrendingTopics()

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="px-4 py-6 text-white">
        <div className="max-w-screen-md mx-auto">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-semibold">TrendPoll</h1>
              <p className="text-blue-100 opacity-90">Engage Your Community</p>
            </div>
            <RewardDisplay points={user.rewardPoints} variant="points" />
          </div>

          {/* Main Action Button */}
          <div className="text-center mb-8">
            <Link to="/create" className="inline-block">
              <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-full w-32 h-32 flex items-center justify-center mb-4 mx-auto hover:bg-opacity-30 transition-all duration-200">
                <Plus className="w-12 h-12 text-white" />
              </div>
              <div className="text-white">
                <p className="font-semibold text-lg">Create Poll</p>
              </div>
            </Link>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <button className="bg-white bg-opacity-20 backdrop-blur-sm rounded-lg p-4 text-white text-center hover:bg-opacity-30 transition-all duration-200">
              <TrendingUp className="w-6 h-6 mx-auto mb-2" />
              <span className="text-sm font-medium">Trends</span>
            </button>
            <Link to="/analytics" className="bg-white bg-opacity-20 backdrop-blur-sm rounded-lg p-4 text-white text-center hover:bg-opacity-30 transition-all duration-200">
              <BarChart3 className="w-6 h-6 mx-auto mb-2" />
              <span className="text-sm font-medium">Analytics</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="bg-white rounded-t-3xl min-h-96 px-4 py-6">
        <div className="max-w-screen-md mx-auto">
          {/* Trending Topics */}
          <div className="mb-8">
            <h2 className="text-xl font-bold text-text mb-4 flex items-center">
              <TrendingUp className="w-5 h-5 mr-2 text-primary" />
              Trending Topics
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {trendingTopics.map((topic, index) => (
                <div key={topic.category} className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-text">{topic.category}</span>
                    <span className="text-sm text-gray-600">{topic.votes} votes</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                    <div 
                      className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full"
                      style={{ width: `${Math.min(100, (topic.votes / 300) * 100)}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Polls */}
          <div>
            <h2 className="text-xl font-bold text-text mb-4">Recent Polls</h2>
            <div className="space-y-4">
              {polls.slice(0, 3).map(poll => (
                <PollCard key={poll.pollId} poll={poll} variant="view" />
              ))}
            </div>
            
            {polls.length > 3 && (
              <div className="text-center mt-6">
                <button className="text-primary font-medium hover:underline">
                  View All Polls
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard