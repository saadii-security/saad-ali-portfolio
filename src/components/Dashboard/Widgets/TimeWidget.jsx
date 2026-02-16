import React from 'react';
import { Clock } from 'lucide-react';

const TimeWidget = () => {
  return (
    <div className="bg-[#7dd3fc] rounded-[2.5rem] p-6 h-[8.75rem] flex items-center justify-between relative overflow-hidden group hover:scale-[1.02] transition-transform">
       <div className="z-10">
          <h4 className="text-4xl font-bold text-black mb-1">1.5+ Years</h4>
          <p className="text-black/60 font-medium">Professional Experience</p>
       </div>
       
       <div className="w-14 h-14 bg-black rounded-full flex items-center justify-center z-10 text-white">
          <Clock size={24} />
       </div>

       {/* Decorative circle */}
       <div className="absolute -right-4 -bottom-10 w-32 h-32 bg-white/20 rounded-full blur-2xl"></div>
    </div>
  );
};

export default TimeWidget;
