import React, { useState, useEffect, useRef, createContext } from 'react';
import { Menu, X, User } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

// Context to provide the bounding rect of the header Nirvaha
export const HeaderNirvahaRectContext = createContext<DOMRect | null>(null);

interface HeaderProps {
  onNirvahaClick?: () => void;
  logoSrc?: string;
  logoAlt?: string;
}

const Header: React.FC<HeaderProps> = ({ onNirvahaClick, logoSrc = '/logo.png', logoAlt = 'Nirvaha Logo' }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [nirvahaRect, setNirvahaRect] = useState<DOMRect | null>(null);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const nirvahaRef = useRef<HTMLSpanElement>(null);
  const servicesRef = useRef<HTMLDivElement>(null);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const updateRect = () => {
      if (nirvahaRef.current) {
        const rect = nirvahaRef.current.getBoundingClientRect();
        setNirvahaRect(rect);
        if (rect.width && rect.height) {
          console.log('Header Nirvaha rect:', rect);
        }
      }
    };
    updateRect();
    window.addEventListener('resize', updateRect);
    return () => window.removeEventListener('resize', updateRect);
  }, []);

  // Close services dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (servicesRef.current && !servicesRef.current.contains(event.target as Node)) {
        setIsServicesOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const navItems = [
    { name: 'Services', href: '#services' },
    { name: 'Corporate Plan', href: '/corporate' },
    { name: 'Discussion Rooms', href: '/discussion-rooms' },
    { name: 'Contact', href: '/contact' }
  ];

  const serviceFeatures = [
    { name: 'Zenchat', href: '/zenchat' },
    { name: 'Guided Meditation', href: '/guided-meditation' },
    { name: 'Sound Healing', href: '/sound-healing' },
    { name: 'Marketplace', href: '/marketplace' },
    { name: 'Events', href: '/events' },
    { name: 'Personalized Sessions', href: '/personalized-sessions' }
  ];

  const handleLogoClick = () => {
    if (onNirvahaClick) {
      onNirvahaClick();
    } else {
      navigate('/');
    }
  };

  console.log("Header component rendered with user:", user);

  return (
    <HeaderNirvahaRectContext.Provider value={nirvahaRect}>
      <header className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-slate-900/95 via-emerald-900/95 to-teal-900/95 backdrop-blur-lg shadow-lg border-b border-emerald-500/20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <button
                onClick={handleLogoClick}
                className="focus:outline-none focus:ring-2 focus:ring-emerald-300 focus:ring-opacity-50 rounded-xl transition-all duration-300 hover:scale-105 "
                aria-label="Go to home page"
              >
                <img
                  src={logoSrc}
                  alt={logoAlt}
                  className="h-16 w-16 sm:h-20 sm:w-20 lg:h-24 lg:w-24 object-contain rounded-xl cursor-pointer drop-shadow-lg"
                  decoding="async"
                  loading="eager"
                />
              </button>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              {navItems.map((item) =>
                item.name === 'Services' ? (
                  <div key={item.name} className="relative" ref={servicesRef}>
                    <button
                      className="text-slate-50 hover:text-emerald-300 font-medium text-lg transition-colors duration-300 relative group"
                      onClick={() => setIsServicesOpen(!isServicesOpen)}
                      onMouseEnter={() => setIsServicesOpen(true)}
                    >
                      {item.name}
                      <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-emerald-300 to-cyan-300 transition-all duration-300 group-hover:w-full"></span>
                    </button>
                    <div 
                      className={`absolute left-0 mt-2 w-56 bg-gradient-to-br from-slate-800/95 to-slate-900/95 backdrop-blur-lg rounded-2xl shadow-xl border border-emerald-500/20 transition-all duration-300 z-50 ${
                        isServicesOpen 
                          ? 'opacity-100 pointer-events-auto transform translate-y-0' 
                          : 'opacity-0 pointer-events-none transform -translate-y-2'
                      }`}
                      onMouseEnter={() => setIsServicesOpen(true)}
                      onMouseLeave={() => setIsServicesOpen(false)}
                    >
                      <ul className="py-2">
                        {serviceFeatures.map((feature) => (
                          <li key={feature.name}>
                            <a
                              href={feature.href}
                              className="block px-4 py-3 text-slate-200 hover:bg-gradient-to-r hover:from-emerald-600/20 hover:to-cyan-600/20 hover:text-emerald-300 transition-all duration-300 font-semibold text-lg sm:text-xl rounded-lg mx-2"
                              onClick={() => setIsServicesOpen(false)}
                            >
                              {feature.name}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ) : (
                  <a
                    key={item.name}
                    href={item.href}
                    className="text-slate-50 hover:text-emerald-300 font-medium text-lg transition-colors duration-300 relative group"
                  >
                    {item.name}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-emerald-300 to-cyan-300 transition-all duration-300 group-hover:w-full"></span>
                  </a>
                )
              )}
            </nav>

            {/* CTA Buttons */}
            <div className="hidden lg:flex items-center space-x-4">
              {user ? (
                <>
                  <span className="flex items-center space-x-2 bg-gradient-to-r from-emerald-50/90 to-cyan-100/90 backdrop-blur-sm px-4 py-2 rounded-full font-medium text-slate-700 text-lg border border-emerald-200/50">
                    Hey, {user.name} 
                  </span>
                  
                  <a href="/profile" className="btn-sacred flex items-center gap-2 text-white px-6 py-2 text-lg">
                    <User className="h-5 w-5" /> Profile
                  </a>
                </>
              ) : (
                <a href="/login" className="btn-sacred text-white px-6 py-2 text-lg">
                  Start Journey
                </a>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 rounded-xl text-slate-200 hover:text-emerald-300 transition-colors duration-300 hover:bg-white/10"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="lg:hidden absolute top-full left-0 right-0 bg-gradient-to-br from-slate-900/98 to-emerald-900/98 backdrop-blur-lg shadow-xl border-t border-emerald-500/20">
              <nav className="px-4 py-6 space-y-4">
                {navItems.map((item) =>
                  item.name === 'Services' ? (
                    <div key={item.name} className="space-y-2">
                      <button
                        className="block text-slate-200 hover:text-emerald-300 font-medium text-lg transition-colors duration-300 w-full text-left"
                        onClick={() => setIsServicesOpen(!isServicesOpen)}
                      >
                        {item.name}
                      </button>
                      {isServicesOpen && (
                        <div className="pl-4 space-y-2">
                          {serviceFeatures.map((feature) => (
                            <a
                              key={feature.name}
                              href={feature.href}
                              className="block text-slate-300 hover:text-emerald-300 font-medium text-base transition-colors duration-300"
                              onClick={() => setIsMenuOpen(false)}
                            >
                              {feature.name}
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <a
                      key={item.name}
                      href={item.href}
                      className="block text-slate-200 hover:text-emerald-300 font-medium text-lg transition-colors duration-300"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {item.name}
                    </a>
                  )
                )}
                <div className="pt-4 border-t border-emerald-500/20 space-y-3">
                  {user ? (
                    <a href="/profile" className="w-full btn-sacred text-white py-2 text-lg">
                      Profile
                    </a>
                  ) : (
                    <a href="/login" className="w-full btn-sacred text-white py-2 text-lg">
                      Start Journey
                    </a>
                  )}
                </div>
              </nav>
            </div>
          )}
        </div>
      </header>
    </HeaderNirvahaRectContext.Provider>
  );
};

export default Header;