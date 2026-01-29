"use client";
import React, { useContext, useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { ShopContext } from "@/context/ShopContext";
import { useGetAllProjectsData } from "@/hooks/useGetAllProjectsData"; 
import { FiMapPin, FiLayers, FiArrowRight } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";
import ProjectDetailsSection from "@/components/ProjectDetailSection";

const BannerDetailPage = () => {
  const { projectType: urlType } = useParams(); 
  const { banners, backendUrl, loading: contextLoading } = useContext(ShopContext);
  const { projectData, loading: projectLoading } = useGetAllProjectsData();
  
  const [selectedBanner, setSelectedBanner] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
  if (urlType) {
    const targetType = urlType.toLowerCase().trim();

    // 1. Banner matching (Ye sahi hai)
    if (banners.length > 0) {
      const foundBanner = banners.find(
        (item) => item.projectType?.toLowerCase().trim() === targetType
      );
      setSelectedBanner(foundBanner);
    }

    // 2. Project matching (LOGIC UPDATE HERE)
    // Agar hook se "projectData" aa gaya hai, toh seedha usey set karein
    if (projectData) {
      // Hook pehle se hi filtered object deta hai, isliye .find() ki zaroorat nahi
      setSelectedProject(projectData);
    }
  }
}, [banners, projectData, urlType]);
  if (contextLoading || projectLoading) {
    return (
      <div className="h-screen flex flex-col items-center justify-center bg-white text-slate-900">
        <div className="w-10 h-10 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mb-4"></div>
        <p className="text-xs font-bold tracking-widest uppercase opacity-60">Loading Details</p>
      </div>
    );
  }

  if (!selectedBanner) {
    return (
      <div className="h-screen flex items-center justify-center bg-white text-red-500 font-bold tracking-widest uppercase">
        Project Not Found
      </div>
    );
  }

  const imageUrl = `${backendUrl}/${selectedBanner.image?.replace(/\\/g, "/")}`;

  return (
    <div className="bg-white min-h-screen text-slate-900 pb-20 overflow-x-hidden">
      
      {/* --- HERO SECTION --- */}
      <div className="w-full px-4 md:px-6 pt-24 md:pt-32 flex justify-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative w-full max-w-7xl h-[70vh] rounded-[2rem] overflow-hidden  border border-slate-100 shadow-xl"
        >
          {/* Background Image - Clean (No Gradients) */}
          <div className="absolute  inset-0 z-0">
            <img 
              src={imageUrl} 
              alt={selectedBanner.title} 
              className="w-full h-full object-cover"
            />
          </div>

          {/* Hero Content - Strongly Left Aligned & High Contrast */}
          <div className="relative z-10 h-full flex flex-col justify-center px-8 md:px-12 lg:px-16">
            <motion.div 
              initial={{ x: -30, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="max-w-xl space-y-5 bg-white/40 p-8 md:p-10 rounded-3xl backdrop-blur-sm shadow-2xl border border-white/20"
            >
              {/* Badge */}
              <div className="flex items-center gap-2 text-orange-600 text-[10px] font-bold uppercase tracking-[0.2em]">
                <FiLayers className="text-sm" /> Scroll To See Details
              </div>

              {/* Title - SemiBold */}
              <h1 className="text-4xl lg:text-[50px] font-semibold text-slate-900 uppercase leading-none tracking-tighter">
                {selectedBanner.title}
              </h1>

              {/* Description */}
              <p className="text-slate-600 text-sm md:text-base font-medium leading-relaxed line-clamp-3">
                {selectedBanner.description}
              </p>

              {/* Bottom Info Grid */}
              <div className="space-y-6 pt-2">
                {/* 🎯 Start & End Price in Same Line */}
                <div className="flex flex-wrap items-center gap-x- gap-y-2 border-l-2 border-orange-500 pl-4">
                  <div>
                    <p className="text-[9px] uppercase font-bold text-slate-400 tracking-widest">Start Price</p>
                    <p className="text-lg font-bold text-slate-900">Rs. {selectedBanner.startPrice?.toLocaleString()}</p>
                  </div>
                  <FiArrowRight className="text-slate-300 hidden md:block" />
                  <div>
                    <p className="text-[9px] uppercase font-bold text-slate-400 tracking-widest">End Price</p>
                    <p className="text-lg font-bold text-slate-900">Rs. {selectedBanner.endPrice?.toLocaleString()}</p>
                  </div>
                </div>

                {/* Location & Config in Same Line */}
                <div className="flex gap-10">
                   <div className="space-y-1">
                    <p className="text-[9px] uppercase font-bold text-slate-400 tracking-widest">Configuration</p>
                    <p className="text-sm font-semibold text-slate-800">{selectedBanner.bed}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[9px] uppercase font-bold text-slate-400 tracking-widest">Location</p>
                    <a href={selectedBanner.mapUrl} target="_blank" className="flex items-center gap-1 text-sm font-bold text-orange-600 hover:text-orange-700 transition-colors">
                      <FiMapPin /> VIEW ON MAP
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

<div className="relative z-20">
  {selectedProject ? (
    <ProjectDetailsSection project={selectedProject} />
  ) : (
    <div className="py-20 text-center text-gray-500">
       <p>Project details are loading or not available for: {urlType}</p>
       {/* Debugging ke liye ye line add karein */}
       <pre>{JSON.stringify(urlType, null, 2)}</pre> 
    </div>
  )}
</div>
    </div>
  );
};

export default BannerDetailPage;