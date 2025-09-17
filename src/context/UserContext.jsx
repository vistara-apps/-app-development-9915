import React, { createContext, useContext, useState } from 'react'

const UserContext = createContext()

export const useUser = () => {
  const context = useContext(UserContext)
  if (!context) {
    throw new Error('useUser must be used within UserProvider')
  }
  return context
}

const UserProvider = ({ children }) => {
  const [user, setUser] = useState({
    userId: 'user123',
    username: 'TrendPoller',
    rewardPoints: 250,
    purchaseHistory: []
  })

  const addRewardPoints = (points) => {
    setUser(prev => ({
      ...prev,
      rewardPoints: prev.rewardPoints + points
    }))
  }

  const spendPoints = (points) => {
    setUser(prev => ({
      ...prev,
      rewardPoints: Math.max(0, prev.rewardPoints - points)
    }))
  }

  return (
    <UserContext.Provider value={{
      user,
      setUser,
      addRewardPoints,
      spendPoints
    }}>
      {children}
    </UserContext.Provider>
  )
}

export default UserProvider