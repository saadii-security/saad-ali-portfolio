import React from 'react';
import { Briefcase, GraduationCap, Calendar } from 'lucide-react';
import resumeData from '../../data/resume.json';

const ExperienceList = () => {
  const { experience, education } = resumeData;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
      <h3 className="font-bold text-lg text-gray-800 mb-6 flex items-center gap-2">
        <Briefcase size={20} className="text-green-600" />
        Experience
      </h3>
      
      <div className="space-y-8 relative pl-2">
        {/* Timeline Line */}
        <div className="absolute left-2.5 top-2 bottom-2 w-0.5 bg-gray-100"></div>

        {experience.map((exp, index) => (
          <div key={index} className="relative pl-8">
            <div className="absolute left-0 top-1.5 w-5 h-5 bg-white border-2 border-green-500 rounded-full z-10"></div>
            
            <div className="mb-1 flex flex-col sm:flex-row sm:items-center sm:justify-between">
              <h4 className="font-bold text-gray-800">{exp.role}</h4>
              <span className="text-xs font-medium bg-green-50 text-green-700 px-2.5 py-1 rounded-full w-fit mt-1 sm:mt-0">
                {exp.period}
              </span>
            </div>
            
            <p className="text-green-600 font-medium text-sm mb-2">{exp.company}</p>
            
            <ul className="list-disc list-inside space-y-1">
              {exp.description.map((desc, i) => (
                <li key={i} className="text-gray-500 text-sm leading-relaxed pl-1 marker:text-gray-300">
                  {desc}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-10 pt-8 border-t border-gray-100">
        <h3 className="font-bold text-lg text-gray-800 mb-6 flex items-center gap-2">
            <GraduationCap size={20} className="text-green-600" />
            Education
        </h3>
        
        <div className="space-y-6">
            {education.map((edu, index) => (
                <div key={index} className="flex items-start gap-4">
                    <div className="p-2.5 bg-gray-50 text-gray-400 rounded-xl">
                        <GraduationCap size={20} />
                    </div>
                    <div>
                        <h4 className="font-bold text-gray-800 text-sm">{edu.degree}</h4>
                        <p className="text-gray-500 text-sm">{edu.institution}</p>
                        <div className="flex items-center gap-1 mt-1 text-xs text-gray-400">
                            <Calendar size={12} />
                            {edu.period}
                        </div>
                    </div>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default ExperienceList;
