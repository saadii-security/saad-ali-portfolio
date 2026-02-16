import React from 'react';
import { Mail, MapPin, Phone, ExternalLink } from 'lucide-react';
import resumeData from '../../data/resume.json';

const ProfileCard = () => {
  const { profile } = resumeData;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-r from-emerald-400 to-green-500 opacity-90"></div>
      
      <div className="relative z-10 flex flex-col items-center mt-8">
        <div className="w-24 h-24 rounded-full border-4 border-white shadow-md overflow-hidden bg-gray-100">
           <img 
            src="https://api.dicebear.com/7.x/avataaars/svg?seed=Saad" 
            alt={profile.name}
            className="w-full h-full object-cover"
          />
        </div>
        
        <h2 className="text-2xl font-bold mt-4 text-gray-800">{profile.name}</h2>
        <p className="text-green-600 font-medium">{profile.role}</p>
        
        <div className="flex items-center gap-4 mt-4 text-sm text-gray-500">
          <div className="flex items-center gap-1">
            <MapPin size={16} />
            {profile.contact.location}
          </div>
          <div className="flex items-center gap-1">
            <Mail size={16} />
            <a href={`mailto:${profile.contact.email}`} className="hover:text-green-600 transition-colors">Email</a>
          </div>
        </div>

        <p className="mt-6 text-center text-gray-600 leading-relaxed max-w-lg">
          {profile.summary}
        </p>

        <div className="mt-6 flex flex-wrap gap-2 justify-center">
            {profile.contact.phone && (
                 <span className="px-3 py-1 bg-gray-50 text-gray-600 rounded-full text-xs font-medium border border-gray-200 flex items-center gap-1">
                    <Phone size={12} /> {profile.contact.phone}
                 </span>
            )}
        </div>
        
        <div className="mt-8 flex gap-3 w-full max-w-xs">
            <button className="flex-1 bg-gray-900 text-white py-2.5 rounded-xl font-medium hover:bg-gray-800 transition-colors shadow-lg shadow-gray-200">
                Download CV
            </button>
            <button 
                onClick={() => {
                  const event = new CustomEvent('openContact');
                  window.dispatchEvent(event);
                }}
                className="flex-1 bg-white text-gray-900 border border-gray-200 py-2.5 rounded-xl font-medium text-sm hover:bg-gray-50 transition-all active:scale-95"
            >
                Contact Me
            </button>
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;
