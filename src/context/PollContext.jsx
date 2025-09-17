import React, { createContext, useContext, useState } from 'react'

const PollContext = createContext()

export const usePolls = () => {
  const context = useContext(PollContext)
  if (!context) {
    throw new Error('usePolls must be used within PollProvider')
  }
  return context
}

const PollProvider = ({ children }) => {
  const [polls, setPolls] = useState([
    {
      pollId: '1',
      creatorUserId: 'user123',
      question: 'What\'s the best feature for our next app update?',
      options: [
        { text: 'Dark Mode', votes: 45 },
        { text: 'Push Notifications', votes: 32 },
        { text: 'Voice Messages', votes: 28 },
        { text: 'File Sharing', votes: 15 }
      ],
      createdAt: new Date('2024-01-15'),
      expiresAt: new Date('2024-01-22'),
      isPremium: false,
      price: 0,
      rewardStructure: { points: 10 },
      totalVotes: 120,
      category: 'Tech'
    },
    {
      pollId: '2',
      creatorUserId: 'user456',
      question: 'Which cryptocurrency will perform best in 2024?',
      options: [
        { text: 'Bitcoin', votes: 85 },
        { text: 'Ethereum', votes: 72 },
        { text: 'Solana', votes: 43 },
        { text: 'Other', votes: 25 }
      ],
      createdAt: new Date('2024-01-14'),
      expiresAt: new Date('2024-01-28'),
      isPremium: true,
      price: 0.001,
      rewardStructure: { points: 25 },
      totalVotes: 225,
      category: 'Crypto'
    }
  ])

  const [userVotes, setUserVotes] = useState({})

  const createPoll = (pollData) => {
    const newPoll = {
      ...pollData,
      pollId: Date.now().toString(),
      createdAt: new Date(),
      totalVotes: 0,
      options: pollData.options.map(opt => ({ ...opt, votes: 0 }))
    }
    setPolls(prev => [newPoll, ...prev])
    return newPoll
  }

  const votePoll = (pollId, optionIndex, userId) => {
    if (userVotes[pollId]) return false // Already voted

    setPolls(prev => prev.map(poll => {
      if (poll.pollId === pollId) {
        const updatedOptions = [...poll.options]
        updatedOptions[optionIndex].votes += 1
        return {
          ...poll,
          options: updatedOptions,
          totalVotes: poll.totalVotes + 1
        }
      }
      return poll
    }))

    setUserVotes(prev => ({
      ...prev,
      [pollId]: optionIndex
    }))

    return true
  }

  const getPollById = (id) => {
    return polls.find(poll => poll.pollId === id)
  }

  const getTrendingTopics = () => {
    const categories = {}
    polls.forEach(poll => {
      if (categories[poll.category]) {
        categories[poll.category] += poll.totalVotes
      } else {
        categories[poll.category] = poll.totalVotes
      }
    })
    
    return Object.entries(categories)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 5)
      .map(([category, votes]) => ({ category, votes }))
  }

  return (
    <PollContext.Provider value={{
      polls,
      userVotes,
      createPoll,
      votePoll,
      getPollById,
      getTrendingTopics
    }}>
      {children}
    </PollContext.Provider>
  )
}

export default PollProvider