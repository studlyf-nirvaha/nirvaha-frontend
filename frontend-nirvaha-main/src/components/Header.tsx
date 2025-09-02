import React, { useState, useEffect, useRef, createContext } from 'react';
import { Menu, X, User } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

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
    { name: 'Home', href: '/' },
    { name: 'Services', href: '#services' },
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
  console.log("Header component rendered with user:", user);

  return (
    <HeaderNirvahaRectContext.Provider value={nirvahaRect}>
      <header className="fixed top-0 left-0 right-0 z-50 bg-[rgb(12,35,39)] shadow-lg">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <img
                src={logoSrc}
                alt={logoAlt}
                className="h-24 w-24 sm:h-18 sm:w-24 lg:h-32 lg:w-32 object-contain rounded-md"
                decoding="async"
                loading="eager"
              />
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              {navItems.map((item) =>
                item.name === 'Services' ? (
                  <div key={item.name} className="relative" ref={servicesRef}>
                    <button
                      className="text-slate-50 hover:text-cyan-200 font-medium text-lg transition-colors duration-200 relative group"
                      onClick={() => setIsServicesOpen(!isServicesOpen)}
                      onMouseEnter={() => setIsServicesOpen(true)}
                    >
                      {item.name}
                      <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-cyan-200 transition-all duration-200 group-hover:w-full"></span>
                    </button>
                    <div 
                      className={`absolute left-0 mt-2 w-56 bg-slate-800 rounded-xl shadow-lg transition-all duration-200 z-50 ${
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
                              className="block px-4 py-2 text-slate-200 hover:bg-slate-700 hover:text-cyan-300 transition-colors font-semibold text-lg sm:text-xl"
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
                    className="text-slate-50 hover:text-cyan-200 font-medium text-lg transition-colors duration-200 relative group"
                  >
                    {item.name}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-cyan-200 transition-all duration-200 group-hover:w-full"></span>
                  </a>
                )
              )}
            </nav>

            {/* CTA Buttons */}
            <div className="hidden lg:flex items-center space-x-4">
              {user ? (
                <>
                  <span className="flex items-center space-x-2 bg-gradient-to-r from-emerald-50 to-cyan-100 px-4 py-2 rounded-full font-medium text-slate-700 text-lg">
                    Hey, {user.name} 
                  </span>
                  
                  <a href="/profile" className="flex items-center gap-2 bg-gradient-to-r from-emerald-400 via-teal-500 to-cyan-600 text-white px-6 py-2 rounded-full font-medium text-lg hover:shadow-lg transform hover:scale-105 transition-all duration-200">
                    <User className="h-5 w-5" /> Profile
                  </a>
                </>
              ) : (
                <a href="/login" className="bg-gradient-to-r from-emerald-400 via-teal-500 to-cyan-600 text-white px-6 py-2 rounded-full font-medium text-lg hover:shadow-lg transform hover:scale-105 transition-all duration-200">
                  Start Journey
                </a>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 rounded-md text-slate-200 hover:text-cyan-200 transition-colors"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="lg:hidden absolute top-full left-0 right-0 bg-[rgb(12,35,39)] shadow-lg">
              <nav className="px-4 py-6 space-y-4">
                {navItems.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    className="block text-slate-200 hover:text-cyan-300 font-medium text-lg transition-colors duration-200"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.name}
                  </a>
                ))}
                <div className="pt-4 border-t border-slate-700 space-y-3">
                  {user ? (
                    <a href="/profile" className="w-full bg-gradient-to-r from-emerald-400 via-teal-500 to-cyan-600 text-white py-2 rounded-full font-medium text-lg">
                      Profile
                    </a>
                  ) : (
                    <a href="/login" className="w-full bg-gradient-to-r from-emerald-400 via-teal-500 to-cyan-600 text-white py-2 rounded-full font-medium text-lg">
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