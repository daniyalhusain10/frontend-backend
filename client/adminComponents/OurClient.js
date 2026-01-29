"use client"
import React from 'react';
import { Mail } from "lucide-react";

const userData = [
  { id: 1, name: "Zain Ahmed", email: "zain@example.com", avatar: "https://api.dicebear.com/7.x/notionists/svg?seed=Zain&backgroundColor=ffdfbf" },
  { id: 2, name: "Sara Khan", email: "sara@example.com", avatar: "https://api.dicebear.com/7.x/notionists/svg?seed=Sara&backgroundColor=b6e3f4" },
  { id: 3, name: "Hamza Ali", email: "hamza@example.com", avatar: "https://api.dicebear.com/7.x/notionists/svg?seed=Hamza&backgroundColor=c0aede" },
  { id: 4, name: "Ayesha Noor", email: "ayesha@example.com", avatar: "https://api.dicebear.com/7.x/notionists/svg?seed=Ayesha&backgroundColor=d1d4f9" },
];

export default function UserListLine() {
  return (
    /* flex-col aur h-full parent height ke mutabiq adjust karega */
    <div className="w-full  mx-auto bg-white   flex flex-col overflow-hidden h-full">
      
      {/* Header - Fixed */}
      <div className="px-6 py-5 border-b border-slate-50 shrink-0">
        <h3 className="text-lg font-bold text-slate-900 leading-none">Users</h3>
        <p className="text-xs text-slate-400 mt-1 font-medium">Recent member registrations</p>
      </div>

      {/* List Container - Scrollable/Flexible */}
      <div className="flex-grow overflow-y-auto hide-scrollbar divide-y divide-slate-50 scrollbar-hide">
        {userData.map((user) => (
          <div 
            key={user.id} 
            className="flex items-center justify-between px-6 py-4 transition-none"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-slate-100 border border-slate-200 overflow-hidden shrink-0">
                <img 
                  src={user.avatar} 
                  alt="cartoon avatar" 
                  className="w-full h-full object-cover scale-110" 
                />
              </div>

              <div className="flex flex-col">
                <span className="text-[15px] font-bold text-slate-800 line-clamp-1">
                  {user.name}
                </span>
                <div className="flex items-center gap-1.5 mt-0.5 text-slate-500">
                  <Mail size={12} className="opacity-70" />
                  <span className="text-xs font-medium tracking-tight line-clamp-1">{user.email}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Footer - Fixed with Solid Background */}
      <div className="p-3  ">
         <button className="w-full py-2 text-xs font-bold text-slate-600 hover:text-slate-900 uppercase tracking-widest transition-none bg-white rounded-lg border border-slate-200 ">
            View All
         </button>
      </div>
    </div>
  );
}