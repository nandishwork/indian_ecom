import React, { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ShoppingBag, Heart, User, Menu, X, Search } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const { cartCount, setIsCartOpen } = useCart();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Shop', path: '/shop' },
    { name: 'About', path: '/about' },
  ];

  const handleNavLinkClick = () => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setIsMobileMenuOpen(false);
  };

  return (
    <nav 
      className={`fixed top-0 w-full z-50 transition-all duration-500 bg-cream ${
        isScrolled ? 'py-3 shadow-lg border-b border-gold/10' : 'py-5 shadow-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Left Side: Navigation Links (Desktop) */}
          <div className="hidden md:flex items-center space-x-8 flex-1">
            {navLinks.map((link) => (
              <NavLink 
                key={link.name} 
                to={link.path} 
                className={({ isActive }) => 
                  `nav-link text-brandBlack ${isActive ? 'text-crimson font-bold' : ''}`
                }
                onClick={handleNavLinkClick}
              >
                {link.name}
              </NavLink>
            ))}
          </div>

          {/* Left Side: Mobile Menu Button */}
          <div className="md:hidden flex items-center flex-1">
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="icon-button text-brandBlack"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Center: Logo */}
          <div className="flex-shrink-0 flex items-center justify-center">
            <Link to="/" onClick={handleNavLinkClick}>
              <h1 className="text-4xl md:text-5xl font-playfair font-black tracking-widest cursor-pointer select-none text-crimson">
                Gajraa
              </h1>
            </Link>
          </div>

          {/* Right Side: Icons */}
          <div className="flex items-center justify-end space-x-2 md:space-x-4 flex-1 text-brandBlack">
            <button className="icon-button hidden sm:flex">
              <Search size={20} />
            </button>
            <button className="icon-button">
              <Heart size={20} />
            </button>
            <button 
              onClick={() => setIsCartOpen(true)}
              className="icon-button relative"
            >
              <ShoppingBag size={20} />
              <span className="absolute top-1 right-1 bg-crimson text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-poppins">
                {cartCount}
              </span>
            </button>
            <Link to="/account" className="icon-button">
              <User size={20} />
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div 
        className={`md:hidden absolute top-full left-0 w-full bg-cream transition-all duration-300 ease-in-out border-b border-gold/20 shadow-lg ${
          isMobileMenuOpen ? 'max-h-64 opacity-100 visible' : 'max-h-0 opacity-0 invisible overflow-hidden'
        }`}
      >
        <div className="px-4 pt-2 pb-6 space-y-2">
          {navLinks.map((link) => (
            <NavLink 
              key={link.name} 
              to={link.path}
              className={({ isActive }) => 
                `block px-3 py-4 text-base font-medium text-brandBlack hover:text-crimson hover:bg-gold/5 rounded-lg transition-colors border-l-4 border-transparent hover:border-crimson ${isActive ? 'bg-gold/10 border-crimson text-crimson' : ''}`
              }
              onClick={handleNavLinkClick}
            >
              {link.name}
            </NavLink>
          ))}
          <div className="pt-4 flex justify-between px-3 text-brandBlack">
            <button className="icon-button"><Search size={20}/></button>
            <button className="icon-button"><Heart size={20}/></button>
            <button className="icon-button"><User size={20}/></button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
