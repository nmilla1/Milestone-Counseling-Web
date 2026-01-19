import React from 'react';
import { Service } from '../types';
import { Clock, CheckCircle, ArrowRight, Heart, DollarSign, GraduationCap, ShieldCheck, Users, Sparkles } from 'lucide-react';

interface ServiceCardProps {
  service: Service;
}

const iconMap: Record<string, React.ElementType> = {
  Heart,
  DollarSign,
  GraduationCap,
  ShieldCheck,
  Users,
  Sparkles
};

const ServiceCard: React.FC<ServiceCardProps> = ({ service }) => {
  const IconComponent = iconMap[service.icon] || Sparkles;
  const hasDescription = !!service.description;

  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 transform hover:-translate-y-1 flex flex-col h-full">
      {/* Icon Header Container - Updated to Primary Blue */}
      <div className="relative h-48 bg-primary-600 flex items-center justify-center overflow-hidden group-hover:bg-primary-700 transition-colors duration-500">
        {/* Decorative Background Circles - Updated for blue background */}
        <div className="absolute top-0 left-0 w-32 h-32 bg-white rounded-full mix-blend-overlay filter blur-3xl opacity-20 -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-32 h-32 bg-white rounded-full mix-blend-overlay filter blur-3xl opacity-20 translate-x-1/2 translate-y-1/2"></div>
        
        {/* Main Icon - White bubble with blue icon for contrast */}
        <div className="relative z-10 p-6 bg-white rounded-full shadow-lg group-hover:shadow-xl group-hover:scale-110 transition-all duration-500">
          <IconComponent className="h-16 w-16 text-primary-600" strokeWidth={1.5} />
        </div>

        {/* Category Badge */}
        <div className="absolute top-4 left-4">
          <span className="bg-white/90 backdrop-blur-sm text-primary-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
            {service.category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-2xl md:text-3xl font-serif font-bold text-slate-900 group-hover:text-primary-600 transition-colors leading-tight">
            {service.title}
          </h3>
        </div>

        {hasDescription && (
          <p className="text-slate-500 text-base leading-relaxed mb-6 flex-grow">
            {service.description}
          </p>
        )}

        {/* Features: If description is missing, we expand this section to fill space and center content */}
        <div className={`space-y-3 mb-6 ${!hasDescription ? 'flex-grow flex flex-col justify-center py-4 space-y-6' : ''}`}>
          {service.features.map((feature, idx) => (
            <div key={idx} className={`flex items-center text-slate-600 font-medium ${!hasDescription ? 'text-lg' : 'text-sm'}`}>
              <CheckCircle className={`${!hasDescription ? 'h-5 w-5' : 'h-4 w-4'} text-primary-500 mr-2 flex-shrink-0`} />
              {feature}
            </div>
          ))}
        </div>

        <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
          <div className="flex items-center text-slate-400 text-xs font-medium">
            <Clock className="h-3.5 w-3.5 mr-1.5" />
            {service.duration}
          </div>
          {/* Removed Learn More Button */}
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;