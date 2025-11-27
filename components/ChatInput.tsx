import React, { useRef, useState, useEffect } from 'react';
import { Paperclip, ArrowUp, X } from 'lucide-react';
import { Attachment } from '../types';

interface ChatInputProps {
  onSend: (message: string, attachments: Attachment[]) => void;
  isLoading: boolean;
}

const ChatInput: React.FC<ChatInputProps> = ({ onSend, isLoading }) => {
  const [text, setText] = useState('');
  const [attachments, setAttachments] = useState<Attachment[]>([]);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const adjustHeight = () => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 200)}px`;
    }
  };

  useEffect(() => {
    adjustHeight();
  }, [text]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleSend = () => {
    if ((!text.trim() && attachments.length === 0) || isLoading) return;
    onSend(text, attachments);
    setText('');
    setAttachments([]);
    if (textareaRef.current) textareaRef.current.style.height = 'auto';
  };

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    const newAttachments: Attachment[] = [];
    for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const reader = new FileReader();
        
        await new Promise<void>((resolve) => {
            reader.onload = (ev) => {
                const result = ev.target?.result as string;
                const base64 = result.split(',')[1];
                newAttachments.push({
                    mimeType: file.type,
                    data: base64,
                    name: file.name
                });
                resolve();
            };
            reader.readAsDataURL(file);
        });
    }
    setAttachments([...attachments, ...newAttachments]);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const removeAttachment = (index: number) => {
    setAttachments(attachments.filter((_, i) => i !== index));
  };

  return (
    <div className="w-full max-w-3xl mx-auto px-4">
      <div className="bg-[var(--bg-input)] border border-[var(--border-color)] rounded-[20px] shadow-sm transition-all overflow-hidden relative flex flex-col focus-within:ring-1 focus-within:ring-[#D1D1D1] dark:focus-within:ring-[#444]">
        
        {/* Attachment Previews */}
        {attachments.length > 0 && (
            <div className="px-4 pt-4 flex gap-3 overflow-x-auto">
                {attachments.map((att, idx) => (
                    <div key={idx} className="relative group shrink-0">
                        <div className="w-14 h-14 rounded-lg overflow-hidden border border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 flex items-center justify-center">
                            {att.mimeType.startsWith('image/') ? (
                                <img src={`data:${att.mimeType};base64,${att.data}`} alt="prev" className="w-full h-full object-cover" />
                            ) : (
                                <span className="text-[9px] text-gray-500 dark:text-gray-400 truncate px-1">{att.name || 'File'}</span>
                            )}
                        </div>
                        <button 
                            onClick={() => removeAttachment(idx)}
                            className="absolute -top-1.5 -right-1.5 bg-gray-600 text-white rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-gray-800"
                        >
                            <X size={10} />
                        </button>
                    </div>
                ))}
            </div>
        )}

        {/* Input Area */}
        <textarea
          ref={textareaRef}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="How can Claude help you today?"
          rows={1}
          className="w-full max-h-[200px] py-3.5 px-4 resize-none outline-none text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] text-[15px] bg-transparent font-sans leading-relaxed"
        />

        {/* Toolbar */}
        <div className="flex justify-between items-center px-2 pb-2">
          <div className="flex gap-1">
            <button 
                onClick={() => fileInputRef.current?.click()}
                className="p-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-black/5 dark:hover:bg-white/5 rounded-lg transition-colors"
                title="Add attachment"
            >
              <Paperclip size={18} />
              <input 
                 type="file" 
                 multiple 
                 className="hidden" 
                 ref={fileInputRef} 
                 accept="image/png, image/jpeg, image/webp" 
              />
            </button>
          </div>
          
          <button
            onClick={handleSend}
            disabled={(!text.trim() && attachments.length === 0) || isLoading}
            className={`
              p-1.5 rounded-lg transition-all duration-200
              ${(!text.trim() && attachments.length === 0) || isLoading
                ? 'bg-black/5 dark:bg-white/10 text-gray-400 dark:text-gray-500 cursor-not-allowed' 
                : 'bg-[#DA7756] text-white hover:bg-[#c66a4b] shadow-sm'}
            `}
          >
            <ArrowUp size={18} strokeWidth={2.5} />
          </button>
        </div>
      </div>
      <div className="text-center mt-3 text-[11px] text-[var(--text-secondary)] font-sans">
        Claude can make mistakes. Please use with discretion.
      </div>
    </div>
  );
};

export default ChatInput;