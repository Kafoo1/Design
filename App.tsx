import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import AmbientView from './components/AmbientView';
import EHRView from './components/EHRView';
import ScheduleView from './components/ScheduleView';
import PersonalizationView from './components/PersonalizationView';
import { PanelLeftOpen } from './components/Icon';
import { MOCK_PATIENTS } from './lib/mock-data';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState('Ambient');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  
  // Theme Init (Force Dark for this prototype as per screens)
  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  const renderContent = () => {
      switch (activeView) {
          case 'Ambient':
              return <AmbientView />;
          case 'Schedule':
              return <ScheduleView />;
          case 'EHR':
              return <EHRView />;
          case 'Personalization':
              return <PersonalizationView />;
          default:
              return <div className="flex items-center justify-center h-full text-gray-500">View not implemented: {activeView}</div>;
      }
  };

  return (
    <div className="flex h-screen bg-[#000000] text-[#ECECEC] font-sans overflow-hidden">
      
      {/* Sidebar */}
      <Sidebar 
        isOpen={sidebarOpen} 
        toggleSidebar={() => setSidebarOpen(!sidebarOpen)} 
        activeView={activeView}
        onChangeView={setActiveView}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col h-full relative w-full">
        
        {/* Toggle Sidebar Button (Visible when sidebar is closed) */}
        {!sidebarOpen && (
           <div className="absolute top-3 left-4 z-10">
              <button 
                onClick={() => setSidebarOpen(true)} 
                className="p-2 bg-[#121212] rounded-lg text-gray-400 hover:text-white border border-[#333]"
                title="Open Sidebar"
              >
                 <PanelLeftOpen size={20} />
              </button>
           </div>
        )}
        
        {/* Render View */}
        <div className="flex-1 h-full overflow-hidden">
            {renderContent()}
        </div>

      </div>
    </div>
  );
};

export default App;