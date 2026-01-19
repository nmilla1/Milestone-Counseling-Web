import React, { useEffect } from 'react';
import { CheckCircle, ArrowLeft, Calendar, ShieldCheck } from 'lucide-react';

interface BookingPageProps {
  onBack: () => void;
  leadName: string;
}

const BookingPage: React.FC<BookingPageProps> = ({ onBack, leadName }) => {
  
  // Load Calendly script dynamically
  useEffect(() => {
    const head = document.querySelector('head');
    const script = document.createElement('script');
    script.setAttribute('src', 'https://assets.calendly.com/assets/external/widget.js');
    head?.appendChild(script);

    return () => {
      // Cleanup if necessary
      head?.removeChild(script);
    };
  }, []);

  return (
    <div className="min-h-screen bg-primary-50 pt-24 pb-12 animate-fade-in">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back Button */}
        <button 
          onClick={onBack}
          className="flex items-center text-slate-500 hover:text-primary-600 mb-8 transition-colors"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Home
        </button>

        {/* Header Section */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-white border border-primary-200 px-4 py-1.5 rounded-full text-primary-700 text-sm font-semibold mb-6 shadow-sm">
            <Calendar className="h-4 w-4" />
            <span>Step 2 of 2: Schedule Call</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-6 leading-tight">
            Book Your Free 15-Min<br/>Host Home Discovery Call
          </h1>
          
          <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed mb-8">
            We’ll quickly see if your home qualifies, explain how compensation works, and answer all your questions.
          </p>

          {/* Features List */}
          <div className="flex flex-wrap justify-center gap-4 md:gap-8 mb-8">
            <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg border border-primary-100 shadow-sm">
              <CheckCircle className="h-5 w-5 text-primary-500" />
              <span className="font-semibold text-slate-700">No pressure</span>
            </div>
            <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg border border-primary-100 shadow-sm">
              <CheckCircle className="h-5 w-5 text-primary-500" />
              <span className="font-semibold text-slate-700">No obligation</span>
            </div>
            <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg border border-primary-100 shadow-sm">
              <CheckCircle className="h-5 w-5 text-primary-500" />
              <span className="font-semibold text-slate-700">100% free</span>
            </div>
            <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg border border-primary-100 shadow-sm">
              <ShieldCheck className="h-5 w-5 text-primary-500" />
              <span className="font-semibold text-slate-700">Utah families only</span>
            </div>
          </div>
        </div>

        {/* Calendly Container */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-200">
           <div 
             className="calendly-inline-widget" 
             data-url="https://calendly.com/nefilani/30min" 
             style={{ minWidth: '320px', height: '700px' }} 
           />
        </div>
        
        <div className="text-center mt-8 text-slate-500 text-sm">
          <p>Prefer to talk now? Call us at <span className="font-bold text-slate-700">801-336-3043</span></p>
        </div>

      </div>
    </div>
  );
};

export default BookingPage;