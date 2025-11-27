
import React, { useState } from 'react';
import { Mic, Square, Loader2 } from 'lucide-react';
import { MOCK_TRANSCRIPT } from '../lib/mock-data';

interface AudioInputProps {
  onTranscriptUpdate: (transcript: any[]) => void;
  onStateChange?: (state: 'idle' | 'recording' | 'processing') => void;
}

const AudioInput: React.FC<AudioInputProps> = ({ onTranscriptUpdate, onStateChange }) => {
  const [status, setStatus] = useState<'idle' | 'recording' | 'processing'>('idle');

  const handleStart = () => {
    setStatus('recording');
    onStateChange?.('recording');
  };

  const handleStop = () => {
    setStatus('processing');
    onStateChange?.('processing');
    
    // Simulate latency
    setTimeout(() => {
      setStatus('idle');
      onStateChange?.('idle');
      onTranscriptUpdate(MOCK_TRANSCRIPT);
    }, 1500);
  };

  return (
    <div className="w-full bg-white dark:bg-[#1A1A19] rounded-xl border border-[var(--border-color)] p-4 shadow-sm flex flex-col gap-4">
      {/* Visualizer Area */}
      <div className="h-24 bg-gray-50 dark:bg-[#252524] rounded-lg border border-dashed border-[var(--border-color)] flex items-center justify-center relative overflow-hidden">
        
        {status === 'idle' && (
          <span className="text-xs text-[var(--text-secondary)] font-medium">Ready to record</span>
        )}

        {status === 'processing' && (
          <div className="flex items-center gap-2 text-[#DA7756]">
            <Loader2 className="animate-spin" size={18} />
            <span className="text-xs font-bold uppercase tracking-wider">Processing Audio...</span>
          </div>
        )}

        {status === 'recording' && (
          <div className="flex items-end gap-1.5 h-12">
            {[1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className="w-2 bg-[#DA7756] rounded-full animate-pulse"
                style={{
                  height: '100%',
                  animation: `equalizer 1s infinite ease-in-out`,
                  animationDelay: `${i * 0.1}s`
                }}
              />
            ))}
            <style>{`
              @keyframes equalizer {
                0%, 100% { height: 20%; opacity: 0.5; }
                50% { height: 100%; opacity: 1; }
              }
            `}</style>
          </div>
        )}
      </div>

      {/* Controls */}
      <div className="flex justify-center">
        {status === 'recording' ? (
          <button
            onClick={handleStop}
            className="flex items-center gap-2 px-8 py-3 bg-red-500 hover:bg-red-600 text-white rounded-full font-medium transition-all shadow-md animate-pulse"
          >
            <Square size={18} fill="currentColor" />
            Stop Recording
          </button>
        ) : (
          <button
            onClick={handleStart}
            disabled={status === 'processing'}
            className={`
              flex items-center gap-2 px-8 py-3 rounded-full font-medium transition-all shadow-sm
              ${status === 'processing' 
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                : 'bg-[#DA7756] hover:bg-[#c66a4b] text-white'}
            `}
          >
            <Mic size={18} />
            Start Encounter
          </button>
        )}
      </div>
    </div>
  );
};

export default AudioInput;
