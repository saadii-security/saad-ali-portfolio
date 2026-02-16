import React from 'react';
import resumeData from '../../data/resume.json';

const SkillChart = () => {
  const { skills } = resumeData;
  const allSkills = [
      ...skills.languages.map(s => ({ name: s, level: 90, category: 'Language' })),
      ...skills.cloud.map(s => ({ name: s, level: 85, category: 'Cloud' })),
      ...skills.devops.map(s => ({ name: s, level: 80, category: 'DevOps' }))
  ].slice(0, 6); // Just showing top 6 for the dashboard widget

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-bold text-lg text-gray-800">Top Skills</h3>
        <button className="text-sm text-green-600 font-medium hover:text-green-700">View All</button>
      </div>

      <div className="space-y-5">
        {allSkills.map((skill, index) => (
          <div key={index}>
            <div className="flex justify-between text-sm mb-1.5">
              <span className="text-gray-700 font-medium">{skill.name}</span>
              <span className="text-gray-400 text-xs">{skill.category}</span>
            </div>
            <div className="h-2.5 w-full bg-gray-100 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gray-900 rounded-full relative"
                style={{ width: `${skill.level}%` }}
              >
                  {/* shine effect */}
                  <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-50"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SkillChart;
