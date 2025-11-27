
import React, { useState, useEffect } from 'react';
import { ChevronDown, ChevronRight, Terminal, Sparkles, Cpu } from 'lucide-react';

interface ThinkingProcessProps {
  streamData: string;
  isStreaming: boolean;
}

const ThinkingProcess: React.FC<ThinkingProcessProps> = ({ streamData, isStreaming }) => {
  const [content, setContent] = useState('');
  const [isThinkOpen, setIsThinkOpen] = useState(true);
  
  // Simulation: Typewriter effect
  useEffect(() => {
    if (!isStreaming || !streamData) {
        if (!isStreaming && !streamData) setContent('');
        return;
    }

    let currentIndex = 0;
    const interval = setInterval(() => {
      setContent((prev) => {
        if (currentIndex >= streamData.length) {
          clearInterval(interval);
          return prev;
        }
        const nextChar = streamData[currentIndex];
        currentIndex++;
        return prev + nextChar;
      });
    }, 15); // Speed of typing

    return () => clearInterval(interval);
  }, [streamData, isStreaming]);

  // Parsing
  const thinkStart = content.indexOf('<thinking>');
  const thinkEnd = content.indexOf('</thinking>');
  
  const hasThoughts = thinkStart !== -1;
  const thoughts = hasThoughts 
    ? content.substring(thinkStart + 10, thinkEnd !== -1 ? thinkEnd : undefined) 
    : '';
    
  const finalNote = thinkEnd !== -1 
    ? content.substring(thinkEnd + 11) 
    : '';

  if (!content) return null;

  return (
    <div className="flex flex-col gap-6 w-full animate-in fade-in duration-500">
      
      {/* Grok-Style Thinking Block */}
      {hasThoughts && (
        <div className="relative w-full rounded-xl overflow-hidden bg-black border border-gray-800 shadow-2xl group transition-all duration-500">
          {/* Header */}
          <button 
            onClick={() => setIsThinkOpen(!isThinkOpen)}
            className="w-full flex items-center justify-between px-4 py-3 bg-[#0a0a0a] hover:bg-[#111] transition-colors border-b border-gray-900 group"
          >
            <div className="flex items-center gap-2.5">
              <div className="relative">
                 <div className="absolute inset-0 bg-blue-500 blur-sm opacity-20 animate-pulse"></div>
                 <Cpu size={16} className="text-blue-400 relative z-10" />
              </div>
              <span className="text-xs font-mono font-bold text-gray-400 uppercase tracking-widest group-hover:text-blue-400 transition-colors">
                System Reasoning
              </span>
            </div>
            <div className="flex items-center gap-2">
                 {thinkEnd === -1 && (
                     <div className="flex gap-1 mr-2">
                         <div className="w-1 h-1 bg-blue-500 rounded-full animate-bounce" style={{animationDelay: '0ms'}}></div>
                         <div className="w-1 h-1 bg-blue-500 rounded-full animate-bounce" style={{animationDelay: '150ms'}}></div>
                         <div className="w-1 h-1 bg-blue-500 rounded-full animate-bounce" style={{animationDelay: '300ms'}}></div>
                     </div>
                 )}
                {isThinkOpen ? <ChevronDown size={14} className="text-gray-500" /> : <ChevronRight size={14} className="text-gray-500" />}
            </div>
          </button>
          
          {/* Content */}
          <div 
            className={`
                overflow-hidden transition-[max-height,opacity] duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1.0)] bg-[#050505]
                ${isThinkOpen ? 'max-h-[600px] opacity-100' : 'max-h-0 opacity-0'}
            `}
          >
            <div className="p-5 font-mono text-[13px] leading-relaxed text-gray-400 whitespace-pre-wrap selection:bg-blue-900/30">
              <div className="pl-2 border-l-2 border-blue-900/50">
                {thoughts}
                {thinkEnd === -1 && <span className="inline-block w-2 h-4 bg-blue-500 ml-1 animate-pulse align-middle shadow-[0_0_10px_rgba(59,130,246,0.5)]"/>}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Final Note Section */}
      {finalNote && (
        <div className="relative group">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-gray-200 to-gray-100 dark:from-gray-800 dark:to-gray-900 rounded-2xl opacity-50 blur transition duration-1000 group-hover:opacity-75"></div>
            <div className="relative bg-white dark:bg-[#1A1A19] border border-[var(--border-color)] rounded-xl p-8 shadow-sm animate-in slide-in-from-bottom-8 fade-in duration-700 ease-out">
                <div className="flex items-center gap-2 mb-6 pb-4 border-b border-[var(--border-color)]">
                    <Sparkles className="text-[#DA7756]" size={18} />
                    <span className="text-sm font-serif font-bold text-[var(--text-primary)]">Generated Clinical Note</span>
                </div>
                <div className="prose dark:prose-invert max-w-none">
                    <div className="whitespace-pre-wrap font-serif text-[16px] leading-8 text-[var(--text-primary)]">
                    {finalNote}
                    </div>
                </div>
            </div>
        </div>
      )}
    </div>
  );
};

export default ThinkingProcess;
