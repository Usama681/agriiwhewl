import { Link, useLocation } from 'react-router-dom';
import { Menu, Search, X } from 'lucide-react';
import { useState } from 'react';
import BrandLogo from './BrandLogo';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Rent', path: '/rent' },
    { name: 'Buy', path: '/buy' },
    { name: 'Sell', path: '/sell' },
    { name: 'About', path: '/about' },
  ];

  return (
    <>
      <nav className="fixed top-0 w-full z-50 border-b border-outline-variant bg-surface-container-lowest shadow-sm h-16 flex justify-between items-center px-4 md:px-10">
        <div className="flex items-center">
          <button 
            className="md:hidden mr-4 p-1 text-on-surface hover:text-primary transition-colors"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <Menu size={24} />
          </button>
          <Link to="/" className="flex items-center gap-2 group">
            <BrandLogo size={48} className="group-hover:scale-105" />
            <span className="font-headline text-2xl font-bold text-primary tracking-tight">AgriWheel</span>
          </Link>
        </div>

        <div className="hidden md:flex space-x-6">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`font-body text-base transition-colors duration-200 py-5 ${
                location.pathname === link.path 
                  ? 'text-primary font-bold border-b-2 border-primary' 
                  : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        <div className="hidden md:flex items-center space-x-4">
          <div className="relative hidden lg:block">
            <Search className="absolute left-2 top-2 text-on-surface-variant" size={18} />
            <input 
              type="text" 
              placeholder="Search marketplace..." 
              className="pl-8 pr-4 py-1.5 rounded-full border border-outline-variant bg-surface-container-lowest text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
            />
          </div>
          <Link to="/login" className="text-primary font-semibold hover:bg-surface-container-low px-4 py-2 rounded-full transition-all duration-200 hover:scale-105 active:scale-95">
            Login
          </Link>
          <Link to="/register" className="bg-primary-container text-on-primary-container px-4 py-2 rounded-full hover:bg-primary hover:text-on-primary transition-all duration-200 shadow-sm hover:shadow-md hover:scale-105 active:scale-95">
            Register
          </Link>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          <div className="fixed inset-0 bg-black/50" onClick={() => setIsMobileMenuOpen(false)}></div>
          <div className="relative w-64 max-w-sm bg-surface h-full shadow-xl p-4 flex flex-col">
            <div className="flex justify-between items-center mb-6">
              <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-2 group">
                <BrandLogo size={40} className="group-hover:scale-105" />
                <span className="font-headline text-xl font-bold text-primary tracking-tight">AgriWheel</span>
              </Link>
              <button onClick={() => setIsMobileMenuOpen(false)} className="p-1 text-on-surface-variant hover:text-primary">
                <X size={24} />
              </button>
            </div>
            
            <div className="flex flex-col space-y-2 flex-grow">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`px-4 py-3 rounded-full text-sm font-semibold transition-colors ${
                    location.pathname === link.path 
                      ? 'bg-secondary-container text-on-secondary-container' 
                      : 'text-on-surface-variant hover:bg-surface-container-high'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>

            <div className="mt-auto flex flex-col space-y-2 pt-4 border-t border-outline-variant">
              <Link to="/login" onClick={() => setIsMobileMenuOpen(false)} className="w-full text-center text-primary border border-outline-variant py-2 rounded-full font-semibold hover:bg-surface-container-low transition-all duration-200 hover:scale-105 active:scale-95">
                Login
              </Link>
              <Link to="/register" onClick={() => setIsMobileMenuOpen(false)} className="w-full text-center bg-primary-container text-on-primary-container py-2 rounded-full font-semibold shadow-sm hover:bg-primary hover:text-on-primary transition-all duration-200 hover:shadow-md hover:scale-105 active:scale-95">
                Register
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
