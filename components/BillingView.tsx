
import React, { useState } from 'react';
import { Check, X, ChevronDown, DollarSign } from 'lucide-react';
import { MOCK_BILLING, MOCK_PATIENTS } from '../lib/mock-data';

interface BillingViewProps {
    patient: typeof MOCK_PATIENTS[0];
}

const BillingView: React.FC<BillingViewProps> = ({ patient }) => {
  const [icdStatus, setIcdStatus] = useState<Record<string, 'pending' | 'approved' | 'rejected'>>({});

  const handleStatusChange = (code: string, status: 'approved' | 'rejected') => {
    setIcdStatus(prev => ({ ...prev, [code]: status }));
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-8 h-full overflow-y-auto custom-scrollbar">
       {/* Header */}
       <div className="mb-8">
        <h1 className="text-2xl font-serif font-bold text-[var(--text-primary)]">Billing Review</h1>
        <p className="text-sm text-[var(--text-secondary)]">Automated coding for encounter: <span className="font-semibold">{patient.name}</span></p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-3 gap-4 mb-8">
         <div className="bg-white dark:bg-[#1A1A19] border border-[var(--border-color)] p-4 rounded-xl shadow-sm">
            <div className="text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wider mb-2">Total Value</div>
            <div className="text-2xl font-serif font-bold text-[var(--text-primary)] flex items-center">
               <DollarSign size={20} className="text-green-600" />
               215.00
            </div>
         </div>
      </div>

      {/* ICD-10 Section */}
      <div className="space-y-6">
         <div>
            <h3 className="text-sm font-bold text-[var(--text-primary)] mb-4 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-purple-500"></span>
                ICD-10 Diagnoses
            </h3>
            <div className="space-y-3">
                {MOCK_BILLING.icd10.map((item, idx) => {
                    const status = icdStatus[item.code] || 'pending';
                    return (
                        <div key={idx} className={`
                            relative bg-white dark:bg-[#1A1A19] border rounded-xl p-5 transition-all duration-300
                            ${status === 'approved' ? 'border-green-500 ring-1 ring-green-500 bg-green-50/10' : 
                              status === 'rejected' ? 'border-red-200 opacity-50 bg-gray-50' : 
                              'border-[var(--border-color)] hover:border-[#DA7756] hover:shadow-md'}
                        `}>
                            <div className="flex justify-between items-start">
                                <div className="flex gap-4">
                                    <div className="bg-purple-50 dark:bg-purple-900/20 text-purple-700 dark:text-purple-300 px-3 py-2 rounded-lg font-mono font-bold text-sm border border-purple-100 dark:border-purple-800">
                                        {item.code}
                                    </div>
                                    <div>
                                        <div className="font-medium text-[var(--text-primary)] mb-1">{item.desc}</div>
                                        <div className="text-xs text-[var(--text-secondary)]">AI Confidence: {Math.floor(item.confidence * 100)}%</div>
                                    </div>
                                </div>
                                
                                <div className="flex gap-2">
                                    <button 
                                        onClick={() => handleStatusChange(item.code, 'rejected')}
                                        className={`p-2 rounded-lg transition-colors ${status === 'rejected' ? 'bg-red-100 text-red-600' : 'hover:bg-red-50 text-gray-400 hover:text-red-500'}`}
                                    >
                                        <X size={18} />
                                    </button>
                                    <button 
                                        onClick={() => handleStatusChange(item.code, 'approved')}
                                        className={`p-2 rounded-lg transition-colors ${status === 'approved' ? 'bg-green-100 text-green-600' : 'hover:bg-green-50 text-gray-400 hover:text-green-500'}`}
                                    >
                                        <Check size={18} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
         </div>

         {/* CPT Section */}
         <div>
            <h3 className="text-sm font-bold text-[var(--text-primary)] mb-4 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                CPT Procedures
            </h3>
            <div className="space-y-3">
                {MOCK_BILLING.cpt.map((item, idx) => (
                    <div key={idx} className="bg-white dark:bg-[#1A1A19] border border-[var(--border-color)] rounded-xl p-5 hover:border-blue-300 transition-all">
                        <div className="flex justify-between items-start">
                            <div className="flex gap-4">
                                <div className="bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 px-3 py-2 rounded-lg font-mono font-bold text-sm border border-blue-100 dark:border-blue-800">
                                    {item.code}
                                </div>
                                <div>
                                    <div className="font-medium text-[var(--text-primary)] mb-1">{item.desc}</div>
                                    <div className="text-xs text-[var(--text-secondary)]">AI Confidence: {Math.floor(item.confidence * 100)}%</div>
                                </div>
                            </div>
                            <button className="p-2 rounded-lg bg-green-50 text-green-600">
                                <Check size={18} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
         </div>
      </div>

      <div className="mt-8 flex justify-end pb-8">
        <button className="flex items-center gap-2 px-8 py-3 bg-[#DA7756] text-white rounded-xl shadow-lg hover:bg-[#c66a4b] transition-colors font-medium">
          Submit Claims
          <ChevronDown size={16} />
        </button>
      </div>
    </div>
  );
};

export default BillingView;
