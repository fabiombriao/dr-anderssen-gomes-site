import React, { useState, useEffect } from 'react';
import { Eye, Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'O Especialista', href: '#sobre' },
    { name: 'Histórias', href: '#depoimentos' },
    { name: 'Método Visão Livre', href: '#metodo' },
    { name: 'Tecnologia', href: '#tecnologia' },
    { name: 'Sua Jornada', href: '#jornada' },
  ];

  return (
    <header
      className={`fixed w-full z-50 transition-all duration-300 ${isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100 py-3 text-primary'
          : 'bg-gradient-to-b from-black/60 to-transparent py-6 text-white'
        }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2">
          <Eye className={`w-8 h-8 ${isScrolled ? 'text-primary' : 'text-accent-gold'}`} />
          <div>
            <h1 className={`font-serif text-2xl font-bold tracking-tight leading-none ${isScrolled ? 'text-primary' : 'text-white drop-shadow-md'}`}>
              Dr. Anderssen Gomes
            </h1>
            <p className={`text-[10px] uppercase tracking-[0.2em] font-medium ml-1 ${isScrolled ? 'text-gray-500' : 'text-gray-200 drop-shadow-sm'}`}>
              Oftalmologia Premium
            </p>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={isHome ? link.href : `/${link.href}`}
              className={`text-sm font-medium transition-colors ${isScrolled
                  ? 'text-gray-600 hover:text-primary'
                  : 'text-white/90 hover:text-white drop-shadow-md hover:drop-shadow-lg'
                }`}
            >
              {link.name}
            </a>
          ))}
        </nav>

        <a
          href="#contato"
          className="hidden md:inline-flex items-center justify-center px-6 py-2.5 bg-accent-gold hover:bg-[#b8962e] text-white text-sm font-semibold rounded-full transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
        >
          Agendar Avaliação
        </a>

        {/* Mobile Toggle */}
        <button
          className={`md:hidden ${isScrolled ? 'text-primary' : 'text-white'}`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={32} /> : <Menu size={32} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white border-b border-gray-100 shadow-xl py-4 px-6 flex flex-col gap-4 animate-in slide-in-from-top-5">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={isHome ? link.href : `/${link.href}`}
              className="text-base font-medium text-gray-800 hover:text-accent-gold py-2 border-b border-gray-50"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <a
            href="#contato"
            className="w-full text-center px-6 py-3 bg-accent-gold text-white font-semibold rounded-lg mt-2"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Agendar Avaliação
          </a>
        </div>
      )}
    </header>
  );
};

export default Header;