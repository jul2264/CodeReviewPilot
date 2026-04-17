import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Home, CloudUpload, BarChart2, User, Settings, LogOut } from 'lucide-react';
import { cn } from '../../utils/cn';

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const items = [
    { icon: Home, label: 'Home', path: '/' },
    { icon: CloudUpload, label: 'Upload', path: '/' },
    { icon: BarChart2, label: 'Dashboard', path: '/dashboard' },
    { icon: User, label: 'Profile', path: '/profile' },
  ];

  return (
    <aside className="w-24 flex flex-col items-center py-8 bg-slate-950/40 backdrop-blur-2xl border-r border-white/5 h-screen sticky top-0">
      <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-primary to-secondary p-[1px] mb-12">
        <div className="w-full h-full rounded-full bg-surface-container flex items-center justify-center overflow-hidden">
          <img 
            className="w-full h-full object-cover" 
            src="/syntax_copilot_brand_assets_1776318633591.png" 
            alt="User" 
          />
        </div>
      </div>

      <nav className="flex flex-col flex-1 gap-8">
        {items.map((item, idx) => {
          const isActive = location.pathname === item.path || (item.path === '/dashboard' && location.pathname.startsWith('/review'));
          return (
            <button
              key={idx}
              onClick={() => navigate(item.path)}
              className={cn(
                "p-4 rounded-2xl transition-all duration-400 ease-out-expo group relative",
                isActive 
                  ? "bg-primary/10 text-primary ring-1 ring-primary/20" 
                  : "text-on-surface-variant hover:text-white"
              )}
            >
              <item.icon size={24} strokeWidth={isActive ? 2.5 : 2} />
              <span className="absolute left-full ml-4 px-2 py-1 bg-surface-container-high text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>

      <div className="flex flex-col gap-6">
        <button className="p-4 text-on-surface-variant hover:text-white transition-colors">
          <Settings size={24} />
        </button>
        <button className="p-4 text-error/60 hover:text-error transition-colors">
          <LogOut size={24} />
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
