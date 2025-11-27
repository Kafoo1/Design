import React from 'react';
import ReactMarkdown from 'react-markdown';
import { Role, Message } from '../types';
import { ClaudeLogo, UserAvatar } from './Icon';

interface ChatMessageProps {
  message: Message;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isUser = message.role === Role.USER;

  return (
    <div className={`flex w-full ${isUser ? 'justify-end' : 'justify-start'} mb-6 group`}>
      <div 
        className={`
          flex max-w-3xl w-full gap-4 md:gap-6
          ${isUser ? 'flex-row-reverse' : 'flex-row'}
        `}
      >
        {/* Avatar */}
        <div className="flex-shrink-0 mt-1">
          {isUser ? <UserAvatar className="w-8 h-8 md:w-9 md:h-9 text-xs" /> : <div className="w-8 h-8 md:w-9 md:h-9 flex items-center justify-center"><ClaudeLogo className="w-6 h-6 md:w-7 md:h-7" /></div>}
        </div>

        {/* Content Bubble/Area */}
        <div className={`flex flex-col min-w-0 max-w-[85%] ${isUser ? 'items-end' : 'items-start'}`}>
          
          {/* Sender Name */}
          <span className="text-[12px] font-semibold text-[var(--text-primary)] mb-1.5 opacity-90 block">
            {isUser ? 'You' : 'Claude'}
          </span>

          {/* Message Body */}
          <div 
            className={`
              text-[15.5px] md:text-[16px] leading-[1.65] overflow-hidden
              ${isUser 
                ? 'bg-[var(--bg-user-bubble)] px-4 py-3 rounded-2xl rounded-tr-sm text-[var(--text-primary)] font-sans' 
                : 'text-[var(--text-primary)] font-serif prose dark:prose-invert max-w-none w-full'}
            `}
          >
             {message.attachments && message.attachments.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-3">
                  {message.attachments.map((att, idx) => (
                    <div key={idx} className="relative group overflow-hidden rounded-lg border border-[var(--border-color)]">
                         {att.mimeType.startsWith('image/') ? (
                             <img 
                               src={`data:${att.mimeType};base64,${att.data}`} 
                               alt="attachment" 
                               className="max-h-48 object-cover"
                             />
                         ) : (
                             <div className="bg-gray-100 dark:bg-gray-800 p-3 text-xs">{att.mimeType}</div>
                         )}
                    </div>
                  ))}
                </div>
             )}

             {isUser ? (
               <div className="whitespace-pre-wrap">{message.content}</div>
             ) : (
               <ReactMarkdown 
                 components={{
                   // Custom components for Markdown
                   code({node, inline, className, children, ...props}: any) {
                    const match = /language-(\w+)/.exec(className || '')
                    return !inline ? (
                      <div className="my-5 rounded-lg overflow-hidden border border-[var(--border-color)] shadow-sm">
                        <div className="bg-[#f4f4f4] dark:bg-[#2d2d2d] px-3 py-2 text-xs text-gray-500 dark:text-gray-400 border-b border-[var(--border-color)] font-mono flex justify-between items-center">
                            <span className="font-medium">{match?.[1] || 'code'}</span>
                            <span className="cursor-pointer hover:text-[var(--text-primary)] text-[10px] uppercase tracking-wide">Copy</span>
                        </div>
                        <div className="overflow-x-auto bg-[#fafafa] dark:bg-[#222221] p-4">
                           <code className={`${className} bg-transparent p-0 text-[13px] leading-relaxed font-mono text-gray-800 dark:text-gray-200`} {...props}>
                             {children}
                           </code>
                        </div>
                      </div>
                    ) : (
                      <code className="bg-black/5 dark:bg-white/10 text-[#DA7756] dark:text-[#E89276] rounded px-1.5 py-0.5 text-[0.9em] font-mono" {...props}>
                        {children}
                      </code>
                    )
                   }
                 }}
               >
                 {message.content}
               </ReactMarkdown>
             )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatMessage;