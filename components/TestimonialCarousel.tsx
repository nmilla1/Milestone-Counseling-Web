import React, { useRef } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { TESTIMONIALS } from '../constants';

const TestimonialCarousel: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = direction === 'left' ? -400 : 400;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section id="testimonials" className="bg-white py-20 border-b border-primary-100 relative group overflow-hidden">
      <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Navigation Buttons */}
        <button 
          onClick={() => scroll('left')}
          className="absolute left-2 top-1/2 -translate-y-1/2 z-20 bg-white/80 backdrop-blur-md p-3 rounded-full shadow-lg border border-primary-100 text-primary-600 hover:bg-primary-600 hover:text-white transition-all opacity-0 group-hover:opacity-100 md:opacity-100"
          aria-label="Previous testimonial"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
        
        <button 
          onClick={() => scroll('right')}
          className="absolute right-2 top-1/2 -translate-y-1/2 z-20 bg-white/80 backdrop-blur-md p-3 rounded-full shadow-lg border border-primary-100 text-primary-600 hover:bg-primary-600 hover:text-white transition-all opacity-0 group-hover:opacity-100 md:opacity-100"
          aria-label="Next testimonial"
        >
          <ChevronRight className="h-6 w-6" />
        </button>

        {/* Scroll Container */}
        <div 
          ref={scrollRef}
          className="flex overflow-x-auto scrollbar-hide snap-x snap-mandatory gap-6 pb-4"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {TESTIMONIALS.map((t) => (
            <div 
              key={t.id} 
              className="w-[320px] md:w-[450px] flex-shrink-0 snap-center"
            >
              <div className="bg-primary-50 p-8 md:p-10 rounded-2xl h-full relative flex flex-col hover:shadow-lg transition-shadow duration-300 border border-primary-100">
                <Quote className="absolute top-6 right-6 h-10 w-10 text-primary-200" />
                
                <div className="flex items-center gap-4 md:gap-6 mb-8">
                  <img 
                    src={t.avatar} 
                    alt={t.name} 
                    className="w-20 h-20 md:w-32 md:h-32 rounded-full object-cover border-4 border-white shadow-lg flex-shrink-0" 
                  />
                  <div>
                    <div className="font-bold text-slate-900 text-lg md:text-xl mb-1">{t.name}</div>
                    <div className="text-primary-600 text-sm md:text-base font-semibold">{t.role}</div>
                  </div>
                </div>

                <div className="flex gap-1 text-yellow-400 mb-6">
                  {[1,2,3,4,5].map(i => <Star key={i} className="h-5 w-5 fill-current" />)}
                </div>

                <p className="text-slate-600 italic relative z-10 flex-grow text-base md:text-lg leading-relaxed">
                  "{t.text}"
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialCarousel;