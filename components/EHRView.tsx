import React, { useState } from 'react';
import { ChevronDown, CheckCircle2, AlertCircle } from 'lucide-react';

const EHRView: React.FC = () => {
  const [selectedEHR, setSelectedEHR] = useState('');

  return (
    <div className="flex flex-col items-center justify-center h-full bg-[#000000] p-6 animate-in fade-in duration-500">
      
      {/* Central Card */}
      <div className="w-full max-w-[500px] bg-[#121212] border border-[#333] rounded-2xl p-8 shadow-2xl">
            
            <h1 className="text-lg font-bold text-white mb-2">Connect EHR</h1>
            <p className="text-sm text-gray-500 mb-8">Choose your EHR system, then click "Connect" to enable seamless integration.</p>

            {/* Selection Form */}
            <div className="mb-8">
               <label className="block text-xs font-semibold text-gray-400 mb-2">Select EHR</label>
               <div className="relative mb-4">
                  <select 
                    className="w-full appearance-none bg-[#0a0a0a] border border-[#333] text-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-gray-500 transition-colors"
                    value={selectedEHR}
                    onChange={(e) => setSelectedEHR(e.target.value)}
                  >
                    <option value="" disabled>Select EHR</option>
                    <option value="epic">Epic Systems</option>
                    <option value="cerner">Cerner / Oracle Health</option>
                    <option value="athena">AthenaHealth</option>
                    <option value="allscripts">Allscripts / Veradigm</option>
                  </select>
                  <ChevronDown className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-500 pointer-events-none" size={16} />
               </div>
               
               <button className="w-full bg-white hover:bg-gray-100 text-black font-semibold py-3 rounded-lg transition-colors text-sm">
                  Connect EHR
               </button>
            </div>

            {/* Connected List */}
            <div>
               <div className="flex items-center justify-between mb-4 border-b border-[#333] pb-2">
                  <span className="text-xs font-semibold text-gray-400">Connected EHR</span>
               </div>
               
               {/* Table Header */}
               <div className="grid grid-cols-12 gap-4 text-[10px] font-bold text-gray-600 uppercase tracking-wider mb-2 px-2">
                  <div className="col-span-5">Name</div>
                  <div className="col-span-4">Status</div>
                  <div className="col-span-3 text-right">Action</div>
               </div>

               {/* Rows */}
               <div className="space-y-2">
                  {/* Row 1: Connected */}
                  <div className="grid grid-cols-12 gap-4 items-center p-3 rounded-lg border border-transparent hover:border-[#333] hover:bg-white/5 transition-colors">
                     <div className="col-span-5 text-sm font-medium text-gray-300">HealthCare</div>
                     <div className="col-span-4">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-green-900/20 text-green-400 text-[10px] font-medium border border-green-900/50">
                           Connected
                        </span>
                     </div>
                     <div className="col-span-3 text-right">
                        <button className="text-xs font-medium text-red-400 hover:text-red-300 transition-colors bg-red-900/10 hover:bg-red-900/20 px-3 py-1.5 rounded-md">
                           Disconnect
                        </button>
                     </div>
                  </div>

                  {/* Row 2: Disconnected */}
                  <div className="grid grid-cols-12 gap-4 items-center p-3 rounded-lg border border-transparent hover:border-[#333] hover:bg-white/5 transition-colors">
                     <div className="col-span-5 text-sm font-medium text-gray-300">Clinical Center</div>
                     <div className="col-span-4">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-red-900/20 text-red-400 text-[10px] font-medium border border-red-900/50">
                           Disconnected
                        </span>
                     </div>
                     <div className="col-span-3 text-right">
                        <button className="text-xs font-medium text-gray-300 bg-[#1F1F1F] border border-[#333] hover:bg-[#2A2A2A] px-3 py-1.5 rounded-md transition-colors">
                           Connect
                        </button>
                     </div>
                  </div>
               </div>

            </div>
      </div>
    </div>
  );
};
export default EHRView;