import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { MapPin, Calendar, Car, Coffee, Star, CheckCircle, TreePine } from 'lucide-react'

const ParkInput = () => {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    name: '',
    location: '',
    visitDate: '',
    parkingFree: false,
    parkingEasy: false,
    hasToilets: false,
    hasCafe: false,
    playgroundRating: 5
  })
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // In a real app, you would save this to a database
    // For now, we'll just show a success message
    setIsSubmitted(true)
    
    // Reset form after 2 seconds and redirect
    setTimeout(() => {
      setIsSubmitted(false)
      navigate('/')
    }, 2000)
  }

  if (isSubmitted) {
    return (
      <div style={{ 
        display: 'flex', 
        flexDirection: 'column', 
        alignItems: 'center', 
        justifyContent: 'center', 
        minHeight: '60vh',
        textAlign: 'center',
        padding: '2rem'
      }}>
        <CheckCircle size={64} color="#10b981" style={{ marginBottom: '1rem' }} />
        <h2 style={{ color: '#10b981', marginBottom: '1rem' }}>Park Visit Added Successfully!</h2>
        <p style={{ color: '#64748b' }}>Redirecting to dashboard...</p>
      </div>
    )
  }

  return (
    <div>
      {/* Header */}
      <div className="page-header">
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
            <TreePine size={32} color="white" />
            <h1>Add New Park Visit</h1>
          </div>
          <p>Record your latest family adventure at a London park</p>
        </div>
      </div>

      <div className="container">
        <div style={{ maxWidth: '600px', margin: '0 auto' }}>
          <div className="card">
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">
                  <MapPin size={16} style={{ marginRight: '0.5rem' }} />
                  Park Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="form-input"
                  placeholder="e.g., Hyde Park, Regent's Park"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">
                  <MapPin size={16} style={{ marginRight: '0.5rem' }} />
                  Location/Area *
                </label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleInputChange}
                  className="form-input"
                  placeholder="e.g., Westminster, Camden, Richmond"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">
                  <Calendar size={16} style={{ marginRight: '0.5rem' }} />
                  Visit Date *
                </label>
                <input
                  type="date"
                  name="visitDate"
                  value={formData.visitDate}
                  onChange={handleInputChange}
                  className="form-input"
                  required
                />
              </div>

              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
                gap: '1rem', 
                marginBottom: '1rem' 
              }}>
                <div className="form-group">
                  <label className="form-label">
                    <Car size={16} style={{ marginRight: '0.5rem' }} />
                    Parking
                  </label>
                  <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem' }}>
                      <input
                        type="checkbox"
                        name="parkingFree"
                        checked={formData.parkingFree}
                        onChange={handleInputChange}
                      />
                      Free
                    </label>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem' }}>
                      <input
                        type="checkbox"
                        name="parkingEasy"
                        checked={formData.parkingEasy}
                        onChange={handleInputChange}
                      />
                      Easy
                    </label>
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">
                    <Coffee size={16} style={{ marginRight: '0.5rem' }} />
                    Amenities
                  </label>
                  <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem' }}>
                      <input
                        type="checkbox"
                        name="hasToilets"
                        checked={formData.hasToilets}
                        onChange={handleInputChange}
                      />
                      Toilets
                    </label>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem' }}>
                      <input
                        type="checkbox"
                        name="hasCafe"
                        checked={formData.hasCafe}
                        onChange={handleInputChange}
                      />
                      Cafe
                    </label>
                  </div>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">
                  <Star size={16} style={{ marginRight: '0.5rem' }} />
                  Playground Rating (1-10) *
                </label>
                <select
                  name="playgroundRating"
                  value={formData.playgroundRating}
                  onChange={handleInputChange}
                  className="form-select"
                  required
                >
                  <option value="1">1 - Poor</option>
                  <option value="2">2 - Below Average</option>
                  <option value="3">3 - Average</option>
                  <option value="4">4 - Above Average</option>
                  <option value="5">5 - Good</option>
                  <option value="6">6 - Very Good</option>
                  <option value="7">7 - Great</option>
                  <option value="8">8 - Excellent</option>
                  <option value="9">9 - Outstanding</option>
                  <option value="10">10 - Perfect</option>
                </select>
              </div>

              <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem', flexDirection: 'column', '@media (min-width: 640px)': { flexDirection: 'row' } }}>
                <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
                  Add Park Visit
                </button>
                <button 
                  type="button" 
                  className="btn btn-secondary"
                  onClick={() => navigate('/')}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>

          {/* Help Text */}
          <div className="card" style={{ marginTop: '2rem', backgroundColor: '#f0fdf4', border: '1px solid #22c55e' }}>
            <h4 style={{ color: '#166534', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Star size={20} color="#22c55e" />
              Tips for Rating Parks
            </h4>
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
              gap: '1rem',
              color: '#166534'
            }}>
              <div>
                <strong>1-3:</strong> Limited equipment, safety concerns, poor maintenance
              </div>
              <div>
                <strong>4-6:</strong> Basic equipment, adequate safety, some maintenance issues
              </div>
              <div>
                <strong>7-8:</strong> Good variety of equipment, safe, well-maintained
              </div>
              <div>
                <strong>9-10:</strong> Excellent equipment variety, very safe, excellent maintenance
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ParkInput 