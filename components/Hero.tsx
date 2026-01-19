import React from 'react';
import { ArrowRight } from 'lucide-react';

// ----------------------------------------------------------------------
// INSTRUCTIONS:
// 1. To use a VIDEO background, leave HERO_IMAGE_URL empty ("") and paste a URL into HERO_VIDEO_URL.
// 2. To use an IMAGE background, paste a URL into HERO_IMAGE_URL.
// ----------------------------------------------------------------------

const HERO_IMAGE_URL = "";
const HERO_VIDEO_URL = "https://vimeo.com/1142710834?share=copy&fl=sv&fe=ci";

const Hero: React.FC = () => {
  const scrollToForm = () => {
    const element = document.getElementById('application-form');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Helper function to extract Vimeo video ID
  const getVimeoId = (url: string) => {
    const match = url.match(/vimeo\.com\/(\d+)/);
    return match ? match[1] : null;
  };

  const vimeoId = getVimeoId(HERO_VIDEO_URL);

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-slate-900 pt-24">
      {/* Background Media */}
      <div className="absolute inset-0 z-0">
        {HERO_IMAGE_URL ? (
          <img 
            src={HERO_IMAGE_URL} 
            alt="Hero Background" 
            className="w-full h-full object-cover animate-fade-in"
          />
        ) : vimeoId ? (
          <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
            {/* 
              Simulating object-cover for iframe by over-sizing and centering.
            */}
            <iframe
              src={`https://player.vimeo.com/video/${vimeoId}?background=1&autoplay=1&loop=1&byline=0&title=0&muted=1`}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300vw] h-[300vh] min-w-full min-h-full object-cover pointer-events-none"
              frameBorder="0"
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
            />
          </div>
        ) : (
          <video 
            autoPlay 
            loop 
            muted 
            playsInline 
            className="w-full h-full object-cover"
          >
            <source src={HERO_VIDEO_URL} type="video/mp4" />
          </video>
        )}
        
        {/* Dark Gradient Overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-slate-900/40 to-slate-900/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 text-center py-12 md:py-20">
        <div className="inline-flex items-center gap-2 py-2 px-6 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-xs md:text-sm font-bold mb-8 tracking-[0.2em] uppercase animate-fade-in shadow-xl">
          <span className="w-2 h-2 rounded-full bg-primary-400 animate-pulse"></span>
          Utah Host Home Provider Program
        </div>
        
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-white font-bold leading-[1.1] mb-8 drop-shadow-2xl">
          Become a <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-200 via-white to-primary-200">
            Host Home Family in Utah
          </span>
        </h1>
        
        <p className="text-lg md:text-2xl text-white/90 font-medium mb-12 font-sans tracking-wide max-w-3xl mx-auto leading-relaxed">
          Open your heart and your home. Receive a tax-free stipend, professional training, and 24/7 support while making a lifetime of difference.
        </p>

        {/* CTA Button */}
        <div className="flex flex-col items-center justify-center animate-fade-in">
          <button 
            onClick={scrollToForm}
            className="group relative inline-flex items-center justify-center bg-primary-600 text-white px-10 py-6 md:px-14 md:py-8 rounded-full font-black text-xl md:text-3xl hover:bg-primary-700 transition-all shadow-2xl hover:shadow-primary-600/50 transform hover:scale-105 active:scale-95 overflow-hidden"
          >
            <span className="relative z-10 flex items-center gap-4">
              Book your 15-min discovery call
              <ArrowRight className="h-6 w-6 md:h-8 md:w-8 group-hover:translate-x-2 transition-transform duration-300" />
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] transition-transform"></div>
          </button>
        </div>

        {/* Quick Stats */}
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 mt-16 md:mt-20 animate-fade-in delay-500 opacity-80">
          <div className="text-center">
            <span className="block text-3xl md:text-4xl font-bold text-white leading-none">500+</span>
            <span className="block text-[10px] md:text-xs font-bold text-primary-200 uppercase tracking-widest mt-1">Impacted</span>
          </div>
          <div className="w-px h-8 bg-white/20 hidden sm:block"></div>
          <div className="text-center">
            <span className="block text-3xl md:text-4xl font-bold text-white leading-none">20+</span>
            <span className="block text-[10px] md:text-xs font-bold text-primary-200 uppercase tracking-widest mt-1">Years</span>
          </div>
          <div className="w-px h-8 bg-white/20 hidden sm:block"></div>
          <div className="text-center">
            <span className="block text-3xl md:text-4xl font-bold text-white leading-none">100%</span>
            <span className="block text-[10px] md:text-xs font-bold text-primary-200 uppercase tracking-widest mt-1">Support</span>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes shimmer {
          100% { transform: translateX(100%); }
        }
      `}</style>
    </div>
  );
};

export default Hero;