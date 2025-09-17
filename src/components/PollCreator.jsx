import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, Plus, X, Lock, Award } from 'lucide-react'
import { usePolls } from '../context/PollContext'
import { useUser } from '../context/UserContext'

const PollCreator = () => {
  const navigate = useNavigate()
  const { createPoll } = usePolls()
  const { user } = useUser()
  
  const [formData, setFormData] = useState({
    question: '',
    options: ['', ''],
    duration: 7,
    isPremium: false,
    price: 0,
    rewardPoints: 10,
    category: 'General'
  })

  const [errors, setErrors] = useState({})

  const categories = ['General', 'Tech', 'Crypto', 'Sports', 'Entertainment', 'Politics', 'Science']

  const addOption = () => {
    if (formData.options.length < 6) {
      setFormData(prev => ({
        ...prev,
        options: [...prev.options, '']
      }))
    }
  }

  const removeOption = (index) => {
    if (formData.options.length > 2) {
      setFormData(prev => ({
        ...prev,
        options: prev.options.filter((_, i) => i !== index)
      }))
    }
  }

  const updateOption = (index, value) => {
    setFormData(prev => ({
      ...prev,
      options: prev.options.map((opt, i) => i === index ? value : opt)
    }))
  }

  const validateForm = () => {
    const newErrors = {}
    
    if (!formData.question.trim()) {
      newErrors.question = 'Question is required'
    }
    
    const validOptions = formData.options.filter(opt => opt.trim())
    if (validOptions.length < 2) {
      newErrors.options = 'At least 2 options are required'
    }
    
    if (formData.isPremium && formData.price <= 0) {
      newErrors.price = 'Premium polls must have a price'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!validateForm()) return
    
    const pollData = {
      ...formData,
      creatorUserId: user.userId,
      options: formData.options.filter(opt => opt.trim()).map(text => ({ text, votes: 0 })),
      expiresAt: new Date(Date.now() + formData.duration * 24 * 60 * 60 * 1000),
      rewardStructure: { points: formData.rewardPoints }
    }
    
    const newPoll = createPoll(pollData)
    navigate(`/poll/${newPoll.pollId}`)
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="px-4 py-6 text-white">
        <div className="max-w-screen-md mx-auto">
          <div className="flex items-center mb-6">
            <Link to="/" className="mr-4">
              <ArrowLeft className="w-6 h-6" />
            </Link>
            <h1 className="text-2xl font-semibold">Create Poll</h1>
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="bg-white rounded-t-3xl min-h-96 px-4 py-6">
        <div className="max-w-screen-md mx-auto">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Question */}
            <div>
              <label className="block text-text font-medium mb-2">
                Poll Question *
              </label>
              <textarea
                value={formData.question}
                onChange={(e) => setFormData(prev => ({ ...prev, question: e.target.value }))}
                placeholder="What would you like to ask your community?"
                className="w-full p-4 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none resize-none"
                rows="3"
              />
              {errors.question && (
                <p className="text-red-500 text-sm mt-1">{errors.question}</p>
              )}
            </div>

            {/* Options */}
            <div>
              <label className="block text-text font-medium mb-2">
                Answer Options *
              </label>
              <div className="space-y-3">
                {formData.options.map((option, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <input
                      type="text"
                      value={option}
                      onChange={(e) => updateOption(index, e.target.value)}
                      placeholder={`Option ${index + 1}`}
                      className="flex-1 p-3 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none"
                    />
                    {formData.options.length > 2 && (
                      <button
                        type="button"
                        onClick={() => removeOption(index)}
                        className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
              
              {formData.options.length < 6 && (
                <button
                  type="button"
                  onClick={addOption}
                  className="mt-3 flex items-center text-primary font-medium hover:underline"
                >
                  <Plus className="w-4 h-4 mr-1" />
                  Add Option
                </button>
              )}
              
              {errors.options && (
                <p className="text-red-500 text-sm mt-1">{errors.options}</p>
              )}
            </div>

            {/* Settings */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Category */}
              <div>
                <label className="block text-text font-medium mb-2">
                  Category
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value }))}
                  className="w-full p-3 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none"
                >
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              {/* Duration */}
              <div>
                <label className="block text-text font-medium mb-2">
                  Duration (days)
                </label>
                <input
                  type="number"
                  min="1"
                  max="30"
                  value={formData.duration}
                  onChange={(e) => setFormData(prev => ({ ...prev, duration: parseInt(e.target.value) }))}
                  className="w-full p-3 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none"
                />
              </div>
            </div>

            {/* Premium Toggle */}
            <div className="border rounded-lg p-4">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                  <Lock className="w-5 h-5 text-accent mr-2" />
                  <span className="font-medium text-text">Premium Poll</span>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.isPremium}
                    onChange={(e) => setFormData(prev => ({ ...prev, isPremium: e.target.checked }))}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>
              
              {formData.isPremium && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-text font-medium mb-2">
                      Price (USD)
                    </label>
                    <input
                      type="number"
                      step="0.001"
                      min="0.001"
                      value={formData.price}
                      onChange={(e) => setFormData(prev => ({ ...prev, price: parseFloat(e.target.value) }))}
                      className="w-full p-3 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none"
                    />
                    {errors.price && (
                      <p className="text-red-500 text-sm mt-1">{errors.price}</p>
                    )}
                  </div>
                  
                  <div>
                    <label className="block text-text font-medium mb-2">
                      Reward Points
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="100"
                      value={formData.rewardPoints}
                      onChange={(e) => setFormData(prev => ({ ...prev, rewardPoints: parseInt(e.target.value) }))}
                      className="w-full p-3 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Reward Preview */}
            <div className="bg-blue-50 rounded-lg p-4">
              <div className="flex items-center">
                <Award className="w-5 h-5 text-primary mr-2" />
                <span className="text-text">
                  Participants will earn <strong>{formData.rewardPoints} points</strong> for voting
                </span>
              </div>
            </div>

            {/* Submit */}
            <div className="flex space-x-4">
              <Link to="/" className="flex-1">
                <button type="button" className="w-full btn-secondary">
                  Cancel
                </button>
              </Link>
              <button type="submit" className="flex-1 btn-primary">
                Create Poll
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default PollCreator