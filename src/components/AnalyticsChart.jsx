import React from 'react'

const AnalyticsChart = ({ data, variant = 'bar' }) => {
  if (variant === 'pie') {
    const total = data.reduce((sum, item) => sum + item.votes, 0)
    const colors = ['#3B82F6', '#8B5CF6', '#10B981', '#F59E0B', '#EF4444', '#6B7280']
    
    return (
      <div className="space-y-3">
        {data.slice(0, 6).map((item, index) => {
          const percentage = total > 0 ? (item.votes / total) * 100 : 0
          return (
            <div key={item.category} className="flex items-center justify-between">
              <div className="flex items-center">
                <div 
                  className="w-4 h-4 rounded mr-3"
                  style={{ backgroundColor: colors[index % colors.length] }}
                ></div>
                <span className="text-sm font-medium text-text">{item.category}</span>
              </div>
              <div className="flex items-center">
                <div className="w-20 bg-gray-200 rounded-full h-2 mr-2">
                  <div 
                    className="h-2 rounded-full"
                    style={{ 
                      width: `${percentage}%`,
                      backgroundColor: colors[index % colors.length]
                    }}
                  ></div>
                </div>
                <span className="text-sm text-gray-600 w-12 text-right">{percentage.toFixed(1)}%</span>
              </div>
            </div>
          )
        })}
      </div>
    )
  }

  // Bar chart variant
  const maxVotes = Math.max(...data.map(item => item.votes))
  
  return (
    <div className="space-y-3">
      {data.map((item, index) => {
        const height = maxVotes > 0 ? (item.votes / maxVotes) * 100 : 0
        return (
          <div key={item.day || item.category} className="flex items-center">
            <div className="w-12 text-sm font-medium text-text mr-3">
              {item.day || item.category}
            </div>
            <div className="flex-1 bg-gray-200 rounded-full h-6 relative">
              <div 
                className="bg-gradient-to-r from-blue-500 to-purple-500 h-6 rounded-full transition-all duration-500 flex items-center justify-end pr-2"
                style={{ width: `${height}%` }}
              >
                {height > 20 && (
                  <span className="text-white text-xs font-medium">{item.votes}</span>
                )}
              </div>
              {height <= 20 && (
                <span className="absolute right-2 top-1/2 transform -translate-y-1/2 text-xs font-medium text-text">
                  {item.votes}
                </span>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default AnalyticsChart