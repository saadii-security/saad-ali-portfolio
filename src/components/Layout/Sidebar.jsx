import React from 'react';
import { Home, Folder, Briefcase, Mail, Settings, User } from 'lucide-react';

const Sidebar = () => {
  const navItems = [
    { icon: <Home size={20} />, label: 'Dashboard', active: true },
    { icon: <Folder size={20} />, label: 'Projects', active: false },
    { icon: <Briefcase size={20} />, label: 'Experience', active: false },
    { icon: <User size={20} />, label: 'Profile', active: false },
    { icon: <Mail size={20} />, label: 'Contact', active: false },
  ];

  return (
    <div className="h-screen w-64 bg-white border-r border-gray-200 flex flex-col fixed left-0 top-0">
      <div className="p-6">
        <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
          <span className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center text-white text-lg">S</span>
          SaadHub
        </h1>
      </div>

      <nav className="flex-1 px-4 mt-4 space-y-2">
        {navItems.map((item, index) => (
          <button
            key={index}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
              item.active
                ? 'bg-black text-white'
                : 'text-gray-500 hover:bg-gray-100 hover:text-gray-900'
            }`}
          >
            {item.icon}
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-gray-100">
        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-500 hover:bg-gray-100 hover:text-gray-900 transition-colors">
          <Settings size={20} />
          <span className="font-medium">Settings</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
