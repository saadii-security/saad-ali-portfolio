import React, { useState } from 'react';
import { Linkedin, Github, Twitter } from 'lucide-react';
import resumeData from '../../data/resume.json';

const HeaderIntro = ({ onContactClick }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div id="about-me" className="flex flex-col md:flex-row justify-between items-center md:items-end gap-8 mb-12 transition-all duration-300">
      <div className="text-center md:text-left">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight">
          Saad Ali <span className="text-gray-400 font-medium text-2xl md:text-3xl">Dev</span>
        </h1>
        <div className="max-w-2xl mx-auto md:mx-0">
          <p className={`text-gray-500 text-sm md:text-base leading-relaxed transition-all duration-300 ${!isExpanded ? 'line-clamp-3 md:line-clamp-none' : ''}`}>
            {resumeData.profile.summary}
          </p>
          <button 
            onClick={() => setIsExpanded(!isExpanded)} 
            className="text-black font-semibold text-sm mt-3 hover:underline md:hidden"
          >
            {isExpanded ? 'Show Less' : 'Show More'}
          </button>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto">
        <div className="flex gap-3">
            <a href={resumeData.profile.contact.socials.github} target="_blank" rel="noopener noreferrer" className="w-11 h-11 bg-gray-100 rounded-full flex items-center justify-center hover:bg-black hover:text-white transition-colors">
                <Github size={20} />
            </a>
            <a href={resumeData.profile.contact.socials.linkedin} target="_blank" rel="noopener noreferrer" className="w-11 h-11 bg-gray-100 rounded-full flex items-center justify-center hover:bg-[#0077b5] hover:text-white transition-colors">
                <Linkedin size={20} />
            </a>
            <a href={resumeData.profile.contact.socials.twitter} target="_blank" rel="noopener noreferrer" className="w-11 h-11 bg-gray-100 rounded-full flex items-center justify-center hover:bg-black hover:text-white transition-colors">
                <Twitter size={20} />
            </a>
        </div>

        <button 
          onClick={onContactClick}
          className="w-full sm:w-auto bg-black text-white px-8 py-3 rounded-full font-semibold text-sm hover:bg-gray-800 transition-all active:scale-95 flex items-center justify-center gap-2"
        >
          Contact Me
        </button>
      </div>
    </div>
  );
};

export default HeaderIntro;
