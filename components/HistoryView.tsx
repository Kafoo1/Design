
import React, { useState } from 'react';
import { 
  Search, 
  CheckCircle2, 
  AlertCircle, 
  Clock, 
  Copy, 
  RefreshCw, 
  MoreHorizontal, 
  X
} from 'lucide-react';
import { MOCK_HISTORY, MOCK_PATIENTS } from '../lib/mock-data';

interface HistoryViewProps {
    patient: typeof MOCK_PATIENTS[0];
}

const HistoryView: React.FC<HistoryViewProps> = ({ patient }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState<'All' | 'Drafts' | 'Signed' | 'Addendum'>('All');
  const [selectedNote, setSelectedNote] = useState<typeof MOCK_HISTORY[0] | null>(null);

  // Filter Logic: Filter by selected patient AND local filters
  const filteredHistory = MOCK_HISTORY.filter(item => {
    const isPatientMatch = item.patient === patient.name; // Basic name match for prototype
    if (!isPatientMatch) return false;

    const matchesSearch = item.date.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTab = activeTab === 'All' || 
                       (activeTab === 'Drafts' && item.status === 'Draft') ||
                       (activeTab === 'Signed' && item.status === 'Signed') ||
                       (activeTab === 'Addendum' && item.status === 'Addendum Needed');
    return matchesSearch && matchesTab;
  });

  return (
    <div className="flex h-full bg-[var(--bg-primary)] overflow-hidden relative">
      
      {/* Main Content */}
      <div className={`flex-1 flex flex-col h-full transition-all duration-300 ${selectedNote ? 'mr-[400px]' : ''}`}>
        
        {/* Header Section */}
        <div className="px-8 py-8 border-b border-[var(--border-color)] bg-white/50 dark:bg-[#1A1A19]/50 backdrop-blur-sm">
          <div className="flex justify-between items-end mb-6">
            <div>
              <h1 className="text-3xl font-serif font-bold text-[var(--text-primary)] mb-2">History & Notes</h1>
              <p className="text-[var(--text-secondary)] text-sm">Reviewing past encounters for <span className="font-semibold">{patient.name}</span></p>
            </div>
            <div className="flex items-center gap-3">
               <div className="flex items-center px-3 py-1.5 bg-white dark:bg-[#252524] border border-[var(--border-color)] rounded-lg text-xs font-medium text-[var(--text-secondary)] shadow-sm">
                  <span className="w-2 h-2 rounded-full bg-green-500 mr-2 animate-pulse"></span>
                  AthenaHealth: Connected
               </div>
            </div>
          </div>

          {/* Toolbar */}
          <div className="flex items-center justify-between gap-4">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-secondary)]" size={16} />
              <input 
                type="text" 
                placeholder="Search by Date..." 
                className="w-full pl-10 pr-4 py-2.5 bg-[var(--bg-input)] border border-[var(--border-color)] rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-[#DA7756] transition-all shadow-sm"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            {/* Tabs */}
            <div className="flex bg-[var(--bg-input)] p-1 rounded-xl border border-[var(--border-color)]">
              {['All', 'Drafts', 'Signed', 'Addendum'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab as any)}
                  className={`
                    px-4 py-1.5 rounded-lg text-xs font-medium transition-all duration-200
                    ${activeTab === tab 
                      ? 'bg-[#DA7756] text-white shadow-sm' 
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-black/5 dark:hover:bg-white/5'}
                  `}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Ledger Table */}
        <div className="flex-1 overflow-y-auto custom-scrollbar p-8">
          <div className="bg-white dark:bg-[#1A1A19] border border-[var(--border-color)] rounded-2xl shadow-sm overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[var(--border-color)] bg-gray-50/50 dark:bg-[#252524]">
                  <th className="px-6 py-4 text-left text-[11px] font-bold text-[var(--text-secondary)] uppercase tracking-wider">Date/Time</th>
                  <th className="px-6 py-4 text-left text-[11px] font-bold text-[var(--text-secondary)] uppercase tracking-wider">Status</th>
                  <th className="px-6 py-4 text-left text-[11px] font-bold text-[var(--text-secondary)] uppercase tracking-wider">Sync</th>
                  <th className="px-6 py-4 text-right text-[11px] font-bold text-[var(--text-secondary)] uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-color)]">
                {filteredHistory.length === 0 ? (
                    <tr>
                        <td colSpan={4} className="px-6 py-8 text-center text-[var(--text-secondary)] text-sm italic">
                            No history found for this patient.
                        </td>
                    </tr>
                ) : filteredHistory.map((item) => (
                  <tr 
                    key={item.id} 
                    onClick={() => setSelectedNote(item)}
                    className={`
                      group cursor-pointer transition-colors duration-200
                      ${selectedNote?.id === item.id ? 'bg-[#DA7756]/5' : 'hover:bg-gray-50 dark:hover:bg-white/5'}
                    `}
                  >
                    {/* Date */}
                    <td className="px-6 py-4">
                       <div className="flex items-center gap-2 text-sm text-[var(--text-primary)]">
                          <Clock size={14} className="text-[var(--text-secondary)]" />
                          {item.date}
                       </div>
                    </td>

                    {/* Status */}
                    <td className="px-6 py-4">
                      <span className={`
                        inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-medium border
                        ${item.status === 'Signed' ? 'bg-green-50 text-green-700 border-green-200 dark:bg-green-900/20 dark:text-green-400 dark:border-green-800' : 
                          item.status === 'Draft' ? 'bg-gray-100 text-gray-600 border-gray-200 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-700' :
                          'bg-orange-50 text-orange-700 border-orange-200 dark:bg-orange-900/20 dark:text-orange-400 dark:border-orange-800'}
                      `}>
                        {item.status}
                      </span>
                    </td>

                    {/* Sync Pulse */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                         {/* Athena Sync */}
                         <div className="group/tooltip relative">
                            {item.syncStatus === 'success' ? (
                                <CheckCircle2 size={18} className="text-green-600 dark:text-green-500" />
                            ) : item.syncStatus === 'failed' ? (
                                <AlertCircle size={18} className="text-red-500 animate-pulse" />
                            ) : (
                                <div className="w-4 h-4 rounded-full border-2 border-[var(--text-secondary)] border-t-transparent animate-spin" />
                            )}
                            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-black text-white text-[10px] rounded opacity-0 group-hover/tooltip:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
                               Athena Sync: {item.syncStatus}
                            </div>
                         </div>

                         {/* Billing Badge */}
                         {item.billingStatus === 'ready' && (
                             <div className="bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 px-1.5 py-0.5 rounded text-[10px] font-bold border border-blue-100 dark:border-blue-800">
                                CPT
                             </div>
                         )}
                      </div>
                    </td>

                    {/* Actions */}
                    <td className="px-6 py-4 text-right">
                       <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button 
                             className="p-2 text-[var(--text-secondary)] hover:text-[#DA7756] hover:bg-[#DA7756]/10 rounded-lg transition-colors"
                             title="Copy Note"
                             onClick={(e) => { e.stopPropagation(); /* Logic */ }}
                          >
                             <Copy size={16} />
                          </button>
                          <button 
                             className="p-2 text-[var(--text-secondary)] hover:text-[#DA7756] hover:bg-[#DA7756]/10 rounded-lg transition-colors"
                             title="Resync to EHR"
                             onClick={(e) => { e.stopPropagation(); /* Logic */ }}
                          >
                             <RefreshCw size={16} />
                          </button>
                          <button 
                             className="p-2 text-[var(--text-secondary)] hover:text-[#DA7756] hover:bg-[#DA7756]/10 rounded-lg transition-colors"
                             title="More Options"
                             onClick={(e) => { e.stopPropagation(); /* Logic */ }}
                          >
                             <MoreHorizontal size={16} />
                          </button>
                       </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Drawer (Slide-Over) */}
      <div className={`
        absolute top-0 right-0 h-full w-[400px] bg-white dark:bg-[#1A1A19] border-l border-[var(--border-color)] shadow-2xl transform transition-transform duration-300 ease-[cubic-bezier(0.25,0.1,0.25,1.0)] z-20
        ${selectedNote ? 'translate-x-0' : 'translate-x-full'}
      `}>
         {selectedNote && (
             <div className="flex flex-col h-full">
                 {/* Drawer Header */}
                 <div className="px-6 py-5 border-b border-[var(--border-color)] flex justify-between items-center bg-[var(--bg-primary)]">
                    <div>
                        <h3 className="text-lg font-serif font-bold text-[var(--text-primary)]">{selectedNote.patient}</h3>
                        <p className="text-xs text-[var(--text-secondary)]">{selectedNote.date}</p>
                    </div>
                    <button 
                        onClick={() => setSelectedNote(null)}
                        className="p-2 hover:bg-black/5 dark:hover:bg-white/10 rounded-lg text-[var(--text-secondary)]"
                    >
                        <X size={18} />
                    </button>
                 </div>

                 {/* Drawer Content */}
                 <div className="flex-1 overflow-y-auto p-6 custom-scrollbar">
                     <div className="flex gap-2 mb-6">
                        <button className="flex-1 py-2 bg-[#DA7756] text-white rounded-lg text-xs font-medium shadow-sm hover:opacity-90 transition-opacity">
                            Edit Note
                        </button>
                        <button className="flex-1 py-2 border border-[var(--border-color)] text-[var(--text-primary)] rounded-lg text-xs font-medium hover:bg-gray-50 dark:hover:bg-white/5">
                            Clone Encounter
                        </button>
                     </div>

                     <h4 className="text-xs font-bold text-[var(--text-secondary)] uppercase tracking-wider mb-3">Encounter Summary</h4>
                     <div className="prose dark:prose-invert text-sm leading-relaxed text-[var(--text-primary)] font-serif">
                         {selectedNote.notePreview.split('\n').map((line, i) => (
                             <p key={i}>{line}</p>
                         ))}
                         <p className="italic text-[var(--text-secondary)] mt-4">[Full note content would appear here...]</p>
                     </div>
                     
                     <div className="mt-8 pt-6 border-t border-[var(--border-color)]">
                         <h4 className="text-xs font-bold text-[var(--text-secondary)] uppercase tracking-wider mb-3">Billing Codes</h4>
                         <div className="flex flex-wrap gap-2">
                             <div className="px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded text-xs font-mono text-[var(--text-primary)]">99213</div>
                             <div className="px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded text-xs font-mono text-[var(--text-primary)]">G43.009</div>
                         </div>
                     </div>
                 </div>
             </div>
         )}
      </div>

    </div>
  );
};

export default HistoryView;
