"use client"
import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, Megaphone, BadgePercent, Users, 
  BarChart3, MessageSquare, Bell, 
  Settings, HelpCircle, Menu, X 
} from 'lucide-react';

export default function Sidebar(){
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const menuItems = [
    { name: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard size={20} /> },
    { name: 'Add Project Data', path: '/project', icon: <Megaphone size={20} />,  },
    { name: 'Add Project', path: '/booking', icon: <Megaphone size={20} />,  },
    { type: 'divider' },
    { name: 'Team', path: '/team', icon: <Users size={20} /> }, // UserGroup ki jagah Users use kiya
    { type: 'divider' },
    { name: 'Help & support', path: '/support', icon: <HelpCircle size={20} /> },
  ];

  return (
    <>
      {/* Mobile Hamburger (Right Side) */}
      <div className="md:hidden fixed top-4 right-4 z-50">
        <button onClick={() => setIsOpen(!isOpen)} className="p-2 bg-white shadow-md rounded-md border">
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Sidebar Container */}
      <aside className={`
        fixed top-0 left-0 h-screen bg-white border-r border-gray-200 w-64 p-4 z-40 transition-transform duration-300
        ${isOpen ? 'translate-x-0' : '-translate-x-full'} 
        md:translate-x-0 md:sticky
      `}>
        <div className="mb-8 px-2">
          <h1 className="font-bold text-xl tracking-tight">URBN</h1>
        </div>

        <nav className="space-y-1">
          {menuItems.map((item, index) => {
            if (item.type === 'divider') {
              return <hr key={index} className="my-4 border-gray-100" />;
            }

            const isActive = pathname === item.path;

            return (
              <Link 
                key={item.path || index} 
                href={item.path || '#'} 
                onClick={() => setIsOpen(false)}
                className={`
                  flex items-center justify-between p-3 rounded-lg transition-all
                  ${isActive ? 'bg-gray-100 font-bold text-black' : 'hover:bg-gray-50 text-gray-600'}
                `}
              >
                <div className="flex items-center gap-3">
                  {item.icon}
                  <span className="text-sm">{item.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  {item.badge && <span className="bg-black text-white text-[10px] px-1.5 py-0.5 rounded-full">{item.badge}</span>}
                  {item.hasSub && <span className="text-[10px] opacity-40">▼</span>}
                </div>
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* Mobile Overlay */}
      {isOpen && <div className="fixed inset-0 bg-black/20 md:hidden z-30" onClick={() => setIsOpen(false)} />}
    </>
  );
};

