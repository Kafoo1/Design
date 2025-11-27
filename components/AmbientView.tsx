
import React, { useState } from 'react';
import { 
  Search, 
  Mic, 
  FileText, 
  PlayCircle,
  Filter,
  Edit,
  Cloud,
  ChevronDown,
  Copy,
  Sparkles,
  Send,
  MoreHorizontal
} from 'lucide-react';

const AmbientView: React.FC = () => {
  const [activeTab, setActiveTab] = useState('Note');
  const [isRecording, setIsRecording] = useState(false);

  // Mock list for the left sidebar
  const historyItems = [
    { id: 1, title: 'The patient reports a severe headache', time: '12:30pm', date: 'Fri Apr 4', active: true },
    { id: 2, title: 'Id eius ut at doloremque repellendus et excepturi.', time: '12:30pm', date: 'Fri Apr 4', active: false },
    { id: 3, title: 'Consequuntur magni at et voluptate atque libero blanditiis', time: '12:30pm', date: 'Fri Apr 4', active: false, star: true },
    { id: 4, title: 'Odit reiciendis ut expedita est odio', time: '12:30pm', date: 'Fri Apr 3', active: false },
    { id: 5, title: 'Consequuntur magni at et voluptate atque libero blanditiis', time: '12:30pm', date: 'Fri Apr 3', active: false, star: true },
    { id: 6, title: 'Temporibus facere autem molestiae enim non.', time: '12:30pm', date: 'Fri Apr 3', active: false },
  ];

  return (
    <div className="flex h-full bg-[var(--bg-primary)]">
      
      {/* 2. SECONDARY SIDEBAR (List) */}
      <div className="w-[320px] flex flex-col border-r border-[var(--border-color)] bg-[#F8F7F5] dark:bg-[#121212]">
        
        {/* Header */}
        <div className="p-4 border-b border-[var(--border-color)]">
             <div className="flex items-center justify-between mb-4">
                 <span className="text-sm font-bold text-[var(--text-primary)]">Ambient Mode</span>
                 <div className="flex items-center gap-2">
                     <button className="flex items-center gap-2 px-2 py-1 bg-black/5 dark:bg-white/10 rounded-md text-[11px] font-medium text-[var(--text-primary)]">
                         <div className="w-4 h-4 rounded-full bg-gray-300 dark:bg-gray-600 flex items-center justify-center text-[8px]">JD</div>
                         John D.
                         <ChevronDown size={10} />
                     </button>
                     <button className="p-1.5 hover:bg-black/5 dark:hover:bg-white/10 rounded-md">
                         <Search size={14} className="text-[var(--text-secondary)]" />
                     </button>
                     <button className="p-1.5 hover:bg-black/5 dark:hover:bg-white/10 rounded-md">
                         <Filter size={14} className="text-[var(--text-secondary)]" />
                     </button>
                 </div>
             </div>
             
             {/* Recording Trigger */}
             <div className="relative h-[42px]">
                 {isRecording ? (
                     <div 
                        onClick={() => setIsRecording(false)}
                        className="absolute inset-0 flex items-center justify-center gap-3 bg-[#DA7756]/10 border border-[#DA7756]/30 text-[#DA7756] rounded-lg cursor-pointer transition-all duration-300"
                     >
                         <div className="flex items-center gap-1">
                             <div className="w-1 h-3 bg-[#DA7756] rounded-full animate-[bounce_1s_infinite_0ms]"></div>
                             <div className="w-1 h-4 bg-[#DA7756] rounded-full animate-[bounce_1s_infinite_200ms]"></div>
                             <div className="w-1 h-2 bg-[#DA7756] rounded-full animate-[bounce_1s_infinite_400ms]"></div>
                         </div>
                         <span className="text-xs font-bold animate-pulse">Recording...</span>
                     </div>
                 ) : (
                    <button 
                        onClick={() => setIsRecording(true)}
                        className="absolute inset-0 w-full bg-white dark:bg-white text-black rounded-lg shadow-sm border border-gray-200 font-semibold text-xs flex items-center justify-center gap-2 hover:bg-gray-50 transition-all active:scale-95"
                    >
                        <Mic size={14} />
                        Start New Recording
                    </button>
                 )}
             </div>
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto custom-scrollbar">
            {/* Date Group 1 */}
            <div>
                <div className="px-4 py-2 text-[10px] font-bold text-[var(--text-secondary)] uppercase tracking-wider bg-black/5 dark:bg-white/5">Fri Apr 4</div>
                {historyItems.slice(0, 3).map(item => (
                    <div 
                        key={item.id}
                        className={`
                            px-4 py-4 border-b border-[var(--border-color)] cursor-pointer group hover:bg-black/5 dark:hover:bg-white/5 transition-colors
                            ${item.active ? 'bg-white dark:bg-[#1A1A19]' : ''}
                        `}
                    >
                        <div className="flex items-start gap-3">
                            <FileText size={16} className={`mt-0.5 ${item.active ? 'text-[var(--text-primary)]' : 'text-[var(--text-secondary)]'}`} />
                            <div className="flex-1 min-w-0">
                                <div className={`text-xs font-medium leading-snug mb-1 ${item.active ? 'text-[var(--text-primary)]' : 'text-[var(--text-secondary)] group-hover:text-[var(--text-primary)]'}`}>
                                    {item.title}
                                </div>
                                <div className="flex items-center justify-between text-[10px] text-[var(--text-secondary)]">
                                    <span>{item.time}</span>
                                    {item.star && <Sparkles size={10} className="fill-[var(--text-secondary)]" />}
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Date Group 2 */}
            <div>
                <div className="px-4 py-2 text-[10px] font-bold text-[var(--text-secondary)] uppercase tracking-wider bg-black/5 dark:bg-white/5">Fri Apr 3</div>
                {historyItems.slice(3).map(item => (
                    <div 
                        key={item.id}
                        className="px-4 py-4 border-b border-[var(--border-color)] cursor-pointer group hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
                    >
                        <div className="flex items-start gap-3">
                            <FileText size={16} className="mt-0.5 text-[var(--text-secondary)]" />
                            <div className="flex-1 min-w-0">
                                <div className="text-xs font-medium leading-snug mb-1 text-[var(--text-secondary)] group-hover:text-[var(--text-primary)]">
                                    {item.title}
                                </div>
                                <div className="flex items-center justify-between text-[10px] text-[var(--text-secondary)]">
                                    <span>{item.time}</span>
                                    {item.id === 4 && <PlayCircle size={12} />}
                                    {item.star && <Sparkles size={10} className="fill-[var(--text-secondary)]" />}
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
      </div>

      {/* 3. MAIN WORKSPACE (Right) */}
      <div className={`flex-1 flex flex-col h-full bg-[#1C1C1C] text-[#ECECEC] transition-all duration-500`}>
         
         {/* Audio Visualizer Overlay (When Recording) */}
         {isRecording && (
             <div className="h-32 bg-[#151515] border-b border-[#333] flex items-center justify-center animate-in slide-in-from-top-4 fade-in duration-500">
                 <div className="flex flex-col items-center gap-3">
                    <div className="flex items-center gap-1.5 h-12">
                         {[...Array(12)].map((_, i) => (
                             <div 
                                key={i} 
                                className="w-1.5 bg-[#DA7756] rounded-full animate-pulse"
                                style={{
                                    height: `${Math.random() * 100}%`,
                                    animationDuration: `${0.5 + Math.random()}s`
                                }}
                             ></div>
                         ))}
                    </div>
                    <span className="text-xs font-mono text-[#DA7756]">LISTENING...</span>
                 </div>
             </div>
         )}

         {/* Workspace Header */}
         <div className="h-14 px-6 border-b border-[#333] flex items-center justify-between bg-[#1C1C1C]">
            <div className="flex items-center gap-3">
                <span className="text-sm font-medium">45 year old male with headache</span>
                <Edit size={14} className="text-gray-500 cursor-pointer hover:text-white" />
            </div>
            <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 text-[11px] text-gray-500">
                    <Cloud size={14} />
                    Changes Saved
                </div>
                <button className="p-1.5 hover:bg-white/10 rounded-md">
                    <MoreHorizontal size={16} />
                </button>
            </div>
         </div>

         {/* Tabs */}
         <div className="px-6 border-b border-[#333] flex gap-6 bg-[#1C1C1C]">
            {['Note', 'After Visit Summary'].map(tab => (
                <button 
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`
                        py-3 text-xs font-semibold border-b-2 transition-colors
                        ${activeTab === tab ? 'border-white text-white' : 'border-transparent text-gray-500 hover:text-gray-300'}
                    `}
                >
                    {tab}
                </button>
            ))}
         </div>

         {/* Content Area */}
         <div className={`flex-1 overflow-y-auto custom-scrollbar p-6 space-y-6 transition-all duration-500 ${isRecording ? 'opacity-50 grayscale-[0.5]' : 'opacity-100'}`}>
            
            {/* Transcript Section */}
            <div className="border border-[#333] rounded-lg bg-[#252525]">
                <div className="px-4 py-3 border-b border-[#333] flex items-center justify-between">
                    <span className="text-xs font-medium text-gray-400">Transcript</span>
                    <div className="flex items-center gap-3">
                         <div className="flex items-center gap-1 text-[11px] text-gray-400 cursor-pointer hover:text-white">
                            <Copy size={12} /> Copy
                         </div>
                         <div className="flex items-center gap-1 text-[11px] text-gray-400 cursor-pointer hover:text-white">
                            <Edit size={12} /> Edit
                         </div>
                         <ChevronDown size={14} className="text-gray-400" />
                    </div>
                </div>
            </div>

            {/* Visit Summary Section */}
            <div>
                 <div className="flex items-center justify-between mb-2">
                     <span className="text-xs font-medium text-gray-400">Visit Summary [Provider Reference]</span>
                     <div className="flex items-center gap-1 text-[11px] text-gray-400 cursor-pointer hover:text-white">
                        <Copy size={12} /> Copy
                     </div>
                 </div>
                 <div className="text-xs leading-relaxed text-gray-400 border border-[#333] rounded-lg p-4 bg-[#252525]">
                    45-year-old male presenting with a history of persistent chest pain following a recent motor vehicle accident. The CT scan reveals no fractures or significant soft tissue injuries in the thoracic region. The heart size appears normal, and no signs of pleural effusion are detected. There is minimal soft tissue swelling around the left shoulder joint. No acute findings in the abdominal region. Both lungs show clear fields with no consolidation.. <span className="text-white underline cursor-pointer">see more</span>
                 </div>
            </div>

            {/* Note Controls */}
            <div className="flex items-center justify-between py-2 border-t border-[#333] mt-2">
                <span className="text-sm font-medium">Note</span>
                <div className="flex items-center gap-4 text-xs font-medium">
                     <button className="flex items-center gap-2 text-gray-400 hover:text-white"><Copy size={14} /> Copy</button>
                     <button className="flex items-center gap-2 text-gray-400 hover:text-white"><Sparkles size={14} /> Regenerate</button>
                     <button className="flex items-center gap-2 text-gray-400 hover:text-white"><Mic size={14} /> Regen w/ Add</button>
                     <button className="flex items-center gap-2 text-gray-400 hover:text-white"><Send size={14} /> Send <ChevronDown size={12}/></button>
                </div>
            </div>

            {/* SOAP Cards */}
            {['Subjective (S)', 'Objective (O)', 'Assessment (A)'].map((section, idx) => (
                <div key={idx} className="bg-[#1F1F1F] border border-[#333] rounded-xl p-4">
                    <div className="flex items-center justify-between mb-4">
                        <span className="text-sm font-bold text-gray-200">{section}</span>
                        <div className="flex items-center gap-3">
                             <button className="flex items-center gap-1 text-[11px] text-gray-400 hover:text-white bg-[#2A2A2A] px-2 py-1 rounded">
                                 <Edit size={10} /> Refine <ChevronDown size={10} />
                             </button>
                             <button className="flex items-center gap-1 text-[11px] text-gray-400 hover:text-white">
                                 <Copy size={12} /> Copy
                             </button>
                        </div>
                    </div>
                    
                    <div className="space-y-3 text-xs text-gray-400 leading-relaxed pl-1">
                        {section.includes('Subjective') && (
                            <>
                                <div>
                                    <div className="font-semibold text-gray-300 mb-1">Patient Details:</div>
                                    <ul className="list-disc pl-4 space-y-1">
                                        <li>[Age]-year-old [Gender], [Reason for imaging study]</li>
                                    </ul>
                                </div>
                                <div>
                                    <div className="font-semibold text-gray-300 mb-1">History of Present Illness</div>
                                    <ul className="list-disc pl-4 space-y-1">
                                        <li>The patient did not mention any other symptoms or concerns besides the headache.</li>
                                        <li>The patient did not provide information on the duration, intensity, or triggering factors of the headache.</li>
                                        <li>The patient expressed concern about insurance coverage, as they recently changed insurance companies.</li>
                                    </ul>
                                </div>
                            </>
                        )}
                         {section.includes('Objective') && (
                            <ul className="list-disc pl-4 space-y-1">
                                <li>The physician plans to conduct a history and physical examination to determine the cause of the patient's headache. No objective findings were reported in the dialogue.</li>
                            </ul>
                        )}
                         {section.includes('Assessment') && (
                             <div className="italic text-gray-500">Assessment details would be generated here...</div>
                        )}
                    </div>
                </div>
            ))}

         </div>
      </div>

    </div>
  );
};

export default AmbientView;
