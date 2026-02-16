import React from 'react';
import { Github, ExternalLink, ArrowUpRight } from 'lucide-react';

const ProjectCard = ({ project }) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow group">
      <div className="flex justify-between items-start mb-4">
        <div className="p-3 bg-green-50 rounded-xl text-green-600 group-hover:bg-green-600 group-hover:text-white transition-colors">
          <Github size={24} />
        </div>
        <a href={project.link} className="p-2 text-gray-400 hover:text-gray-900 transition-colors">
          <ArrowUpRight size={20} />
        </a>
      </div>

      <h3 className="font-bold text-lg text-gray-800 mb-2">{project.title}</h3>
      <p className="text-gray-500 text-sm mb-4 line-clamp-2">{project.description}</p>

      <div className="flex flex-wrap gap-2 mt-auto">
        {project.techStack.map((tech, index) => (
          <span key={index} className="px-2.5 py-1 bg-gray-50 text-gray-600 text-xs rounded-lg font-medium border border-gray-100">
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
};

export default ProjectCard;
