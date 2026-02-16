import React, { useState } from 'react';
import { MoreHorizontal, Download } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import resumeData from '../../../data/resume.json';

const TimelineWidget = () => {
    const [hoveredExp, setHoveredExp] = useState(null);

    const experiences = [
        {
            id: 'edu',
            title: "BS Computer Science",
            company: "Lahore Garrison Univ.",
            period: "2020 - 2024",
            tag: "Graduated",
            color: "bg-black",
            textColor: "text-white",
            tagColor: "text-[#a3e635]",
            borderColor: "border-white/5",
            details: [
                "Focused on Core Computer Science Fundamentals",
                "Specialization in Software Engineering and Cloud",
                "Maintained excellent academic record",
                "Active member of tech societies"
            ]
        },
        {
            id: 'intern',
            title: "DevOps Engineer",
            company: "Teczon Labs",
            period: "Jan - Aug 2024",
            tag: "Internship",
            color: "bg-[#a3e635]",
            textColor: "text-black",
            tagColor: "text-black/50",
            borderColor: "border-black/5",
            details: resumeData.experience.find(e => e.company === "Teczon Labs")?.description || []
        },
        {
            id: 'current',
            title: "Flutter & Cloud Dev",
            company: "Vertex360 Hub",
            period: "Sept 2024 - Now",
            tag: "Ongoing",
            color: "bg-[#7dd3fc]",
            textColor: "text-black",
            tagColor: "text-black/50",
            borderColor: "border-black/5",
            details: resumeData.experience.find(e => e.company === "Vertex360")?.description || []
        }
    ];

    return (
        <div id="experience" className="bg-white rounded-[2.5rem] p-10 shadow-[0_10px_40px_rgba(0,0,0,0.03)] h-full relative border border-gray-100/50 group isolate">
            {/* Header Section */}
            <div className="flex items-center justify-between mb-8">
                <div className="flex flex-col gap-3">
                    <h2 className="text-3xl font-black text-[#1a1a1a] tracking-tight">Experience</h2>
                    <div className="flex items-center gap-3">
                        <span className="bg-black text-[#a3e635] px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest">Full-Time</span>
                        <span className="text-gray-400 font-bold text-xs tracking-wide">Teczon Labs — Vertex360</span>
                    </div>
                </div>
                
                <div className="flex items-center gap-2">
                    <a 
                        href="/Saad-ali.pdf" 
                        download="Saad-ali.pdf" 
                        className="bg-gray-50 text-gray-500 px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-black hover:text-white transition-all shadow-sm border border-gray-100"
                    >
                        Download CV
                    </a>
                    <button className="w-10 h-10 flex items-center justify-center bg-gray-50 rounded-xl text-gray-400 hover:bg-gray-100 transition-colors border border-gray-100 shadow-sm">
                         <MoreHorizontal size={18} />
                    </button>
                </div>
            </div>

            {/* Compact Timeline Area */}
            <div className="relative h-[480px] mt-16 px-2">
                {/* Background dashed lines */}
                <div className="absolute top-0 bottom-0 left-[15%] w-px border-l-2 border-dashed border-gray-100 z-0 opacity-50">
                    <span className="absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] font-black text-gray-300 uppercase tracking-[0.3em]">2020</span>
                </div>
                <div className="absolute top-0 bottom-0 left-[45%] w-px border-l-2 border-dashed border-gray-100 z-0 opacity-50">
                    <span className="absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] font-black text-gray-300 uppercase tracking-[0.3em]">Jan '24</span>
                </div>
                <div className="absolute top-0 bottom-0 left-[75%] w-px border-l-2 border-dashed border-gray-100 z-0 opacity-50">
                    <span className="absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] font-black text-gray-300 uppercase tracking-[0.3em]">Sept '24</span>
                </div>
                <div className="absolute top-0 bottom-0 left-[94%] w-px border-l-2 border-dashed border-gray-200/50 z-0 opacity-50">
                    <span className="absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] font-black text-gray-300 uppercase tracking-[0.3em]">Present</span>
                </div>

                {/* Staggered Cards */}
                {experiences.map((exp, idx) => {
                    const isHovered = hoveredExp === exp.id;
                    const posClasses = [
                        "top-2 left-[15%] -translate-x-1/2",
                        "top-[32%] left-[45%] -translate-x-1/2",
                        "top-[64%] left-[75%] -translate-x-1/2"
                    ];

                    return (
                        <div key={exp.id} 
                            className={`absolute ${posClasses[idx]} transition-all duration-300`}
                            style={{ zIndex: isHovered ? 100 : 20 }}
                        >
                            <motion.div 
                                onHoverStart={() => setHoveredExp(exp.id)}
                                onHoverEnd={() => setHoveredExp(null)}
                                whileHover={{ y: -5, scale: 1.02 }}
                                transition={{ type: "spring", stiffness: 400, damping: 25 }}
                                className={`relative ${exp.color} ${exp.textColor} p-6 rounded-[2rem] shadow-2xl border ${exp.borderColor} w-[210px] cursor-pointer will-change-transform`}
                            >
                                <div className="flex justify-between items-center mb-5">
                                    <span className={`${exp.tagColor} text-[9px] font-black uppercase tracking-widest`}>{exp.tag}</span>
                                    <span className={`opacity-40 text-[9px] font-bold`}>{exp.period}</span>
                                </div>
                                <h3 className="text-base font-bold leading-tight mb-2 tracking-tight">{exp.title}</h3>
                                <p className={`opacity-60 text-[11px] font-medium leading-tight`}>{exp.company}</p>

                                {/* Detailed Tasks Popup - Intelligent Positioning (Upwards for the last card) */}
                                <AnimatePresence>
                                    {isHovered && (
                                        <motion.div
                                            initial={{ opacity: 0, scale: 0.95, y: idx === 2 ? -20 : 20 }}
                                            animate={{ opacity: 1, scale: 1, y: 0 }}
                                            exit={{ opacity: 0, scale: 0.95, y: idx === 2 ? -10 : 10 }}
                                            className={`absolute ${idx === 2 ? 'bottom-full mb-6' : 'top-full mt-6'} left-1/2 -translate-x-1/2 md:-translate-x-0 md:left-0 md:right-0 bg-white/95 backdrop-blur-xl p-6 rounded-[2rem] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.35)] border border-gray-100 z-[110] min-w-[280px] pointer-events-none origin-${idx === 2 ? 'bottom' : 'top'}`}
                                        >
                                            <div className="flex items-center gap-3 mb-4 border-b border-gray-50 pb-3">
                                                <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center">
                                                    <div className="w-1.5 h-1.5 rounded-full bg-[#a3e635]" />
                                                </div>
                                                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Achievements</p>
                                            </div>
                                            <ul className="space-y-3">
                                                {exp.details.map((detail, i) => (
                                                    <li key={i} className="flex gap-3 items-start">
                                                        <div className="w-1.5 h-1.5 rounded-full bg-[#a3e635] mt-1.5 flex-shrink-0" />
                                                        <span className="text-[11px] text-gray-700 font-bold leading-relaxed">{detail}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        </div>
                    );
                })}
            </div>

            {/* Footer Stats */}
            <div className="mt-12 flex items-center gap-4 relative z-10">
                <div className="bg-black text-white p-5 rounded-[2rem] flex items-center gap-3 flex-1 shadow-xl relative overflow-hidden border border-white/5">
                    <div className="absolute top-0 right-0 w-16 h-16 bg-[#a3e635]/10 rounded-full -translate-y-1/2 translate-x-1/2" />
                    <div className="w-10 h-10 rounded-full border-2 border-[#a3e635] flex items-center justify-center font-black text-[#a3e635] text-sm">4+</div>
                    <div>
                        <div className="text-sm font-black tracking-tight">Active Projects</div>
                        <div className="text-[9px] text-gray-500 font-bold uppercase mt-0.5">In Progress</div>
                    </div>
                </div>
                
                <div className="bg-gray-50 p-5 rounded-[2rem] flex items-center gap-3 flex-1 border border-gray-100 shadow-sm">
                    <div className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center font-black text-gray-400 text-sm">10+</div>
                    <div>
                        <div className="text-sm font-black text-gray-500 tracking-tight">Completed</div>
                        <div className="text-[9px] text-gray-400 font-bold uppercase mt-0.5">Success Rate</div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TimelineWidget;
