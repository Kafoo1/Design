
import React, { useState, useEffect } from 'react';
import { 
  Search, 
  ChevronDown, 
  ChevronLeft, 
  ChevronRight, 
  Calendar as CalendarIcon, 
  Filter,
  MoreHorizontal,
  Edit,
  ChevronUp,
  Plus,
  User
} from 'lucide-react';
import { MOCK_PATIENTS } from '../lib/mock-data';

const ScheduleView: React.FC = () => {
  const [selectedDate, setSelectedDate] = useState('12');
  const [selectedPatient, setSelectedPatient] = useState<typeof MOCK_PATIENTS[0] | null>(MOCK_PATIENTS[0]);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [selectedAccount, setSelectedAccount] = useState('John Doe');

  // Filter patients by date
  const filteredPatients = MOCK_PATIENTS.filter(p => p.date === selectedDate);

  // Calendar Days
  const days = [
      { day: 'S', date: '11', disabled: true },
      { day: 'M', date: '12', disabled: false },
      { day: 'T', date: '13', disabled: false },
      { day: 'W', date: '14', disabled: true },
      { day: 'T', date: '15', disabled: true },
      { day: 'F', date: '16', disabled: true },
  ];

  const getStatusColor = (status: string) => {
      switch(status) {
          case 'Completed': return 'bg-green-900/30 text-green-400 border-green-900/50';
          case 'In Progress': return 'bg-yellow-900/30 text-yellow-400 border-yellow-900/50';
          case 'Not Started': return 'bg-red-900/30 text-red-400 border-red-900/50';
          default: return 'bg-gray-800 text-gray-400 border-gray-700';
      }
  };

  const getDotColor = (status: string) => {
    switch(status) {
        case 'Completed': return 'bg-green-400';
        case 'In Progress': return 'bg-yellow-400';
        case 'Not Started': return 'bg-red-400';
        default: return 'bg-gray-400';
    }
  };

  return (
    <div className="flex h-full bg-[#121212] text-[#ECECEC] font-sans">
      
      {/* 1. LEFT PANEL (List & Filters) */}
      <div className="w-[360px] flex flex-col border-r border-[#333] bg-[#0F0F0F]">
         
         {/* Header */}
         <div className="px-5 py-4 border-b border-[#333] flex items-center justify-between bg-[#121212]">
             <span className="text-base font-bold">Schedule</span>
             <button className="text-gray-500 hover:text-white transition-colors">
                 <Filter size={18} />
             </button>
         </div>

         {/* Search */}
         <div className="px-5 py-3 border-b border-[#333]">
             <div className="relative">
                 <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={14} />
                 <input 
                    type="text" 
                    placeholder="Search patient, appointments" 
                    className="w-full bg-[#1F1F1F] border border-[#333] rounded-lg pl-9 pr-3 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-gray-500 transition-colors"
                 />
             </div>
         </div>

         {/* Filters */}
         <div className="px-5 py-4 border-b border-[#333] space-y-3 bg-[#121212]">
             <div className="flex items-center justify-between text-xs font-semibold text-gray-400">
                 <span>Additional Filters</span>
                 <span className="text-[10px] cursor-pointer hover:text-white flex items-center gap-1">Hide <ChevronUp size={10}/></span>
             </div>
             
             {/* Account Dropdown */}
             <div className="flex items-center gap-2 relative">
                 <label className="text-xs text-gray-500 w-12">Account</label>
                 <div className="flex-1 relative">
                    <button 
                        onClick={() => setIsAccountOpen(!isAccountOpen)}
                        className="w-full flex items-center justify-between bg-[#1F1F1F] border border-[#333] rounded-lg px-3 py-2 text-xs hover:border-gray-500 transition-colors"
                    >
                        <div className="flex items-center gap-2">
                            <div className="w-4 h-4 rounded-full bg-gray-600 text-[8px] flex items-center justify-center text-white font-bold">
                                {selectedAccount.split(' ').map(n => n[0]).join('')}
                            </div>
                            {selectedAccount}
                        </div>
                        <ChevronDown size={12} className={`transition-transform ${isAccountOpen ? 'rotate-180' : ''}`} />
                    </button>
                    {isAccountOpen && (
                        <div className="absolute top-full left-0 w-full mt-1 bg-[#252525] border border-[#333] rounded-lg shadow-xl z-20 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                            {['John Doe', 'Jane Smith', 'Dr. A. House'].map(name => (
                                <button 
                                    key={name}
                                    onClick={() => { setSelectedAccount(name); setIsAccountOpen(false); }}
                                    className="w-full text-left px-3 py-2 text-xs hover:bg-white/10 flex items-center gap-2"
                                >
                                     <User size={10} /> {name}
                                </button>
                            ))}
                        </div>
                    )}
                 </div>
             </div>

             {/* Sorting */}
             <div className="flex items-center gap-2">
                 <label className="text-xs text-gray-500 w-12">Sorting</label>
                 <div className="flex-1 flex gap-2">
                     <button className="flex-1 flex items-center justify-between bg-[#1F1F1F] border border-[#333] rounded-lg px-3 py-2 text-xs hover:border-gray-500">
                         Auto Sort <ChevronDown size={12} />
                     </button>
                     <button className="w-12 flex items-center justify-between bg-[#1F1F1F] border border-[#333] rounded-lg px-2 py-2 text-xs hover:border-gray-500">
                         10 <ChevronDown size={12} />
                     </button>
                 </div>
             </div>

             {/* Date */}
             <div className="flex items-center gap-2">
                 <label className="text-xs text-gray-500 w-12">Date</label>
                 <button className="flex-1 flex items-center justify-between bg-[#1F1F1F] border border-[#333] rounded-lg px-3 py-2 text-xs hover:border-gray-500">
                     <div className="flex items-center gap-2">
                         <CalendarIcon size={12} />
                         April 2024
                     </div>
                     <ChevronDown size={12} />
                 </button>
             </div>

             {/* Calendar Strip */}
             <div className="flex items-center justify-between pt-2">
                 <button className="text-gray-600 hover:text-white"><ChevronLeft size={14} /></button>
                 <div className="flex gap-4 text-center">
                     {days.map((d) => (
                         <button 
                            key={d.date}
                            onClick={() => !d.disabled && setSelectedDate(d.date)}
                            disabled={d.disabled}
                            className={`flex flex-col items-center gap-1 rounded px-1.5 py-0.5 transition-all
                                ${selectedDate === d.date 
                                    ? 'bg-white text-black scale-110 shadow-lg' 
                                    : d.disabled ? 'opacity-30 cursor-not-allowed' : 'opacity-60 hover:opacity-100 hover:bg-white/10'}
                            `}
                         >
                             <span className="text-[9px]">{d.day}</span>
                             <span className="text-xs font-bold">{d.date}</span>
                         </button>
                     ))}
                 </div>
                 <button className="text-gray-600 hover:text-white"><ChevronRight size={14} /></button>
             </div>
         </div>

         {/* List */}
         <div className="flex-1 overflow-y-auto custom-scrollbar">
             <div className="px-4 py-2 text-[10px] font-bold text-gray-500 uppercase tracking-wider bg-[#121212] sticky top-0 z-10">April {selectedDate}</div>
             
             {filteredPatients.length === 0 ? (
                 <div className="p-8 text-center text-gray-600 text-xs italic">No appointments for this date.</div>
             ) : filteredPatients.map((patient) => (
                <div 
                    key={patient.id}
                    onClick={() => setSelectedPatient(patient)}
                    className={`
                        p-4 cursor-pointer transition-all duration-200 border-l-[3px]
                        ${selectedPatient?.id === patient.id 
                            ? 'bg-[#1F1F1F] border-[#DA7756]' 
                            : 'bg-[#121212] border-transparent hover:bg-white/5'}
                    `}
                >
                    <div className="flex items-start gap-4">
                        <span className="text-xs font-mono text-gray-400 mt-1">{patient.time}</span>
                        <div className="flex-1">
                            <div className={`text-xs font-bold mb-0.5 ${selectedPatient?.id === patient.id ? 'text-white' : 'text-gray-300'}`}>
                                {patient.name} <span className="text-gray-500 font-normal">| {patient.mrn}</span>
                            </div>
                            <div className="text-[10px] text-gray-500 mb-2">{patient.age}y | {patient.dob} | {patient.gender}</div>
                            <div className="flex items-center justify-between text-[10px]">
                                <div className="flex items-center gap-2">
                                    <span className="text-gray-500">Note:</span>
                                    <span className={`px-1.5 py-0.5 rounded border flex items-center gap-1 ${getStatusColor(patient.noteStatus || 'Not Started')}`}>
                                        <div className={`w-1 h-1 rounded-full ${getDotColor(patient.noteStatus || 'Not Started')}`}/> {patient.noteStatus || 'Not Started'}
                                    </span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="text-gray-500">Patient:</span>
                                    <span className="border border-gray-700 text-gray-400 px-1.5 py-0.5 rounded">{patient.status}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
             ))}

         </div>

         {/* Pagination Footer */}
         <div className="p-3 border-t border-[#333] flex items-center justify-between text-xs text-gray-400 bg-[#121212]">
             <button className="flex items-center gap-1 hover:text-white transition-colors"><Plus size={12} className="rotate-45"/> Previous</button>
             <div className="flex gap-2">
                 <button className="w-6 h-6 bg-[#1F1F1F] border border-[#333] rounded text-white font-bold shadow-sm">1</button>
                 <button className="w-6 h-6 hover:bg-[#1F1F1F] rounded transition-colors">2</button>
                 <button className="w-6 h-6 hover:bg-[#1F1F1F] rounded transition-colors">3</button>
             </div>
             <button className="flex items-center gap-1 hover:text-white transition-colors">Next <Plus size={12}/></button>
         </div>

      </div>

      {/* 2. RIGHT PANEL (Details) */}
      <div className="flex-1 flex flex-col bg-[#000000] overflow-hidden relative">
         {selectedPatient ? (
             <div className="flex flex-col h-full animate-in slide-in-from-right-8 fade-in duration-500 ease-[cubic-bezier(0.25,1,0.5,1)]">
                {/* Top Bar */}
                <div className="h-14 px-6 border-b border-[#333] flex items-center justify-between bg-[#000000]">
                    <div className="flex items-center gap-3">
                        <span className="text-sm font-medium text-gray-200">{selectedPatient.reason}</span>
                        <Edit size={14} className="text-gray-500 cursor-pointer hover:text-white transition-colors" />
                    </div>
                    <button className="p-1.5 hover:bg-white/10 rounded-md transition-colors">
                        <MoreHorizontal size={16} className="text-gray-500" />
                    </button>
                </div>

                {/* Tabs */}
                <div className="px-6 border-b border-[#333] flex gap-6 bg-[#000000]">
                    <button className="py-3 text-xs font-semibold border-b-2 border-transparent text-gray-500 hover:text-gray-300 transition-colors">
                        Note
                    </button>
                    <button className="py-3 text-xs font-semibold border-b-2 border-transparent text-gray-500 hover:text-gray-300 transition-colors">
                        After Visit Summary
                    </button>
                    <button className="py-3 text-xs font-semibold border-b-2 border-white text-white">Patient Information</button>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto custom-scrollbar p-6 space-y-6">
                    
                    {/* Patient Info Card */}
                    <div className="bg-[#121212] rounded-xl p-6 border border-[#333]">
                        <div className="flex justify-between items-start mb-6">
                            <div>
                                <h2 className="text-lg font-bold text-white mb-1">{selectedPatient.name} | {selectedPatient.mrn}</h2>
                                <div className="text-xs text-gray-500">{selectedPatient.age}y | {selectedPatient.dob} | {selectedPatient.gender}</div>
                            </div>
                            <div className="flex flex-col items-end gap-2">
                                <div className="flex items-center gap-2 text-[10px]">
                                    <span className="text-gray-500">Note Status:</span>
                                    <span className={`px-2 py-0.5 rounded border flex items-center gap-1 ${getStatusColor(selectedPatient.noteStatus || 'Not Started')}`}>
                                        <div className={`w-1.5 h-1.5 rounded-full ${getDotColor(selectedPatient.noteStatus || 'Not Started')}`}/> {selectedPatient.noteStatus || 'Not Started'}
                                    </span>
                                </div>
                                <div className="flex items-center gap-2 text-[10px]">
                                    <span className="text-gray-500">Patient Status:</span>
                                    <span className="bg-[#1F1F1F] text-gray-300 px-2 py-0.5 rounded border border-[#333]">{selectedPatient.status}</span>
                                </div>
                            </div>
                        </div>

                        <div className="text-xs font-semibold text-gray-500 mb-4 uppercase tracking-wider">Vital Signs</div>
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                            {Object.entries(selectedPatient.vitals).map(([key, value], i) => (
                                <div key={i}>
                                    <div className="text-sm font-bold text-white mb-0.5">{value}</div>
                                    <div className="text-[10px] text-gray-400">{key}</div>
                                    <div className="text-[9px] text-gray-600">Today</div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Insurance Card */}
                    <div className="bg-[#121212] rounded-xl p-6 border border-[#333]">
                        <div className="flex items-center justify-between mb-1">
                            <h3 className="text-sm font-bold text-white">Insurance & Benefits</h3>
                            <ChevronDown size={14} className="text-gray-500 cursor-pointer"/>
                        </div>
                        <div className="text-[10px] text-gray-500 mb-6">Last verified: 11/03/23</div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                            <div>
                                <h4 className="text-xs font-semibold text-gray-400 mb-4 uppercase tracking-wider">Plan Details</h4>
                                <div className="space-y-3 text-xs">
                                    <div className="flex justify-between"><span className="text-gray-600">Plan Name:</span><span className="text-gray-300">{selectedPatient.coverage.plan}</span></div>
                                    <div className="flex justify-between"><span className="text-gray-600">Member ID:</span><span className="text-gray-300">{selectedPatient.coverage.id}</span></div>
                                    <div className="flex justify-between"><span className="text-gray-600">Group Number:</span><span className="text-gray-300">{selectedPatient.coverage.group}</span></div>
                                    <div className="flex justify-between"><span className="text-gray-600">Effective Date:</span><span className="text-gray-300">December 31, 2023</span></div>
                                    <div className="flex justify-between items-center"><span className="text-gray-600">Coverage Status:</span><span className="bg-[#1F1F1F] border border-[#333] px-2 py-0.5 rounded text-green-400 border-green-900/30 bg-green-900/10">Active</span></div>
                                </div>
                            </div>
                            <div>
                                <h4 className="text-xs font-semibold text-gray-400 mb-4 uppercase tracking-wider">Benefits & Costs</h4>
                                <div className="space-y-3 text-xs">
                                    <div className="flex justify-between"><span className="text-gray-600">Copay:</span><span className="text-gray-300">{selectedPatient.coverage.copay}</span></div>
                                    <div className="flex justify-between"><span className="text-gray-600">Deductible:</span><span className="text-gray-300">$1,500</span></div>
                                    <div className="flex justify-between"><span className="text-gray-600">Deductible Met:</span><span className="text-gray-300">$450</span></div>
                                    <div className="flex justify-between"><span className="text-gray-600">Out-of-Pocket Max:</span><span className="text-gray-300">$6,000</span></div>
                                    <div className="flex justify-between"><span className="text-gray-600">OOP Met:</span><span className="text-gray-300">$1,200</span></div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* NOTES HISTORY REMOVED AS REQUESTED */}

                </div>
             </div>
         ) : (
             <div className="flex items-center justify-center h-full text-gray-600 text-sm flex-col gap-2">
                 <User size={32} className="opacity-20 mb-2"/>
                 <span>Select a patient from the schedule</span>
             </div>
         )}
      </div>

    </div>
  );
};

export default ScheduleView;
