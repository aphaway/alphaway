import { useState } from 'react'
import { useLocation } from 'react-router-dom'

import logoImage from '../assets/alphaway.png'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const location = useLocation()

  const navItems = [
    { name: 'Home', href: '/' },
    { name: 'Services', href: '/services' },
    { name: 'Portfolio', href: '/portfolio' },
    { name: 'Contact', href: '/contact' },
  ]

  // Function to check if a nav item is active
  const isActive = (href) => {
    if (href === '/' && location.pathname === '/') return true
    if (href !== '/' && location.pathname === href) return true
    return false
  }

  return (
    <nav className="fixed w-full z-50 transition-all duration-500">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex justify-center items-center h-16">
          {/* Desktop Menu - Centered Pill with Logo */}
          <div className="hidden md:flex items-center">
            <div className="flex items-center bg-white/90 backdrop-blur-xl rounded-full px-3 py-2 shadow-lg border border-gray-200/50">
              {/* Logo inside pill */}
              <a
                href="/"
                className="flex items-center gap-2 mr-4 px-2"
              >
                <img 
                  src={logoImage} 
                  alt="Alphaway Media" 
                  className="h-4 w-auto"
                />
              </a>

              {/* Navigation Items */}
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className={`px-4 py-2 text-[14px] font-medium transition-colors rounded-full ${
                    isActive(item.href)
                      ? 'bg-gradient-to-r from-primary to-accent text-white'
                      : 'text-gray-700 hover:text-secondary hover:bg-gray-50'
                  }`}
                >
                  {item.name}
                </a>
              ))}
            </div>
          </div>

          {/* Mobile - Logo on left, menu button on right */}
          <div className="md:hidden flex justify-between items-center w-full">
            <a
              href="/"
              className="flex items-center gap-2"
            >
              <img 
                src={logoImage} 
                alt="Alphaway Media" 
                className="h-5 w-auto"
              />
            </a>

            {/* Mobile Menu Button */}
            <button
              className="p-2 hover:bg-white/20 rounded-lg transition-colors"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
            >
              <svg className="w-6 h-6 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-xl border-t border-gray-200/50 shadow-lg">
          <div className="px-6 py-4 space-y-1">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className={`block px-4 py-3 text-[15px] font-medium rounded-lg transition-colors ${
                  isActive(item.href)
                    ? 'bg-gradient-to-r from-primary to-accent text-white'
                    : 'text-gray-700 hover:text-secondary hover:bg-gray-50'
                }`}
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar
