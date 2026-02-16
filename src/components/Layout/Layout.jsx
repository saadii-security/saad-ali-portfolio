import React from 'react';
import Sidebar from './Sidebar';

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen bg-gray-50/50">
      <Sidebar />
      <div className="pl-64">
        <header className="h-20 bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-10 flex items-center justify-between px-8">
          <h2 className="text-xl font-bold text-gray-800">My Dashboard</h2>
          <div className="flex items-center gap-4">
             <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden border-2 border-white shadow-sm hover:scale-105 transition-transform cursor-pointer">
              <img 
                src="https://api.dicebear.com/7.x/avataaars/svg?seed=Saad" 
                alt="Profile"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </header>
        <main className="p-8 max-w-7xl mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;
