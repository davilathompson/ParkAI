import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Home, Plus, TreePine, Menu, X } from 'lucide-react'

const Navigation = () => {
  const location = useLocation()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  return (
    <nav style={{
      background: 'white',
      boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
      padding: '1rem 0',
      marginBottom: '2rem',
      position: 'sticky',
      top: 0,
      zIndex: 1000
    }}>
      <div className="container">
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}>
            <TreePine size={32} color="#10b981" />
            <span style={{
              fontSize: '1.5rem',
              fontWeight: '700',
              color: '#1e293b'
            }}>
              ParkAI
            </span>
            <span style={{
              fontSize: '0.9rem',
              color: '#64748b',
              marginLeft: '0.5rem',
              fontWeight: '500'
            }}>
              Family Edition
            </span>
          </div>
          
          {/* Desktop Navigation */}
          <div style={{
            display: 'flex',
            gap: '1rem',
            '@media (max-width: 768px)': {
              display: 'none'
            }
          }}>
            <Link
              to="/"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.5rem 1rem',
                borderRadius: '0.5rem',
                textDecoration: 'none',
                color: location.pathname === '/' ? 'white' : '#64748b',
                backgroundColor: location.pathname === '/' ? '#10b981' : 'transparent',
                fontWeight: '500',
                transition: 'all 0.2s'
              }}
            >
              <Home size={20} />
              <span style={{ '@media (max-width: 640px)': { display: 'none' } }}>Dashboard</span>
            </Link>
            
            <Link
              to="/add-park"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.5rem 1rem',
                borderRadius: '0.5rem',
                textDecoration: 'none',
                color: location.pathname === '/add-park' ? 'white' : '#64748b',
                backgroundColor: location.pathname === '/add-park' ? '#10b981' : 'transparent',
                fontWeight: '500',
                transition: 'all 0.2s'
              }}
            >
              <Plus size={20} />
              <span style={{ '@media (max-width: 640px)': { display: 'none' } }}>Add Park</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMobileMenu}
            style={{
              display: 'none',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '0.5rem',
              '@media (max-width: 768px)': {
                display: 'block'
              }
            }}
          >
            {isMobileMenuOpen ? <X size={24} color="#64748b" /> : <Menu size={24} color="#64748b" />}
          </button>
        </div>

        {/* Mobile Navigation Menu */}
        {isMobileMenuOpen && (
          <div style={{
            display: 'none',
            '@media (max-width: 768px)': {
              display: 'block',
              marginTop: '1rem',
              paddingTop: '1rem',
              borderTop: '1px solid #e2e8f0'
            }
          }}>
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '0.5rem'
            }}>
              <Link
                to="/"
                onClick={() => setIsMobileMenuOpen(false)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.75rem 1rem',
                  borderRadius: '0.5rem',
                  textDecoration: 'none',
                  color: location.pathname === '/' ? 'white' : '#64748b',
                  backgroundColor: location.pathname === '/' ? '#10b981' : '#f8fafc',
                  fontWeight: '500',
                  transition: 'all 0.2s'
                }}
              >
                <Home size={20} />
                Dashboard
              </Link>
              
              <Link
                to="/add-park"
                onClick={() => setIsMobileMenuOpen(false)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.75rem 1rem',
                  borderRadius: '0.5rem',
                  textDecoration: 'none',
                  color: location.pathname === '/add-park' ? 'white' : '#64748b',
                  backgroundColor: location.pathname === '/add-park' ? '#10b981' : '#f8fafc',
                  fontWeight: '500',
                  transition: 'all 0.2s'
                }}
              >
                <Plus size={20} />
                Add Park Visit
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navigation 