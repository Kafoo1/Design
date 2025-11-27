
import React from 'react';

export interface TranscriptLine {
  speaker: number;
  text: string;
  timestamp?: string;
}

interface TranscriptViewProps {
  transcript: TranscriptLine[];
}

const TranscriptView: React.FC<TranscriptViewProps> = ({ transcript }) => {
  if (!transcript || transcript.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-[var(--text-secondary)] italic text-sm p-8">
        No transcript generated yet.
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4 p-4 font-sans">
      {transcript.map((line, idx) => {
        const isClinician = line.speaker === 0;
        
        return (
          <div key={idx} className={`flex w-full ${isClinician ? 'justify-end' : 'justify-start'}`}>
            <div className={`
              max-w-[85%] rounded-2xl px-4 py-3 text-[14px] leading-relaxed shadow-sm
              ${isClinician 
                ? 'bg-blue-600 text-white rounded-tr-sm' 
                : 'bg-white dark:bg-[#252524] border border-[var(--border-color)] text-[var(--text-primary)] rounded-tl-sm'}
            `}>
              <div className={`text-[10px] font-bold uppercase tracking-wider mb-1 ${isClinician ? 'text-blue-100' : 'text-[var(--text-secondary)]'}`}>
                {isClinician ? 'Clinician' : 'Patient'}
              </div>
              {line.text}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default TranscriptView;
