import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

// ----------------------------------------------------------------------
// INSTRUCTIONS:
// To use your exact logo image:
// 1. Upload your logo to a hosting site or add it to your assets.
// 2. Paste the URL inside the quotes below.
// e.g. const LOGO_URL = "https://example.com/my-logo.png";
// ----------------------------------------------------------------------
const LOGO_URL = "https://milestonecounseling.com/download/123321___741900/Milestone-Logo-smaller.png"; 

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>, id: string) => {
    e.preventDefault();
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setIsMenuOpen(false); // Close mobile menu if open
  };

  return (
    <nav className="fixed w-full z-50 bg-primary-600/95 backdrop-blur-md border-b border-primary-700 transition-all duration-300 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-24">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-3 cursor-pointer group" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            {LOGO_URL ? (
              // Removed brightness-0 invert to show original logo colors
              <img src={LOGO_URL} alt="Milestone Logo" className="h-20 w-auto object-contain filter drop-shadow-sm" />
            ) : (
              /* Fallback SVG if no image is provided */
              <div className="h-12 w-12 text-white relative overflow-hidden">
                <svg viewBox="0 0 100 100" fill="none" className="w-full h-full transform group-hover:scale-105 transition-transform duration-500">
                  {/* Mountain Mask */}
                  <defs>
                    <clipPath id="mountain-clip">
                       <path d="M50 15 L90 85 H10 Z" />
                    </clipPath>
                  </defs>
                  
                  {/* Striped Pattern inside Mountain */}
                  <g clipPath="url(#mountain-clip)">
                    <rect x="0" y="0" width="100" height="100" fill="white" />
                    {/* Blue Stripes - now using primary-600 since bg is white */}
                    <path d="M-20 90 L120 90" stroke="currentColor" strokeWidth="5" className="text-primary-600"/>
                    <path d="M-20 80 L120 80" stroke="currentColor" strokeWidth="5" className="text-primary-600"/>
                    <path d="M-20 70 L120 70" stroke="currentColor" strokeWidth="5" className="text-primary-600"/>
                    <path d="M-20 60 L120 60" stroke="currentColor" strokeWidth="5" className="text-primary-600"/>
                    <path d="M-20 50 L120 50" stroke="currentColor" strokeWidth="5" className="text-primary-600"/>
                    <path d="M-20 40 L120 40" stroke="currentColor" strokeWidth="5" className="text-primary-600"/>
                    <path d="M-20 30 L120 30" stroke="currentColor" strokeWidth="5" className="text-primary-600"/>
                  </g>

                  {/* Flag on Left Peak - Adjusted position */}
                  <path d="M35 45 L35 25" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
                  <path d="M35 25 L55 32 L35 39 Z" fill="currentColor" />
                </svg>
              </div>
            )}
            
            {/* Only show text if we are using the fallback SVG (no LOGO_URL) */}
            {!LOGO_URL && (
              <div className="flex flex-col leading-tight">
                <span className="font-sans text-lg font-bold text-white tracking-wide group-hover:text-primary-100 transition-colors">
                  Milestone
                </span>
                <span className="font-sans text-xs font-medium text-primary-100 uppercase tracking-wider">
                  Host Home Services
                </span>
              </div>
            )}
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#" onClick={(e) => handleScroll(e, 'top')} className="text-white/90 hover:text-white font-medium transition-colors relative group">
              Home
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-white transition-all group-hover:w-full"></span>
            </a>
            <a href="#how-it-works" onClick={(e) => handleScroll(e, 'how-it-works')} className="text-white/90 hover:text-white font-medium transition-colors relative group">
              How it works
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-white transition-all group-hover:w-full"></span>
            </a>
            <a href="#faq" onClick={(e) => handleScroll(e, 'faq')} className="text-white/90 hover:text-white font-medium transition-colors relative group">
              FAQ
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-white transition-all group-hover:w-full"></span>
            </a>
            <button 
              onClick={(e) => handleScroll(e, 'application-form')}
              className="bg-white text-primary-600 px-6 py-2.5 rounded-lg text-sm font-bold hover:bg-primary-50 transition-all shadow-lg hover:shadow-white/20 transform hover:-translate-y-0.5 active:translate-y-0"
            >
              Apply Now
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-white hover:text-primary-100 p-2 hover:bg-white/10 rounded-md transition-colors"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 absolute w-full shadow-xl animate-fade-in">
          <div className="px-4 pt-2 pb-6 space-y-2">
            <a href="#" onClick={(e) => handleScroll(e, 'top')} className="block px-3 py-3 rounded-md text-base font-medium text-slate-700 hover:text-primary-600 hover:bg-primary-50 transition-colors">Home</a>
            <a href="#how-it-works" onClick={(e) => handleScroll(e, 'how-it-works')} className="block px-3 py-3 rounded-md text-base font-medium text-slate-700 hover:text-primary-600 hover:bg-primary-50 transition-colors">How it works</a>
            <a href="#faq" onClick={(e) => handleScroll(e, 'faq')} className="block px-3 py-3 rounded-md text-base font-medium text-slate-700 hover:text-primary-600 hover:bg-primary-50 transition-colors">FAQ</a>
            <div className="pt-4">
              <button 
                onClick={(e) => handleScroll(e, 'application-form')}
                className="w-full bg-primary-600 text-white px-5 py-3 rounded-lg text-base font-medium hover:bg-primary-700 shadow-md transition-colors"
              >
                Apply Now
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;