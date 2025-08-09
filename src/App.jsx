import { useState } from 'react'
import { motion } from 'framer-motion'
import './App.css'

function App() {
  const [projects, setProjects] = useState([
    { id: 1, goal: 1000, originalGoal: 1000, Raised: 0, inputValue: '' },
    { id: 2, goal: 500, originalGoal: 500, Raised: 0, inputValue: '' },
    { id: 3, goal: 1500, originalGoal: 1500, Raised: 0, inputValue: '' },
    { id: 4, goal: 2000, originalGoal: 2000, Raised: 0, inputValue: '' }
  ])

  const handleSubmit = (idx) => {
    const amount = Number(projects[idx].inputValue)

    if (!amount || amount <= 0) {
      alert('Please enter a valid amount')
      return
    }

    if (amount > projects[idx].goal) {
      alert('Not possible')
      return
    }

    const updated = [...projects]
    updated[idx] = {
      ...updated[idx],
      Raised: updated[idx].Raised + amount,
      goal: updated[idx].goal - amount,
      inputValue: '' // clear after donation
    }
    setProjects(updated)
  }

  const handleInputChange = (idx, value) => {
    const updated = [...projects]
    updated[idx] = {
      ...updated[idx],
      inputValue: value
    }
    setProjects(updated)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 p-8">
      <h1 className="text-4xl font-bold text-white text-center mb-10">
        Crowdfunding App
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {projects.map((item, idx) => {
          const progress = (item.Raised / item.originalGoal) * 100
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: item.id * 0.1 }}
              className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl hover:-translate-y-1 transform transition"
            >
              <h2 className="text-xl font-semibold text-gray-800 mb-2">
                Project #{item.id}
              </h2>
              <p className="text-gray-600 mb-4">
                Goal: ₹{item.goal.toLocaleString()}
              </p>

              {/* Progress Bar */}
              <div className="w-full bg-gray-200 rounded-full h-3 mb-4 overflow-hidden">
                <motion.div
                  className="bg-gradient-to-r from-green-400 to-blue-500 h-3"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 1 }}
                />
              </div>

              <p className="text-sm text-gray-500 mb-3">
                Raised: ₹{item.Raised.toLocaleString()}
              </p>

              <div className="flex gap-3 mt-4">
                <input
                  type="number"
                  placeholder="Enter amount"
                  value={item.inputValue}
                  onChange={(e) => handleInputChange(idx, e.target.value)}
                  className="flex-1 px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition text-gray-700 placeholder-gray-400"
                />
                <button
                  className="px-5 py-2 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold shadow-md hover:shadow-lg hover:scale-105 transform transition cursor-pointer"
                  onClick={() => handleSubmit(idx)}
                >
                  Donate
                </button>
              </div>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}

export default App
