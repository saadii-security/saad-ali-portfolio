import React from 'react';
import { Plus } from 'lucide-react';

const AvailabilityWidget = () => {
  return (
    <div className="bg-black rounded-[2.5rem] p-6 h-[12.5rem] flex flex-col justify-between relative overflow-hidden text-white">
       <div>
          <h4 className="text-xl font-bold mb-4">Availability</h4>
          <span className="bg-[#a3e635] text-black px-4 py-1.5 rounded-full text-sm font-bold inline-block">
             Open to Work
          </span>
       </div>

       <div className="flex justify-between items-end">
          <div className="text-xs text-white/50 max-w-[150px]">
             Ready to join your team and make an impact.
          </div>
          
          <button className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-black hover:bg-gray-200 transition-colors">
              <Plus size={24} />
          </button>
       </div>
    </div>
  );
};

export default AvailabilityWidget;
