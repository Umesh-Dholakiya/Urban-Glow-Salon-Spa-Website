import React, { useState, useEffect } from 'react';
import { Menu, X, Sparkles, ChevronDown } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Pricing', path: '/pricing' },
    { name: 'Contact', path: '/contact' }
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
      isScrolled || !isHome ? 'bg-white/95 backdrop-blur-md shadow-lg py-3' : 'bg-transparent py-6'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 cursor-pointer group">
          <div className="w-12 h-12 rounded-full bg-amber-600 flex items-center justify-center shadow-lg group-hover:rotate-12 transition-all"><Sparkles className="w-6 h-6 text-white" /></div>
          <div className="flex flex-col">
            <span className={`text-xl font-bold tracking-tighter ${isScrolled || !isHome ? 'text-gray-900' : 'text-white'}`}>Urban Glow</span>
            <span className={`text-[10px] tracking-[0.3em] uppercase ${isScrolled || !isHome ? 'text-amber-600' : 'text-white/70'}`}>Salon & Spa</span>
          </div>
        </Link>

        <div className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => (
            <Link 
              key={link.path} 
              to={link.path} 
              className={`text-xs uppercase tracking-[0.2em] font-bold transition-all hover:text-amber-500 ${location.pathname === link.path ? 'text-amber-600' : (isScrolled || !isHome ? 'text-gray-700' : 'text-white/90')}`}
            >
              {link.name}
            </Link>
          ))}
          <Link to="/contact" className="px-8 py-3 bg-amber-600 text-white rounded-full text-xs font-bold uppercase tracking-widest hover:bg-amber-700 transition-all shadow-[0_10px_20px_rgba(217,119,6,0.3)] transform hover:scale-105">Book Now</Link>
        </div>

        <button className="lg:hidden p-2 text-amber-600" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className={`w-7 h-7 ${isScrolled || !isHome ? 'text-gray-900' : 'text-white'}`} />}
        </button>
      </div>

      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-white shadow-2xl border-t p-8 space-y-6 flex flex-col items-center animate-fade-in">
          {navLinks.map((link) => (
            <Link 
              key={link.path} 
              to={link.path} 
              onClick={() => setIsMobileMenuOpen(false)}
              className={`text-xl font-light uppercase tracking-widest hover:text-amber-600 ${location.pathname === link.path ? 'text-amber-600' : 'text-gray-800'}`}
            >
              {link.name}
            </Link>
          ))}
          <Link to="/contact" onClick={() => setIsMobileMenuOpen(false)} className="w-full py-5 bg-amber-600 text-white rounded-2xl font-bold uppercase tracking-widest text-center">Book Appointment</Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
