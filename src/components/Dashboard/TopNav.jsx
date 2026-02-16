import React from 'react';

const TopNav = () => {
  return (
    <div className="flex justify-center w-full mb-12 md:mb-16">
      {/* Premium Centered Navigation Pills */}
      <div className="flex items-center p-1.5 bg-gray-100/50 backdrop-blur-md rounded-full border border-gray-200/50 shadow-inner">
        <div className="bg-black text-white px-6 py-2.5 rounded-full font-bold shadow-lg flex items-center gap-2 whitespace-nowrap text-sm md:text-base cursor-default">
          <div className="w-2 h-2 bg-[#a3e635] rounded-full animate-pulse" />
          SaadHub
        </div>
        
        <div className="h-6 w-[1px] bg-gray-300 mx-2" />

        <div className="flex items-center gap-1 overflow-x-auto no-scrollbar px-1">
          {[
            { name: 'Dashboard', id: 'top' },
            { name: 'About', id: 'about-me' },
            { name: 'Experience', id: 'experience' },
            { name: 'Skills', id: 'skills' },
            { name: 'Projects', id: 'projects' }
          ].map((item) => (
            <button 
              key={item.id} 
              onClick={() => {
                const element = item.id === 'top' ? window.scrollTo({ top: 0, behavior: 'smooth' }) : document.getElementById(item.id);
                if (element && item.id !== 'top') {
                  element.scrollIntoView({ behavior: 'smooth', block: 'center' });
                  element.classList.add('section-highlight');
                  setTimeout(() => {
                    element.classList.remove('section-highlight');
                  }, 1500);
                }
              }}
              className="px-6 py-2.5 rounded-full text-sm md:text-base font-semibold text-gray-500 hover:text-black hover:bg-white transition-all duration-300 active:scale-95 whitespace-nowrap"
            >
              {item.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TopNav;
