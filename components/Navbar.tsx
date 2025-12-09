import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from './Button';

const Logo = () => (
  <svg viewBox="0 0 120 100" className="h-10 w-auto transition-transform duration-300 group-hover:scale-105" xmlns="http://www.w3.org/2000/svg">
    <path d="M60 25 L82 60 H38 L60 25Z" fill="white" />
    <path d="M60 25 L75 50 L45 50 Z" fill="#E5E7EB" fillOpacity="0.3" />
    <path
      fill="#0071E3"
      d="M10 20 L38 90 L60 45 L82 90 L110 20 L90 20 L75 60 L60 30 L45 60 L30 20 H10Z"
    />
  </svg>
);

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Services', path: '/services' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'Contact', path: '/contact' },
  ];

  const headerClass = `fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out ${isScrolled || mobileMenuOpen
      ? 'bg-brand-black border-b border-white/10 py-3 shadow-lg'
      : 'bg-brand-black py-6'
    }`;

  return (
    <>
      <header className={headerClass}>
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 flex justify-between items-center">
          {/* Logo Area */}
          <Link to="/" className="flex items-center gap-3 group">
            <Logo />
            <div className="flex flex-col justify-center">
              <span className="font-heading text-lg leading-none font-bold tracking-tight text-white">WEST HILLS</span>
              <span className="text-[9px] uppercase tracking-[0.25em] text-gray-400 group-hover:text-brand-blue transition-colors mt-0.5 font-medium">Property Service</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-10">
            <Link to="/" className={`text-xs font-semibold tracking-widest uppercase transition-all duration-300 hover:text-brand-blue ${location.pathname === '/' ? 'text-brand-blue' : 'text-white'}`}>
              Home
            </Link>
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-xs font-semibold tracking-widest uppercase transition-all duration-300 hover:text-brand-blue ${location.pathname === link.path ? 'text-brand-blue' : 'text-gray-300'
                  }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-6">
            <a href="tel:+12505550199" className="text-white hover:text-brand-blue transition-colors">
              <Phone size={18} />
            </a>
            <Button variant="primary" size="sm" className="rounded-full px-6">
              Client Login
            </Button>
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden p-2 text-white hover:text-brand-blue transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 bg-brand-black z-40 flex flex-col pt-28 px-8 gap-8 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${mobileMenuOpen ? 'translate-y-0' : '-translate-y-full'}`}>
        {/* Background Decoration */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-blue/10 blur-[100px] pointer-events-none" />

        <nav className="flex flex-col gap-6 relative z-10">
          <Link to="/" className="text-3xl font-heading font-bold text-white hover:text-brand-blue transition-colors">Home</Link>
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-3xl font-heading font-bold transition-colors ${location.pathname === link.path ? 'text-brand-blue' : 'text-gray-400 hover:text-white'
                }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>
        <div className="h-px bg-white/10 w-full" />
        <div className="flex flex-col gap-6">
          <Button variant="outline" className="w-full justify-between text-white border-white/20 hover:bg-white/10 rounded-lg h-14">
            <span>Client Portal</span>
            <span className="text-brand-blue">→</span>
          </Button>
          <a href="tel:+12505550199" className="text-xl text-white font-medium flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-brand-blue flex items-center justify-center">
              <Phone size={20} className="text-white" />
            </div>
            (250) 555-0199
          </a>
        </div>
      </div>
    </>
  );
};