import React from 'react';
import { MoreHorizontal, Calendar, MapPin, Briefcase } from 'lucide-react';
import resumeData from '../../../data/resume.json';

const TimelineWidget = () => {
    const experiences = resumeData.experience;

    return (
        <div id="experience" className="bg-white rounded-[2.5rem] p-10 shadow-[0_10px_40px_rgba(0,0,0,0.03)] h-full relative border border-gray-100 transition-all duration-300">
            {/* Professional Header Section */}
            <div className="flex items-center justify-between mb-12">
                <div>
                    <h2 className="text-4xl font-black text-gray-900 tracking-tight">Experience</h2>
                    <p className="text-gray-400 text-sm mt-2 font-medium">My professional journey & milestones</p>
                </div>
                
                <div className="flex items-center gap-4">
                    <a 
                        href="/Saad-ali.pdf" 
                        download="Saad-ali.pdf" 
                        className="bg-black text-white px-7 py-3 rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-gray-800 transition-all shadow-lg shadow-gray-200"
                    >
                        Download Resume
                    </a>
                </div>
            </div>

            {/* Modern Vertical Timeline - The Professional Standard */}
            <div className="relative space-y-8">
                {/* Visual Connector Line */}
                <div className="absolute left-[31px] top-4 bottom-4 w-px bg-gradient-to-b from-[#a3e635] via-gray-100 to-transparent md:block" />

                {/* Experience Item 1: Current Role */}
                <div className="group relative flex gap-8">
                    <div className="relative z-10">
                        <div className="w-16 h-16 bg-black rounded-2xl flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-300">
                            <Briefcase size={24} className="text-[#a3e635]" />
                        </div>
                        <div className="absolute -top-1 -right-1 w-4 h-4 bg-[#a3e635] rounded-full border-4 border-white animate-pulse" />
                    </div>
                    
                    <div className="flex-1 bg-gray-50/50 rounded-[2rem] p-8 border border-transparent hover:border-[#a3e635]/20 hover:bg-white hover:shadow-2xl hover:shadow-black/5 transition-all duration-300">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                            <div>
                                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#a3e635] mb-2 block">Sept 2024 — Present</span>
                                <h3 className="text-xl font-black text-gray-900 mb-1">Flutter & Cloud Developer</h3>
                                <div className="flex items-center gap-2 text-gray-500 text-sm font-bold">
                                    <span>Vertex360</span>
                                    <span className="w-1 h-1 bg-gray-300 rounded-full" />
                                    <span>Full-time</span>
                                </div>
                            </div>
                            <div className="px-5 py-2 bg-black text-white rounded-xl text-[10px] font-black uppercase tracking-widest self-start md:self-center">
                                Current Role
                            </div>
                        </div>
                        <p className="text-gray-500 text-sm leading-relaxed max-w-2xl">
                            Specializing in cross-platform development and cloud-native solutions, driving high-impact digital transformations.
                        </p>
                    </div>
                </div>

                {/* Experience Item 2: Internship */}
                <div className="group relative flex gap-8">
                    <div className="relative z-10">
                        <div className="w-16 h-16 bg-white border border-gray-100 rounded-2xl flex items-center justify-center shadow-sm group-hover:scale-110 group-hover:bg-black transition-all duration-300">
                            <Briefcase size={24} className="text-gray-400 group-hover:text-[#a3e635]" />
                        </div>
                    </div>
                    
                    <div className="flex-1 bg-gray-50/30 rounded-[2rem] p-8 border border-transparent hover:border-gray-200 hover:bg-white hover:shadow-xl transition-all duration-300">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                            <div>
                                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-2 block">Jan — Aug 2024</span>
                                <h3 className="text-xl font-black text-gray-900 mb-1">DevOps Engineer</h3>
                                <div className="flex items-center gap-2 text-gray-500 text-sm font-bold">
                                    <span>Teczon Labs</span>
                                    <span className="w-1 h-1 bg-gray-300 rounded-full" />
                                    <span>Internship</span>
                                </div>
                            </div>
                        </div>
                        <p className="text-gray-500 text-sm leading-relaxed max-w-2xl">
                            Implemented CI/CD pipelines and infrastructure as code, optimizing deployment workflows and system reliability.
                        </p>
                    </div>
                </div>

                {/* Experience Item 3: Graduation */}
                <div className="group relative flex gap-8">
                    <div className="relative z-10">
                        <div className="w-16 h-16 bg-white border border-gray-100 rounded-2xl flex items-center justify-center shadow-sm group-hover:scale-110 group-hover:bg-black transition-all duration-300">
                            <Briefcase size={24} className="text-gray-400 group-hover:text-[#a3e635]" />
                        </div>
                    </div>
                    
                    <div className="flex-1 bg-gray-50/30 rounded-[2rem] p-8 border border-transparent hover:border-gray-200 hover:bg-white hover:shadow-xl transition-all duration-300">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                            <div>
                                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-2 block">2020 — 2024</span>
                                <h3 className="text-xl font-black text-gray-900 mb-1">BS in Computer Science</h3>
                                <div className="flex items-center gap-2 text-gray-500 text-sm font-bold">
                                    <span>Lahore Garrison University</span>
                                    <span className="w-1 h-1 bg-gray-300 rounded-full" />
                                    <span>Graduate</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Professional Stats Footer */}
            <div className="mt-12 pt-8 border-t border-gray-50 flex flex-wrap gap-8 items-center">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#a3e635]/10 flex items-center justify-center">
                        <span className="text-[#a3e635] font-black text-sm">2+</span>
                    </div>
                    <span className="text-sm font-bold text-gray-600">Active Collaborations</span>
                </div>
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
                        <span className="text-gray-400 font-black text-sm">5+</span>
                    </div>
                    <span className="text-sm font-bold text-gray-600">Complex Projects Completed</span>
                </div>
            </div>
        </div>
    );
};

export default TimelineWidget;
