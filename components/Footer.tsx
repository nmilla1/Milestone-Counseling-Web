import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Phone, Mail, ArrowRight } from 'lucide-react';

// ----------------------------------------------------------------------
// Paste your logo URL here as well to update the footer
// ----------------------------------------------------------------------
const LOGO_URL = "https://milestonecounseling.com/download/123321___741900/Milestone-Logo-smaller.png"; 

const Footer: React.FC = () => {
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <footer className="bg-slate-900 text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          {/* Brand */}
          <div className="col-span-1">
            <div className="flex items-center gap-3 mb-6">
              {LOGO_URL ? (
                 <img src={LOGO_URL} alt="Milestone Logo" className="h-24 w-auto object-contain" />
              ) : (
                <div className="flex flex-col leading-tight">
                  <span className="font-sans text-lg font-bold text-white tracking-wide">
                    Milestone
                  </span>
                  <span className="font-sans text-xs font-medium text-primary-400 uppercase tracking-wider">
                    Host Home Services
                  </span>
                </div>
              )}
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Compassionate guidance for every step of your journey. We are dedicated to helping you reach your personal milestones with heart-centered care.
            </p>
            <div className="flex space-x-4">
              <span className="text-slate-600 cursor-default"><Facebook className="h-5 w-5" /></span>
              <span className="text-slate-600 cursor-default"><Twitter className="h-5 w-5" /></span>
              <span className="text-slate-600 cursor-default"><Instagram className="h-5 w-5" /></span>
              <span className="text-slate-600 cursor-default"><Linkedin className="h-5 w-5" /></span>
            </div>
          </div>

          {/* Quick Links (Only functioning links) */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-white">Quick Links</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li>
                <a href="#" onClick={(e) => handleScroll(e, 'top')} className="hover:text-primary-400 transition-colors flex items-center gap-2">
                  <span className="h-1 w-1 bg-primary-500 rounded-full"></span>Home
                </a>
              </li>
              <li>
                <a href="#mission" onClick={(e) => handleScroll(e, 'mission')} className="hover:text-primary-400 transition-colors flex items-center gap-2">
                  <span className="h-1 w-1 bg-primary-500 rounded-full"></span>Our Mission
                </a>
              </li>
              <li>
                <a href="#benefits" onClick={(e) => handleScroll(e, 'benefits')} className="hover:text-primary-400 transition-colors flex items-center gap-2">
                  <span className="h-1 w-1 bg-primary-500 rounded-full"></span>Provider Benefits
                </a>
              </li>
              <li>
                <a href="#application-form" onClick={(e) => handleScroll(e, 'application-form')} className="hover:text-primary-400 transition-colors flex items-center gap-2">
                  <span className="h-1 w-1 bg-primary-500 rounded-full"></span>Apply Now
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Us (Replaces Newsletter) */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-white">Contact Us</h4>
            <p className="text-slate-400 text-sm mb-6">
              Have questions about becoming a provider? Reach out to our team directly.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-slate-300">
                <div className="bg-slate-800 p-2 rounded-lg">
                  <Phone className="h-6 w-6 text-primary-400" />
                </div>
                <a href="tel:801-336-3043" className="text-xl font-bold text-white hover:text-primary-400 transition-colors">801-336-3043</a>
              </div>
              
              <div className="flex items-center gap-3 text-slate-300">
                <div className="bg-slate-800 p-2 rounded-lg">
                  <Mail className="h-5 w-5 text-primary-400" />
                </div>
                <span className="text-sm font-medium hover:text-white transition-colors">bcampbell@milestonecounseling.com</span>
              </div>
            </div>

            <div className="mt-8">
              <button 
                onClick={(e) => handleScroll(e as any, 'application-form')}
                className="w-full bg-primary-600 text-white px-4 py-3 rounded-lg text-sm font-bold hover:bg-primary-500 transition-colors shadow-lg hover:shadow-primary-500/25 flex items-center justify-center gap-2"
              >
                Start Application <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 text-center">
          <p className="text-slate-500 text-sm">
            © 2024 Milestone Counseling Services. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;