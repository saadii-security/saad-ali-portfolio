import React, { useState } from 'react';
import { MoreHorizontal, Plus, ArrowRight, X, Download, Star, Info } from 'lucide-react';
import resumeData from '../../../data/resume.json';

const ProjectsWidget = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  const heroProject = resumeData.projects[0];

  return (
    <div id="projects" className="flex flex-col gap-4 md:gap-6 transition-all duration-300">
      <div className="flex justify-between items-center px-2">
         <h2 className="text-3xl font-bold">Project</h2>
         <button className="p-2 bg-gray-100 rounded-full hover:bg-gray-200">
             <MoreHorizontal />
         </button>
      </div>

      {/* Hero Project Card */}
      <div 
        onClick={() => setSelectedProject(heroProject)}
        className="bg-white p-4 rounded-[2rem] shadow-sm border border-gray-100 flex items-center gap-4 hover:shadow-md transition-shadow cursor-pointer"
      >
         <div className="w-14 h-14 md:w-16 md:h-16 bg-[#a3e635] rounded-2xl flex items-center justify-center shadow-[#a3e635]/20 shadow-lg text-black font-bold text-xl md:text-2xl overflow-hidden border border-gray-100 shrink-0">
            {heroProject.logo ? (
                <img src={heroProject.logo} alt={heroProject.title} className="w-full h-full object-cover" />
            ) : (
                heroProject.title.charAt(0)
            )}
         </div>
         <div>
            <h4 className="font-bold text-base md:text-lg">{heroProject.title}</h4>
            <p className="text-gray-400 text-xs md:text-sm">Mobile App (Flutter)</p>
         </div>
         <ArrowRight className="ml-auto text-gray-300" />
      </div>

      {/* View GitHub Button */}
      <a href="https://github.com/saadii-security" target="_blank" rel="noopener noreferrer" className="bg-black text-white p-3.5 md:p-4 rounded-[2rem] flex items-center justify-between px-6 hover:bg-gray-800 transition-colors group">
         <div className="w-9 h-9 md:w-10 md:h-10 border border-white/30 rounded-xl flex items-center justify-center">
             <Plus />
         </div>
         <span className="font-bold text-sm md:text-base">View GitHub</span>
         <MoreHorizontal className="text-gray-500" />
      </a>

      {/* Featured Projects List */}
      <div className="px-1 md:px-2">
         <div className="flex justify-between items-center mb-4">
             <h4 className="font-bold text-lg md:text-xl">Featured</h4>
             <button className="text-xs text-gray-400 font-bold uppercase tracking-widest">See all</button>
         </div>
         
         <div className="space-y-4">
             {resumeData.projects.slice(1, 4).map((project, idx) => (
                 <div key={idx} className="flex items-center justify-between group">
                     <div className="flex items-center gap-3 md:gap-4">
                        <div className={`w-11 h-11 md:w-12 md:h-12 rounded-xl md:rounded-2xl flex items-center justify-center text-white font-bold text-base md:text-lg overflow-hidden shrink-0 ${
                            idx === 0 ? 'bg-blue-400' : idx === 1 ? 'bg-orange-100 text-orange-600' : 'bg-black'
                        }`}>
                           {project.logo ? (
                               <img src={project.logo} alt={project.title} className="w-full h-full object-cover" />
                           ) : (
                               project.title.charAt(0)
                           )}
                        </div>
                        <div className="min-w-0">
                            <h5 className="font-bold text-gray-800 text-sm truncate">{project.title}</h5>
                            <p className="text-gray-400 text-[10px] md:text-xs truncate">{project.techStack[0]}</p>
                        </div>
                     </div>
                     <button 
                        onClick={() => setSelectedProject(project)}
                        className="px-4 py-1.5 rounded-full border border-gray-200 text-[10px] md:text-xs font-bold hover:bg-black hover:text-white transition-colors shrink-0"
                     >
                         View
                     </button>
                 </div>
             ))}
         </div>
      </div>

      {/* Certifications */}
      <div className="px-1 md:px-2 mt-2">
         <div className="flex justify-between items-center mb-4">
             <h4 className="font-bold text-lg md:text-xl">Certifications</h4>
         </div>
         <div className="space-y-4">
              {resumeData.certifications.slice(0, 3).map((cert, i) => (
                  <div key={i} className="flex items-center gap-3 md:gap-4">
                      <div className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-gray-100 overflow-hidden flex-shrink-0">
                         <img src={`https://ui-avatars.com/api/?name=${encodeURIComponent(cert.split(' ')[0])}&background=random`} alt="Cert" />
                      </div>
                       <div className="min-w-0">
                            <h5 className="font-bold text-gray-800 text-xs md:text-sm leading-tight truncate">{cert.split(' - ')[0]}</h5>
                            <p className="text-gray-400 text-[10px] md:text-xs truncate">{cert.split(' - ')[1] || 'Professional Certificate'}</p>
                        </div>
                       <button className="ml-auto w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:border-black hover:text-black shrink-0">
                           <ArrowRight size={14} />
                       </button>
                  </div>
              ))}
         </div>
      </div>

      {/* Play Store Style Modal */}
      {selectedProject && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-md z-[100] flex items-center justify-center p-4">
            <div className="bg-white rounded-[2.5rem] w-full max-w-4xl max-h-[90vh] overflow-y-auto relative shadow-2xl animate-scaleIn">
                <button 
                    onClick={() => setSelectedProject(null)}
                    className="absolute top-6 right-6 p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors z-10"
                >
                    <X size={20} />
                </button>
                
                <div className="p-8 md:p-12">
                    {/* Header: App Info */}
                    <div className="flex flex-col md:flex-row gap-8 mb-10">
                        <div className="w-24 h-24 md:w-32 md:h-32 bg-gray-100 rounded-3xl flex items-center justify-center text-4xl font-bold shadow-inner overflow-hidden flex-shrink-0 border border-gray-100">
                           {selectedProject.logo ? (
                               <img src={selectedProject.logo} alt={selectedProject.title} className="w-full h-full object-cover" />
                           ) : (
                               selectedProject.title.charAt(0)
                           )}
                        </div>
                        <div className="flex-1">
                            <h2 className="text-3xl md:text-4xl font-bold mb-1">{selectedProject.title}</h2>
                            <p className="text-[#01875f] font-medium mb-4">{selectedProject.package || 'Productivity Tool'}</p>
                            
                            {selectedProject.displayType === 'store' ? (
                                <>
                                    <div className="flex items-center gap-6 mb-8 overflow-x-auto pb-2 border-b border-gray-50">
                                        <div className="text-center min-w-[60px]">
                                            <div className="flex items-center justify-center font-bold text-sm gap-0.5">
                                                4.8 <Star size={12} className="fill-current" />
                                            </div>
                                            <p className="text-[10px] text-gray-400 uppercase font-bold tracking-wider pt-1">Rating</p>
                                        </div>
                                        <div className="h-4 border-l border-gray-200"></div>
                                        <div className="text-center min-w-[60px]">
                                            <div className="font-bold text-sm">{selectedProject.stats || 'Personal'}</div>
                                            <p className="text-[10px] text-gray-400 uppercase font-bold tracking-wider pt-1">Downloads</p>
                                        </div>
                                        <div className="h-4 border-l border-gray-200"></div>
                                        <div className="text-center min-w-[60px]">
                                            <div className="font-bold text-sm">3+</div>
                                            <p className="text-[10px] text-gray-400 uppercase font-bold tracking-wider pt-1">Rated for</p>
                                        </div>
                                    </div>

                                    <a 
                                        href={selectedProject.link || '#'} 
                                        target="_blank" 
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center justify-center px-10 py-3 bg-[#01875f] text-white rounded-lg font-bold hover:bg-[#01704f] transition-colors"
                                    >
                                        Install
                                    </a>
                                </>
                            ) : (
                                <div className="space-y-4">
                                    <div className="flex items-center gap-4">
                                        <div className="bg-blue-50 text-blue-700 px-4 py-2 rounded-xl border border-blue-100 flex items-center gap-2">
                                            <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                                            <span className="text-sm font-bold uppercase tracking-wider">{selectedProject.stats || 'Active'}</span>
                                        </div>
                                        <span className="text-xs text-gray-400 font-medium italic">Cannot be installed - Backend Tool</span>
                                    </div>
                                    <div className="flex flex-wrap gap-2">
                                        {selectedProject.techStack?.map(tech => (
                                            <span key={tech} className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-tight">
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* App Screenshots / Media */}
                    {(selectedProject.screenshots || selectedProject.displayType === 'store') && (
                        <div className="mb-10">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-xl font-bold">{selectedProject.displayType === 'store' ? 'Screenshots' : 'Project Showcase'}</h3>
                                <ArrowRight size={20} className="text-gray-400" />
                            </div>
                            <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
                               {selectedProject.screenshots ? selectedProject.screenshots.map((src, i) => (
                                   <div key={i} className="min-w-[12.5rem] md:min-w-[17.5rem] h-auto bg-gray-50 rounded-2xl overflow-hidden border border-gray-100 shadow-sm transition-transform hover:scale-[1.02]">
                                       <img src={src} alt={`Project Media ${i+1}`} className="w-full h-full object-cover" />
                                    </div>
                               )) : (
                                   <div className="w-full h-48 bg-gray-50 rounded-2xl flex items-center justify-center text-gray-300 border-2 border-dashed border-gray-200 italic">
                                       Showcase media coming soon...
                                   </div>
                               )}
                            </div>
                        </div>
                    )}

                    {/* About this app / Project Description */}
                    <div className="mb-10">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-xl font-bold">{selectedProject.displayType === 'store' ? 'About this app' : 'Project Breakdown'}</h3>
                            <ArrowRight size={20} className="text-gray-400" />
                        </div>
                        <p className="text-gray-600 leading-relaxed whitespace-pre-line">
                            {selectedProject.detailedDescription || selectedProject.description}
                        </p>
                        
                        {selectedProject.displayType === 'store' && (
                            <div className="mt-6 flex flex-wrap gap-2">
                               {selectedProject.techStack.map(tech => (
                                   <span key={tech} className="bg-gray-100 text-gray-600 px-3 py-1 rounded-md text-xs font-semibold">{tech}</span>
                               ))}
                            </div>
                        )}
                    </div>

                    {/* Data Safety (Only for store apps) */}
                    {selectedProject.displayType === 'store' && (
                        <div className="mt-8 pt-8 border-t border-gray-100">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-xl font-bold">Data safety</h3>
                                <ArrowRight size={20} className="text-gray-400" />
                            </div>
                            <div className="p-4 rounded-xl border border-gray-100 flex gap-4 items-start">
                                 <Info className="text-[#01875f] flex-shrink-0" size={24} />
                                 <p className="text-sm text-gray-600">
                                    Safety starts with understanding how developers collect and share your data. Data privacy and security practices may vary based on your use, region, and age. The developer provided this information and may update it over time.
                                 </p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
      )}
    </div>
  );
};

export default ProjectsWidget;
