import { useState, useEffect } from 'react';
import TopNav from './components/Dashboard/TopNav';
import HeaderIntro from './components/Dashboard/HeaderIntro';
import TimelineWidget from './components/Dashboard/Widgets/TimelineWidget';
import StatsWidget from './components/Dashboard/Widgets/StatsWidget';
import TimeWidget from './components/Dashboard/Widgets/TimeWidget';
import AvailabilityWidget from './components/Dashboard/Widgets/AvailabilityWidget';
import ProjectsWidget from './components/Dashboard/Widgets/ProjectsWidget';
import ContactModal from './components/Dashboard/ContactModal';

function App() {
  const [isContactOpen, setIsContactOpen] = useState(false);

  useEffect(() => {
    const handleOpenContact = () => setIsContactOpen(true);
    window.addEventListener('openContact', handleOpenContact);
    return () => window.removeEventListener('openContact', handleOpenContact);
  }, []);

  return (
    <div className="min-h-screen bg-white p-4 md:p-8 font-sans selection:bg-[#a3e635] selection:text-black overflow-x-hidden">
      <div className="max-w-[1920px] mx-auto">
        <TopNav />
        
        <HeaderIntro onContactClick={() => setIsContactOpen(true)} />
        
        <ContactModal 
          isOpen={isContactOpen} 
          onClose={() => setIsContactOpen(false)} 
        />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 lg:gap-6 xl:gap-8">
          {/* Left Column - 40% */}
          <div className="md:col-span-12 lg:col-span-5 h-full">
            <TimelineWidget />
          </div>

          {/* Middle Column - 30% */}
          <div className="md:col-span-6 lg:col-span-4 flex flex-col gap-4 lg:gap-6">
            <StatsWidget />
            <TimeWidget />
            <AvailabilityWidget />
          </div>

          {/* Right Column - 30% */}
          <div className="md:col-span-6 lg:col-span-3">
             <ProjectsWidget />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
