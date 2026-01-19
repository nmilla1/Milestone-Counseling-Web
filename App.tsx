import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TestimonialCarousel from './components/TestimonialCarousel';
import AIChatBot from './components/AIChatBot';
import Footer from './components/Footer';
import BookingPage from './components/BookingPage';
import { FAQS } from './constants';
import { ArrowRight, CheckCircle, ChevronDown, ChevronUp, Plus, Minus, ShieldCheck } from 'lucide-react';

// ----------------------------------------------------------------------
// PASTE YOUR SIDEBAR VIDEO URL HERE
// ----------------------------------------------------------------------
const SIDEBAR_VIDEO_URL = "https://cdn.coverr.co/videos/coverr-cloudy-sky-over-mountains-2765/1080p.mp4";

// ----------------------------------------------------------------------
// PASTE YOUR MISSION SECTION IMAGE URL HERE
// ----------------------------------------------------------------------
const MISSION_IMAGE_URL = "https://images.pexels.com/photos/7403024/pexels-photo-7403024.jpeg";

function App() {
  const [isFaqExpanded, setIsFaqExpanded] = useState(false);
  const [openFaqId, setOpenFaqId] = useState<number | null>(0);
  
  // State for View Switching and Lead Data
  const [showBooking, setShowBooking] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    extraBedroom: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault(); 
    
    // Lead Data Handling
    console.log("Lead Saved:", formData);

    // Switch View
    setShowBooking(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const journeySteps = [
    { 
      number: "01",
      title: "Submit Your Inquiry", 
      desc: "Fill out our simple form to express your interest in becoming a host home provider. We'll reach out within 24 hours." 
    },
    { 
      number: "02",
      title: "Discovery Call", 
      desc: "A friendly 15-minute chat to answer your initial questions and see if our program is the right fit for your family." 
    },
    { 
      number: "03",
      title: "Screening & Background Check", 
      desc: "Complete a straightforward screening process to ensure a safe, supportive environment for everyone." 
    },
    { 
      number: "04",
      title: "Professional Training", 
      desc: "Receive comprehensive training and certification through our DSPD-approved program at no cost to you." 
    },
    { 
      number: "05",
      title: "Meet Your Match", 
      desc: "We'll carefully match you with an individual whose needs align with your family and lifestyle." 
    },
    { 
      number: "06",
      title: "Welcome & Ongoing Support", 
      desc: "Begin your rewarding journey with 24/7 support, regular check-ins, and a network of experienced providers." 
    },
  ];

  if (showBooking) {
    return (
      <div className="min-h-screen flex flex-col font-sans text-slate-900 bg-primary-50">
        <Navbar />
        <main className="flex-grow">
          <BookingPage 
            onBack={() => setShowBooking(false)} 
            leadName={formData.firstName}
          />
        </main>
        <Footer />
        <AIChatBot />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col font-sans text-slate-900 bg-primary-50">
      <Navbar />
      
      <main className="flex-grow">
        <Hero />

        {/* Mission Section */}
        <section id="mission" className="relative py-32 md:py-48 overflow-hidden min-h-[500px] flex items-center justify-center">
          {/* Background Image Container */}
          <div className="absolute inset-0 z-0">
             <img 
                src={MISSION_IMAGE_URL} 
                alt="Mission Background" 
                className="w-full h-full object-cover"
              />
             {/* Overlay to ensure text contrast */}
             <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-[1px]"></div>
          </div>
          
          {/* Large Bold Quote */}
          <div className="relative z-10 text-center px-4 max-w-5xl">
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white leading-tight drop-shadow-2xl mb-8">
              &ldquo;People with intellectual disabilities need care to function, but love and belonging to truly thrive.&rdquo;
            </h2>
            <div className="flex flex-col items-center gap-2">
              <span className="text-xl md:text-2xl font-bold text-primary-200 uppercase tracking-[0.2em] drop-shadow-md">
                Jane
              </span>
              <span className="text-lg md:text-xl font-medium text-white/80 italic drop-shadow-md">
                Host Home Provider
              </span>
            </div>
          </div>
        </section>

        {/* Testimonials Section (Review Section) - Moved here as requested */}
        <TestimonialCarousel />

        {/* Journey Timeline Section (Standalone section) */}
        <section id="how-it-works" className="py-24 px-4 sm:px-6 lg:px-8 bg-white border-b border-primary-100">
          <div className="max-w-4xl mx-auto bg-white rounded-3xl p-8 md:p-12 border border-primary-100 shadow-xl">
            <div className="text-center mb-12">
              <h3 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-6">
                Becoming a Host Home in 6 easy steps
              </h3>
            </div>

            <div className="flex flex-col space-y-12">
              {journeySteps.map((step, index) => (
                <div key={index} className="flex flex-col md:flex-row items-start gap-8 group">
                  <div className="flex-shrink-0 relative">
                    <div className="w-20 h-20 bg-primary-600 rounded-3xl flex items-center justify-center text-white shadow-lg z-10 relative group-hover:bg-primary-700 transition-colors">
                      <span className="font-serif font-bold text-4xl">{step.number}</span>
                    </div>
                    {index !== journeySteps.length - 1 && (
                      <div className="hidden md:block absolute top-20 left-1/2 -translate-x-1/2 w-0.5 h-full bg-primary-100 -z-0"></div>
                    )}
                  </div>

                  <div className="pb-4 md:pt-2">
                     <h4 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">{step.title}</h4>
                     <p className="text-slate-600 text-lg leading-relaxed">
                       {step.desc}
                     </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-16 text-center p-8 bg-primary-50 rounded-2xl border border-primary-100">
              <p className="text-slate-600 mb-4 text-xl">Ready to take the first step?</p>
              <button 
                onClick={() => document.getElementById('application-form')?.scrollIntoView({ behavior: 'smooth' })}
                className="text-primary-600 font-bold hover:text-primary-700 inline-flex items-center gap-3 text-xl"
              >
                Scroll down to apply <ArrowRight className="h-6 w-6" />
              </button>
            </div>
          </div>
        </section>

        {/* FAQ Section (Collapsible - Extra Large Green Button) */}
        <section id="faq" className="bg-primary-50 py-20 border-b border-primary-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <button 
                onClick={() => setIsFaqExpanded(!isFaqExpanded)}
                className="inline-flex items-center justify-center gap-3 px-8 py-5 md:px-16 md:py-8 bg-primary-600 border border-primary-700 rounded-full text-white font-black text-2xl md:text-4xl hover:bg-primary-700 transition-all shadow-2xl hover:shadow-primary-600/40 transform hover:scale-105 active:scale-95 group w-full md:w-auto"
              >
                {isFaqExpanded ? 'Hide FAQ' : 'FAQ'}
                {isFaqExpanded ? (
                  <ChevronUp className="h-6 w-6 md:h-10 md:w-10 group-hover:-translate-y-1 transition-transform" />
                ) : (
                  <ChevronDown className="h-6 w-6 md:h-10 md:w-10 group-hover:translate-y-1 transition-transform" />
                )}
              </button>
            </div>

            <div className={`transition-all duration-700 ease-in-out overflow-hidden ${isFaqExpanded ? 'max-h-[2000px] opacity-100 mt-20' : 'max-h-0 opacity-0 mt-0'}`}>
              <div className="max-w-4xl mx-auto space-y-4">
                {FAQS.map((faq, index) => (
                  <div 
                    key={index} 
                    className={`bg-white rounded-3xl border transition-all duration-300 overflow-hidden ${openFaqId === index ? 'border-primary-500 shadow-xl' : 'border-slate-200 hover:border-primary-200'}`}
                  >
                    <button
                      onClick={() => setOpenFaqId(openFaqId === index ? null : index)}
                      className="w-full flex items-center justify-between p-8 text-left focus:outline-none"
                    >
                      <span className={`font-bold text-xl md:text-2xl ${openFaqId === index ? 'text-primary-700' : 'text-slate-800'}`}>
                        {faq.question}
                      </span>
                      <div className={`flex-shrink-0 ml-4 p-2 rounded-full transition-colors ${openFaqId === index ? 'bg-primary-100 text-primary-600' : 'bg-slate-100 text-slate-500'}`}>
                        {openFaqId === index ? <Minus className="h-6 w-6" /> : <Plus className="h-6 w-6" />}
                      </div>
                    </button>
                    
                    <div 
                      className={`transition-all duration-300 ease-in-out overflow-hidden ${openFaqId === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
                    >
                      <div className="p-8 pt-0 text-slate-600 text-lg md:text-xl leading-relaxed">
                        {faq.answer}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Application Form Section */}
        <section id="application-form" className="bg-primary-50 py-24 border-b border-primary-100">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-primary-100 flex flex-col md:flex-row">
              
              {/* Form Header/Sidebar with Video Background */}
              <div className="bg-slate-900 p-10 md:w-5/12 flex flex-col justify-between relative overflow-hidden">
                 <video 
                   autoPlay 
                   loop 
                   muted 
                   playsInline 
                   className="absolute inset-0 w-full h-full object-cover opacity-30"
                 >
                   <source src={SIDEBAR_VIDEO_URL} type="video/mp4" />
                 </video>
                 
                 <div className="absolute inset-0 bg-primary-900/40 mix-blend-multiply"></div>
                 
                 <div className="relative z-10">
                   <h3 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">
                     Book a free <span className="whitespace-nowrap">15-minute</span> discovery call
                   </h3>
                   <p className="text-primary-100 text-sm leading-relaxed mb-8">
                     We'll reach out to you within 24 hours
                   </p>
                   <ul className="space-y-4">
                     <li className="flex items-start gap-3 text-slate-300 text-sm">
                       <CheckCircle className="h-5 w-5 text-primary-500 flex-shrink-0" />
                       <span>Tax-free monthly stipend</span>
                     </li>
                     <li className="flex items-start gap-3 text-slate-300 text-sm">
                       <CheckCircle className="h-5 w-5 text-primary-500 flex-shrink-0" />
                       <span>Free professional training</span>
                     </li>
                     <li className="flex items-start gap-3 text-slate-300 text-sm">
                       <CheckCircle className="h-5 w-5 text-primary-500 flex-shrink-0" />
                       <span>24/7 Support team</span>
                     </li>
                   </ul>

                   <div className="mt-8 mb-8 inline-flex items-center gap-3 bg-white/10 backdrop-blur-md border border-white/20 shadow-lg rounded-full pl-2 pr-6 py-2 max-w-fit">
                      <div className="bg-primary-500 p-1.5 rounded-full">
                          <ShieldCheck className="h-4 w-4 text-white" />
                      </div>
                      <span className="font-semibold text-white text-xs tracking-wide">
                          DSPD Certified & DHHS Approved
                      </span>
                   </div>
                 </div>
                 <div className="mt-12 relative z-10">
                   <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Questions?</p>
                   <a href="tel:8013363043" className="block text-white font-bold text-xl md:text-2xl mt-2 leading-tight whitespace-nowrap hover:text-primary-200 transition-colors">
                     Call 801-336-3043
                   </a>
                 </div>
              </div>
              
              {/* Form Inputs */}
              <div className="p-10 md:w-7/12">
                <form className="space-y-5" onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1.5">First Name</label>
                      <input 
                        type="text" 
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all bg-primary-50 focus:bg-white" 
                        placeholder="Jane" 
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1.5">Last Name</label>
                      <input 
                        type="text" 
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all bg-primary-50 focus:bg-white" 
                        placeholder="Doe" 
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Email Address</label>
                    <input 
                      type="email" 
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all bg-primary-50 focus:bg-white" 
                      placeholder="jane@example.com" 
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                       <label className="block text-sm font-medium text-slate-700 mb-1.5">Phone Number</label>
                       <input 
                         type="tel" 
                         name="phone"
                         value={formData.phone}
                         onChange={handleInputChange}
                         required
                         className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all bg-primary-50 focus:bg-white" 
                         placeholder="801-336-3043" 
                       />
                    </div>
                    <div>
                       <label className="block text-sm font-medium text-slate-700 mb-1.5">Extra Bedroom?</label>
                       <select 
                         name="extraBedroom"
                         value={formData.extraBedroom}
                         onChange={handleInputChange}
                         className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all bg-primary-50 focus:bg-white"
                       >
                          <option value="">Select...</option>
                          <option value="yes">Yes, I have one</option>
                          <option value="no">No, not yet</option>
                       </select>
                    </div>
                  </div>

                  <div className="pt-4">
                    <button type="submit" className="w-full bg-primary-600 text-white font-bold py-4 rounded-xl hover:bg-primary-700 transition-all shadow-lg hover:shadow-primary-500/30 text-lg flex items-center justify-center gap-2">
                      Continue to Free 15-Min Discovery Call
                      <ArrowRight className="h-5 w-5" />
                    </button>
                    <p className="text-center text-slate-400 text-xs mt-4">
                      By clicking submit, you agree to our terms. Your information is secure.
                    </p>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <AIChatBot />
    </div>
  );
}

export default App;