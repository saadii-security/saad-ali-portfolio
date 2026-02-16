import React, { useState } from 'react';
import { ArrowDown, X } from 'lucide-react';
import resumeData from '../../../data/resume.json';

const StatsWidget = () => {
  const [showSkillsModal, setShowSkillsModal] = useState(false);
  return (
    <div id="skills" className="bg-white rounded-[2rem] md:rounded-[2.5rem] p-5 md:p-6 shadow-sm border border-gray-100 flex flex-col transition-all duration-300">
      <div className="flex justify-between items-start mb-6">
        <div>
           <h3 className="text-xl font-bold">Skills</h3>
           <div className="flex items-center gap-2 mt-1">
             <span className="bg-black text-white text-[10px] px-2 py-0.5 rounded-md">17</span>
             <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">Top Techs</span>
           </div>
        </div>
        <button className="bg-gray-100 px-3 py-1 rounded-full text-[10px] font-bold text-gray-400 flex items-center gap-1 uppercase tracking-tight">
            Yearly <ArrowDown size={12} />
        </button>
      </div>

      <div className="flex-1 flex items-end justify-between gap-1.5 md:gap-2 px-0 md:px-1 pb-4">
        {/* Style each bar individually for a polished look */}
        
        {/* Flutter */}
        <div className="flex flex-col items-center gap-2 group w-full">
            <div className="w-full bg-gray-100 rounded-2xl h-[10rem] relative overflow-hidden flex items-end">
                <div className="w-full bg-blue-400 h-[85%] rounded-2xl relative group-hover:bg-blue-500 transition-colors"></div>
            </div>
            <span className="text-[0.55rem] font-extrabold text-gray-400 uppercase tracking-tighter text-center">Flutter</span>
        </div>

        {/* AWS - Highlighted */}
        <div className="flex flex-col items-center gap-2 group w-full">
             <div className="w-full bg-gray-100 rounded-2xl h-[12.5rem] relative overflow-hidden flex items-end">
                <div className="w-full bg-black h-[95%] rounded-2xl relative flex flex-col justify-between p-1 py-3 items-center">
                    <span className="text-[#a3e635] text-[0.55rem] font-bold">+6%</span>
                    <span className="text-white text-[0.55rem] font-bold uppercase tracking-tighter transform rotate-180 [writing-mode:vertical-lr]">AWS</span>
                </div>
            </div>
             <span className="text-[0.55rem] font-extrabold text-black uppercase tracking-tighter text-center">Cloud</span>
        </div>

        {/* Docker */}
        <div className="flex flex-col items-center gap-2 group w-full">
             <div className="w-full bg-gray-100 rounded-2xl h-[8.75rem] relative overflow-hidden flex items-end">
                <div className="w-full bg-gray-300 h-[60%] rounded-2xl relative group-hover:bg-gray-400 transition-colors flex justify-center pt-2">
                    <div className="w-5 h-5 bg-white rounded-full flex items-center justify-center text-[0.5rem] font-bold shadow-sm">60%</div>
                </div>
            </div>
             <span className="text-[0.55rem] font-extrabold text-gray-400 uppercase tracking-tighter text-center">Docker</span>
        </div>

        {/* Kubernetes */}
        {/* Supabase - Green */}
        <div className="flex flex-col items-center gap-2 group w-full">
             <div className="w-full bg-gray-100 rounded-2xl h-[9.375rem] relative overflow-hidden flex items-end">
                  <div className="w-full bg-[#3ecf8e] h-[75%] rounded-2xl relative group-hover:brightness-95 transition-all flex justify-center pt-2">
                    <div className="w-5 h-5 bg-black text-white rounded-full flex items-center justify-center text-[0.5rem] font-bold shadow-sm">75%</div>
                  </div>
            </div>
             <span className="text-[0.55rem] font-extrabold text-gray-400 uppercase tracking-tighter text-center">Supa...</span>
        </div>

        {/* Python */}
        <div className="flex flex-col items-center gap-2 group w-full">
             <div className="w-full bg-gray-100 rounded-2xl h-[10.625rem] relative overflow-hidden flex items-end">
                <div className="w-full bg-gray-800 h-[70%] rounded-2xl relative group-hover:bg-gray-900 transition-colors"></div>
            </div>
             <span className="text-[0.55rem] font-extrabold text-gray-400 uppercase tracking-tighter text-center">Python</span>
        </div>
        {/* Firebase - Orange */}
        <div className="flex flex-col items-center gap-2 group w-full">
             <div className="w-full bg-gray-100 rounded-2xl h-[8.125rem] relative overflow-hidden flex items-end">
                <div className="w-full bg-orange-400 h-[65%] rounded-2xl relative group-hover:bg-orange-500 transition-colors flex justify-center pt-2">
                    <div className="w-5 h-5 bg-white rounded-full flex items-center justify-center text-[0.5rem] font-bold shadow-sm">65%</div>
                </div>
            </div>
             <span className="text-[0.55rem] font-extrabold text-gray-400 uppercase tracking-tighter text-center">Fire...</span>
        </div>
      </div>

      <button 
        onClick={() => setShowSkillsModal(true)}
        className="w-full bg-black text-white py-4 rounded-2xl mt-6 font-medium text-sm hover:bg-gray-800 transition-colors"
      >
        Show More
      </button>

      {/* Skills Modal */}
      {showSkillsModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-[2rem] w-full max-w-2xl p-8 relative shadow-2xl animate-fadeIn">
                <button 
                    onClick={() => setShowSkillsModal(false)}
                    className="absolute top-6 right-6 p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors"
                >
                    <X size={20} />
                </button>
                
                <h2 className="text-3xl font-bold mb-8">Technical Proficiencies</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Languages */}
                    <div>
                        <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                            <span className="w-2 h-2 bg-blue-500 rounded-full"></span> Languages
                        </h3>
                        <div className="flex flex-wrap gap-2">
                            {resumeData.skills.languages.map(skill => (
                                <span key={skill} className="bg-gray-100 text-gray-700 px-3 py-1.5 rounded-lg text-sm font-medium">{skill}</span>
                            ))}
                        </div>
                    </div>

                    {/* Cloud */}
                    <div>
                        <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                            <span className="w-2 h-2 bg-black rounded-full"></span> Cloud & Serverless
                        </h3>
                        <div className="flex flex-wrap gap-2">
                            {resumeData.skills.cloud.map(skill => (
                                <span key={skill} className="bg-gray-100 text-gray-700 px-3 py-1.5 rounded-lg text-sm font-medium">{skill}</span>
                            ))}
                        </div>
                    </div>

                    {/* DevOps */}
                    <div>
                        <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                            <span className="w-2 h-2 bg-[#a3e635] rounded-full"></span> DevOps & Tools
                        </h3>
                        <div className="flex flex-wrap gap-2">
                            {resumeData.skills.devops.map(skill => (
                                <span key={skill} className="bg-gray-100 text-gray-700 px-3 py-1.5 rounded-lg text-sm font-medium">{skill}</span>
                            ))}
                        </div>
                    </div>

                     {/* Tools/Other */}
                     <div>
                        <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                            <span className="w-2 h-2 bg-purple-500 rounded-full"></span> Tools & Frameworks
                        </h3>
                         <div className="flex flex-wrap gap-2">
                            {resumeData.skills.tools.map(skill => (
                                <span key={skill} className="bg-gray-100 text-gray-700 px-3 py-1.5 rounded-lg text-sm font-medium">{skill}</span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
      )}
    </div>
  );
};

export default StatsWidget;
