import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, BarChart2 } from 'lucide-react';

export const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Serviços', path: '/servicos' },
    { name: 'Contabilidade', path: '/contabilidade' },
    { name: 'Financeiro', path: '/financeiro' },
    { name: 'Tributário', path: '/tributario' },
    { name: 'Sobre', path: '/sobre' },
    { name: 'Contato', path: '/contato' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="bg-corporate text-white p-2 rounded-lg group-hover:bg-growth transition-colors duration-300">
              <BarChart2 size={24} />
            </div>
            <span className={`font-display font-bold text-2xl tracking-tight ${scrolled ? 'text-corporate' : 'text-corporate'}`}>
              Fincon<span className="text-growth font-light">Consultoria</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-semibold transition-colors duration-200 ${
                  isActive(link.path) ? 'text-growth' : 'text-gray-600 hover:text-corporate'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link 
              to="/simulacao" 
              className="bg-growth hover:bg-growth-dark text-white px-5 py-2.5 rounded-lg font-semibold text-sm transition-all transform hover:scale-105 shadow-lg shadow-growth/30 flex items-center gap-2"
            >
              Simular Economia
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setIsOpen(!isOpen)} 
            className="lg:hidden text-gray-700 hover:text-corporate focus:outline-none"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <div className={`lg:hidden absolute top-full left-0 w-full bg-white shadow-lg transition-all duration-300 ease-in-out transform ${isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-5 pointer-events-none'}`}>
        <div className="flex flex-col p-4 space-y-4">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-base font-medium px-4 py-2 rounded-md ${
                isActive(link.path) ? 'bg-corporate-light text-corporate' : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <Link 
            to="/simulacao" 
            className="bg-growth text-white text-center py-3 rounded-lg font-bold shadow-md mx-4"
          >
            Simular Economia Agora
          </Link>
        </div>
      </div>
    </header>
  );
};
