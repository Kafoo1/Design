import React from 'react';
import { 
  Mic, 
  Calendar,
  Settings2,
  Link,
  PanelLeftClose,
  Edit
} from 'lucide-react';
import { UserAvatar } from './Icon';

interface SidebarProps {
  isOpen: boolean;
  toggleSidebar: () => void;
  activeView: string;
  onChangeView: (view: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({
  isOpen,
  toggleSidebar,
  activeView,
  onChangeView
}) => {
  const menuGroups = [
    {
      title: 'Documentation',
      items: [
        { id: 'Ambient', label: 'Ambient Mode', icon: Mic },
        { id: 'Schedule', label: 'Schedule', icon: Calendar },
      ]
    },
    {
      title: 'Customisation Studio',
      items: [
        { id: 'Personalization', label: 'Personalization', icon: Settings2 },
      ]
    },
    {
      title: 'Integration',
      items: [
        { id: 'EHR', label: 'EHR/EMR', icon: Link },
      ]
    }
  ];

  return (
    <>
      {/* Mobile Overlay */}
      <div 
        className={`fixed inset-0 bg-black/20 z-20 lg:hidden transition-opacity ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={toggleSidebar}
      />

      {/* Sidebar Container */}
      <div 
        className={`
          fixed inset-y-0 left-0 z-30 
          w-[260px] bg-[var(--bg-sidebar)] border-r border-[var(--border-color)]
          transform transition-transform duration-300 ease-in-out
          flex flex-col font-sans
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}
          lg:relative lg:translate-x-0
          ${!isOpen && 'lg:hidden'} 
        `}
      >
        {/* Header */}
        <div className="px-4 py-5 flex items-center justify-between">
            <div className="flex items-center gap-3">
                 <span className="text-[15px] font-bold tracking-tight text-[var(--text-primary)]">
                    ••|aizamd™
                </span>
            </div>
            <div className="flex items-center gap-1">
                 <button 
                    onClick={() => onChangeView('Ambient')} // Default action
                    className="p-1.5 hover:bg-black/5 dark:hover:bg-white/10 rounded-md text-[var(--text-secondary)] border border-transparent hover:border-[var(--border-color)] transition-all"
                 >
                    <Edit size={16} />
                 </button>
                 <button 
                    onClick={toggleSidebar} 
                    className="p-1.5 hover:bg-black/5 dark:hover:bg-white/10 rounded-md text-[var(--text-secondary)]"
                 >
                    <PanelLeftClose size={18} />
                </button>
            </div>
        </div>

        {/* Navigation */}
        <div className="flex-1 overflow-y-auto px-3 py-2 space-y-8 custom-scrollbar">
            {menuGroups.map((group, idx) => (
                <div key={idx}>
                    <h3 className="px-3 mb-2 text-[11px] font-bold text-[var(--text-secondary)] uppercase tracking-wider opacity-80">
                        {group.title}
                    </h3>
                    <div className="space-y-0.5">
                        {group.items.map((item) => (
                            <button
                                key={item.id}
                                onClick={() => onChangeView(item.id)}
                                className={`
                                    w-full flex items-center gap-3 px-3 py-2 rounded-lg text-[13px] transition-all duration-200 group
                                    ${activeView === item.id 
                                        ? 'bg-white dark:bg-white/10 text-[var(--text-primary)] font-medium shadow-sm ring-1 ring-black/5' 
                                        : 'text-[var(--text-secondary)] hover:bg-black/5 dark:hover:bg-white/5 hover:text-[var(--text-primary)]'}
                                `}
                            >
                                <item.icon 
                                    size={16} 
                                    strokeWidth={activeView === item.id ? 2 : 1.5}
                                    className={`transition-colors ${activeView === item.id ? 'opacity-100' : 'opacity-70 group-hover:opacity-100'}`} 
                                />
                                <span>{item.label}</span>
                            </button>
                        ))}
                    </div>
                </div>
            ))}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-[var(--border-color)]">
            <button className="w-full flex items-center gap-3 p-2 rounded-xl hover:bg-black/5 dark:hover:bg-white/5 transition-colors group bg-transparent">
                <UserAvatar className="w-9 h-9" />
                <div className="flex-1 text-left min-w-0">
                    <div className="text-[13px] font-bold text-[var(--text-primary)] truncate">John Doe</div>
                    <div className="text-[11px] text-[var(--text-secondary)] truncate">johndoe@gmail.com</div>
                </div>
            </button>
        </div>

      </div>
    </>
  );
};

export default Sidebar;