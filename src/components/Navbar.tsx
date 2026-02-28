import React from 'react';
import { Link } from 'react-router-dom';
import { Globe } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-black/50 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-8">
          {/* Global AI Logo */}
          <div className="flex items-center gap-2">
            <Globe className="w-6 h-6 text-google-blue" />
            <span className="font-display font-bold text-xl tracking-tight">Global AI</span>
          </div>
          
          <div className="w-px h-6 bg-white/20 hidden sm:block"></div>
          
          {/* GDG Logo */}
          <div className="flex items-center gap-1.5 hidden sm:flex">
            <span className="font-display font-bold text-xl tracking-tight">
              <span className="text-google-blue">G</span>
              <span className="text-google-red">D</span>
              <span className="text-google-yellow">G</span>
              <span className="text-white ml-1.5">Yola</span>
            </span>
          </div>
        </Link>
        
        <div className="flex items-center gap-4">
          <Link to="/about" className="text-sm font-medium hover:text-white text-zinc-400 transition-colors hidden md:block">
            About
          </Link>
          <Link to="/gallery" className="text-sm font-medium hover:text-white text-zinc-400 transition-colors hidden md:block">
            Gallery
          </Link>
          <button className="px-5 py-2.5 rounded-full bg-white/10 text-white text-sm font-medium hover:bg-white/20 transition-colors border border-white/10">
            Get Involved
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
