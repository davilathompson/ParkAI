import React, { useState, useEffect } from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts'
import { MessageCircle, Send, TrendingUp, MapPin, Star, Coffee, Car, Sparkles, Brain } from 'lucide-react'
import parksData from '../data/parks.json'
import aiData from '../data/ai-qa.json'

const Dashboard = () => {
  const [chatMessages, setChatMessages] = useState([])
  const [inputMessage, setInputMessage] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [activeTab, setActiveTab] = useState('overview')

  useEffect(() => {
    // Add welcome message
    const randomGreeting = aiData.greetings[Math.floor(Math.random() * aiData.greetings.length)]
    setChatMessages([{ type: 'ai', text: randomGreeting }])
  }, [])

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return

    const userMessage = { type: 'user', text: inputMessage }
    setChatMessages(prev => [...prev, userMessage])
    setInputMessage('')
    setIsTyping(true)

    // Simulate AI response
    setTimeout(() => {
      const response = getAIResponse(inputMessage)
      setChatMessages(prev => [...prev, { type: 'ai', text: response }])
      setIsTyping(false)
    }, 1000)
  }

  const getAIResponse = (message) => {
    const lowerMessage = message.toLowerCase()
    
    // Find matching question
    const match = aiData.questions.find(q => 
      lowerMessage.includes(q.question.toLowerCase().split(' ').slice(0, 3).join(' ')) ||
      q.question.toLowerCase().includes(lowerMessage.split(' ').slice(0, 3).join(' '))
    )
    
    if (match) {
      return match.answer
    }
    
    return aiData.fallback
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSendMessage()
    }
  }

  // Calculate statistics
  const totalVisits = parksData.parks.reduce((sum, park) => sum + park.visitCount, 0)
  const totalParks = parksData.parks.length
  const averageRating = (parksData.parks.reduce((sum, park) => sum + park.playgroundRating, 0) / totalParks).toFixed(1)

  // Prepare chart data
  const monthlyData = parksData.monthlyStats
  const parkingData = [
    { name: 'Free', value: parksData.parkingStats.free, color: '#10b981' },
    { name: 'Paid', value: parksData.parkingStats.paid, color: '#ef4444' }
  ]
  const amenityData = [
    { name: 'With Toilets', value: parksData.amenityStats.withToilets, color: '#3b82f6' },
    { name: 'With Cafe', value: parksData.amenityStats.withCafe, color: '#f59e0b' },
    { name: 'Easy Parking', value: parksData.amenityStats.easyParking, color: '#8b5cf6' }
  ]

  return (
    <div>
      {/* Header */}
      <div className="page-header">
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
            <Brain size={32} color="white" />
            <h1>Your AI-Powered Park Dashboard</h1>
          </div>
          <p>Discover insights about your family's outdoor adventures with AI assistance</p>
        </div>
      </div>

      <div className="container">
        {/* Mobile Tabs */}
        <div style={{
          display: 'flex',
          gap: '0.5rem',
          marginBottom: '2rem',
          overflowX: 'auto',
          padding: '0.5rem 0',
          '@media (min-width: 769px)': {
            display: 'none'
          }
        }}>
          <button
            onClick={() => setActiveTab('overview')}
            style={{
              padding: '0.75rem 1rem',
              border: 'none',
              borderRadius: '0.5rem',
              backgroundColor: activeTab === 'overview' ? '#10b981' : '#f1f5f9',
              color: activeTab === 'overview' ? 'white' : '#64748b',
              fontWeight: '500',
              whiteSpace: 'nowrap',
              cursor: 'pointer'
            }}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveTab('charts')}
            style={{
              padding: '0.75rem 1rem',
              border: 'none',
              borderRadius: '0.5rem',
              backgroundColor: activeTab === 'charts' ? '#10b981' : '#f1f5f9',
              color: activeTab === 'charts' ? 'white' : '#64748b',
              fontWeight: '500',
              whiteSpace: 'nowrap',
              cursor: 'pointer'
            }}
          >
            Charts
          </button>
          <button
            onClick={() => setActiveTab('ai')}
            style={{
              padding: '0.75rem 1rem',
              border: 'none',
              borderRadius: '0.5rem',
              backgroundColor: activeTab === 'ai' ? '#10b981' : '#f1f5f9',
              color: activeTab === 'ai' ? 'white' : '#64748b',
              fontWeight: '500',
              whiteSpace: 'nowrap',
              cursor: 'pointer'
            }}
          >
            AI Chat
          </button>
        </div>

        {/* Overview Tab */}
        {(activeTab === 'overview' || (typeof window !== 'undefined' && window.innerWidth > 768)) && (
          <>
            {/* Statistics Cards */}
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-number">{totalParks}</div>
                <div className="stat-label">Parks Visited</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">{totalVisits}</div>
                <div className="stat-label">Total Visits</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">{averageRating}</div>
                <div className="stat-label">Avg Playground Rating</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">{parksData.parks.filter(p => p.hasCafe).length}</div>
                <div className="stat-label">Parks with Cafes</div>
              </div>
            </div>

            {/* Recent Visits */}
            <div className="recent-visits">
              <h3 style={{ marginBottom: '1rem', color: '#1e293b', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <MapPin size={20} color="#10b981" />
                Recent Park Visits
              </h3>
              {parksData.parks.slice(0, 5).map(park => (
                <div key={park.id} className="visit-item">
                  <div className="visit-info">
                    <h4>{park.name}</h4>
                    <p>{park.location} • {park.visitDate}</p>
                    <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem', flexWrap: 'wrap' }}>
                      {park.parkingFree && <span style={{ fontSize: '0.8rem', color: '#10b981' }}>🅿️ Free Parking</span>}
                      {park.hasToilets && <span style={{ fontSize: '0.8rem', color: '#3b82f6' }}>🚻 Toilets</span>}
                      {park.hasCafe && <span style={{ fontSize: '0.8rem', color: '#f59e0b' }}>☕ Cafe</span>}
                    </div>
                  </div>
                  <div className="visit-rating">{park.playgroundRating}/10</div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* Charts Tab */}
        {(activeTab === 'charts' || (typeof window !== 'undefined' && window.innerWidth > 768)) && (
          <div className="charts-grid">
            <div className="chart-card">
              <div className="chart-title">Monthly Park Visits</div>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="visits" fill="#10b981" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="chart-card">
              <div className="chart-title">Parking Availability</div>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={parkingData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {parkingData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="chart-card">
              <div className="chart-title">Amenities Overview</div>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={amenityData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="value" fill="#10b981" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="chart-card">
              <div className="chart-title">Playground Ratings Trend</div>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={parksData.parks.slice().reverse()}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis domain={[0, 10]} />
                  <Tooltip />
                  <Line type="monotone" dataKey="playgroundRating" stroke="#8b5cf6" strokeWidth={3} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* AI Chat Tab */}
        {(activeTab === 'ai' || (typeof window !== 'undefined' && window.innerWidth > 768)) && (
          <div className="card" style={{ maxWidth: '800px', margin: '0 auto' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
              <Sparkles size={24} color="#10b981" />
              <h3 style={{ color: '#1e293b' }}>AI Park Assistant</h3>
            </div>
            
            <div style={{ 
              height: '400px', 
              overflowY: 'auto', 
              marginBottom: '1rem',
              padding: '0.5rem',
              backgroundColor: '#f8fafc',
              borderRadius: '0.5rem',
              border: '1px solid #e2e8f0'
            }}>
              {chatMessages.map((msg, index) => (
                <div key={index} style={{
                  marginBottom: '1rem',
                  textAlign: msg.type === 'user' ? 'right' : 'left'
                }}>
                  <div style={{
                    display: 'inline-block',
                    padding: '0.75rem 1rem',
                    borderRadius: '1rem',
                    backgroundColor: msg.type === 'user' ? '#10b981' : '#e2e8f0',
                    color: msg.type === 'user' ? 'white' : '#1e293b',
                    maxWidth: '80%',
                    wordWrap: 'break-word',
                    fontSize: '0.9rem'
                  }}>
                    {msg.text}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div style={{ textAlign: 'left' }}>
                  <div style={{
                    display: 'inline-block',
                    padding: '0.75rem 1rem',
                    borderRadius: '1rem',
                    backgroundColor: '#e2e8f0',
                    color: '#1e293b'
                  }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <div style={{ width: '16px', height: '16px', borderRadius: '50%', backgroundColor: '#10b981', animation: 'pulse 1.5s infinite' }}></div>
                      AI is thinking...
                    </span>
                  </div>
                </div>
              )}
            </div>
            
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask about parks, playgrounds, or parking..."
                className="form-input"
                style={{ flex: 1 }}
              />
              <button onClick={handleSendMessage} className="btn btn-primary">
                <Send size={16} />
              </button>
            </div>

            {/* Quick Questions */}
            <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid #e2e8f0' }}>
              <p style={{ fontSize: '0.9rem', color: '#64748b', marginBottom: '0.5rem' }}>Quick questions:</p>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                {['Best parks for kids?', 'Free parking?', 'Playground ratings', 'Cafe locations'].map((question, index) => (
                  <button
                    key={index}
                    onClick={() => setInputMessage(question)}
                    style={{
                      padding: '0.5rem 0.75rem',
                      border: '1px solid #e2e8f0',
                      borderRadius: '0.5rem',
                      backgroundColor: 'white',
                      color: '#64748b',
                      fontSize: '0.8rem',
                      cursor: 'pointer',
                      transition: 'all 0.2s'
                    }}
                    onMouseEnter={(e) => e.target.style.backgroundColor = '#f1f5f9'}
                    onMouseLeave={(e) => e.target.style.backgroundColor = 'white'}
                  >
                    {question}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Dashboard 