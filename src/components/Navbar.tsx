import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Hotel, User, LogOut, Menu, X } from 'lucide-react';

export default function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <nav className="bg-[#0A192F] text-white border-b border-[#C5A059]/30 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <Link to="/" className="flex items-center space-x-2 group">
            <Hotel className="h-8 w-8 text-[#C5A059] group-hover:scale-110 transition-transform" />
            <span className="text-2xl font-serif tracking-widest uppercase text-[#C5A059]">BAID HOTEL</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="hover:text-[#C5A059] transition-colors uppercase text-sm tracking-widest">Home</Link>
            <Link to="/rooms" className="hover:text-[#C5A059] transition-colors uppercase text-sm tracking-widest">Rooms</Link>
            <Link to="/about" className="hover:text-[#C5A059] transition-colors uppercase text-sm tracking-widest">About</Link>
            <Link to="/contact" className="hover:text-[#C5A059] transition-colors uppercase text-sm tracking-widest">Contact</Link>
            {user?.role === 'admin' && (
              <Link to="/admin" className="text-[#C5A059] border border-[#C5A059] px-4 py-1 rounded-sm hover:bg-[#C5A059] hover:text-[#0A192F] transition-all uppercase text-xs font-bold tracking-widest">Admin</Link>
            )}
            {token ? (
              <Link to="/profile" className="flex items-center space-x-2 hover:text-[#C5A059] transition-colors uppercase text-sm tracking-widest">
                <User className="h-4 w-4" />
                <span>My Profile</span>
              </Link>
            ) : (
              <div className="flex items-center space-x-4">
                <Link to="/login" className="hover:text-[#C5A059] transition-colors uppercase text-sm tracking-widest">Login</Link>
                <Link to="/register" className="bg-[#C5A059] px-6 py-2 rounded-sm text-[#0A192F] font-bold hover:bg-[#D4B475] transition-colors uppercase text-xs tracking-widest">Register</Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-[#C5A059]">
              {isMenuOpen ? <X className="h-8 w-8" /> : <Menu className="h-8 w-8" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isMenuOpen && (
        <div className="md:hidden bg-[#0A192F] border-t border-[#C5A059]/20 p-4 space-y-4 animate-in slide-in-from-top duration-300">
          <Link to="/" onClick={() => setIsMenuOpen(false)} className="block hover:text-[#C5A059] transition-colors uppercase text-sm tracking-widest">Home</Link>
          <Link to="/rooms" onClick={() => setIsMenuOpen(false)} className="block hover:text-[#C5A059] transition-colors uppercase text-sm tracking-widest">Rooms</Link>
          <Link to="/about" onClick={() => setIsMenuOpen(false)} className="block hover:text-[#C5A059] transition-colors uppercase text-sm tracking-widest">About</Link>
          <Link to="/contact" onClick={() => setIsMenuOpen(false)} className="block hover:text-[#C5A059] transition-colors uppercase text-sm tracking-widest">Contact</Link>
          {token ? (
            <Link to="/profile" onClick={() => setIsMenuOpen(false)} className="block hover:text-[#C5A059] transition-colors uppercase text-sm tracking-widest">My Profile</Link>
          ) : (
            <>
              <Link to="/login" onClick={() => setIsMenuOpen(false)} className="block hover:text-[#C5A059] transition-colors uppercase text-sm tracking-widest">Login</Link>
              <Link to="/register" onClick={() => setIsMenuOpen(false)} className="block bg-[#C5A059] px-4 py-2 rounded-sm text-[#0A192F] font-bold text-center uppercase text-xs tracking-widest">Register</Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}
