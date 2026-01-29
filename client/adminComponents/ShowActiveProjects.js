"use client"
import React from 'react';
import { MapPin, Plus } from "lucide-react";
import Link from 'next/link';

const activeProjects = [
  { id: 1, price: "$1,528,000", location: "Benevento, Italy", beds: 4, baths: 3, area: "1200 SQFT", status: "Active 101 days", date: "Jul 8, 2024", image: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&q=80&w=400" },
  { id: 2, price: "$950,000", location: "Milan, Italy", beds: 3, baths: 2, area: "1200 SQFT", status: "Active 45 days", date: "Sep 12, 2024", image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=400" },
  { id: 3, price: "$2,100,000", location: "Rome, Italy", beds: 5, baths: 4, area: "31200 SQFT", status: "Active 10 days", date: "Oct 01, 2024", image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=400" },
  { id: 4, price: "$1,200,000", location: "Venice, Italy", beds: 4, baths: 3, area: "21200 SQFT", status: "Active 5 days", date: "Oct 05, 2024", image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&q=80&w=400" },
];

export default function ActiveProjectsList() {
  return (
    <div className="w-full mx-auto bg-white p-4 sm:p-6">
      
      {/* Header Section */}
      <div className="flex justify-between items-center mb-6 shrink-0">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">Active Projects</h2>
          <div className="flex gap-6 mt-2">
            <button className="text-sm font-bold border-b-2 border-slate-900 pb-1">All {activeProjects.length}</button>
          </div>
        </div>
        <Link href="/booking">
          <button className="bg-slate-900 text-white px-4 py-2 sm:px-5 sm:py-2.5 rounded-xl flex items-center gap-2 text-xs sm:text-sm font-bold hover:bg-slate-800 transition-all">
            <Plus size={16} /> New
          </button>
        </Link>
      </div>

      {/* Projects List Container */}
      <div className="flex flex-col gap-2 overflow-y-auto max-h-[400px] hide-scrollbar">
        {activeProjects.map((project) => (
          <div 
            key={project.id} 
            className="flex flex-row items-center gap-3 sm:gap-6 py-4 border-b border-slate-50 last:border-0 shrink-0 min-w-0"
          >
            {/* 1. Image - Responsive size */}
            <div className="relative w-24 h-20 sm:w-40 sm:h-28 shrink-0">
              <img src={project.image} className="w-full h-full object-cover rounded-lg sm:rounded-xl" alt="Project" />
              <div className="absolute bottom-1 left-1 bg-black/50 text-white text-[8px] sm:text-[10px] px-1.5 py-0.5 rounded backdrop-blur-md">32</div>
            </div>

            {/* 2. Details - flex-grow with min-w-0 to prevent overflow */}
            <div className="flex-grow min-w-0 space-y-1">
              <h3 className="text-base sm:text-xl font-extrabold text-slate-900 truncate">{project.price}</h3>
              <div className="flex items-center gap-1 sm:gap-2 text-slate-400 text-[10px] sm:text-sm font-medium truncate">
                <span>{project.beds}bds</span>
                <span>•</span>
                <span>{project.baths}ba</span>
                <span>•</span>
                <span className="truncate">{project.area}</span>
              </div>
              <div className="flex items-center gap-1 text-slate-500 text-[10px] sm:text-sm truncate">
                <MapPin size={12} className="shrink-0 text-slate-400" />
                <span className="truncate">{project.location}</span>
              </div>
            </div>

            {/* 3. Status - Responsive visibility/sizing */}
            <div className="hidden xs:flex flex-col items-end sm:items-center px-2 sm:px-6 border-l border-slate-50 shrink-0">
              <div className="flex items-center gap-1.5 mb-0.5">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
                <span className="text-[10px] sm:text-sm font-bold text-slate-700 whitespace-nowrap">{project.status}</span>
              </div>
              <span className="text-[8px] sm:text-[11px] text-slate-400 font-semibold uppercase tracking-wider">{project.date}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}