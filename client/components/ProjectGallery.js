"use client"
import React, { useState, useEffect, useContext, useRef } from 'react';
import { ShopContext } from "@/context/ShopContext";
import { X, ChevronRight, ChevronLeft, ZoomIn } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ProjectGallery = ({ project }) => {
  const { backendUrl } = useContext(ShopContext);
  const [currentIndex, setCurrentIndex] = useState(null);
  const [galleryImages, setGalleryImages] = useState([]);
  const scrollRef = useRef(null);
  
  const baseUrl = `${backendUrl?.replace(/\/$/, "")}/uploads/banners/`;

  useEffect(() => {
    if (project?.media?.gallery) {
      const paths = project.media.gallery.map(img => `${baseUrl}${img.trim()}`);
      setGalleryImages(paths);
    }
  }, [project, backendUrl, baseUrl]);

  const nextImage = (e) => {
    e?.stopPropagation();
    if (currentIndex !== null) {
      setCurrentIndex((prev) => (prev + 1) % galleryImages.length);
    }
  };

  const prevImage = (e) => {
    e?.stopPropagation();
    if (currentIndex !== null) {
      setCurrentIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
    }
  };

  useEffect(() => {
    // Scroll lock logic
    if (currentIndex !== null) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [currentIndex]);

  const handleLightboxClose = (e) => {
    e?.stopPropagation();
    setCurrentIndex(null);
  };

  if (!galleryImages.length) return null;

  return (
    <div className="w-full flex justify-center items-center flex-col   mt-15 bg-white ">
      
      {/* Title Section */}
      <div className=" mx-auto px-6 mb-11  text-center">
        <h2 className="text-[50px] font-semibold uppercase tracking-tighter text-slate-900">
          Project Gallery
        </h2>
      </div>

      {/* Main Gallery Container 
          - Mobile: flex-wrap (Images niche aayengi)
          - Desktop (md): flex-nowrap (Horizontal scroll)
      */}
      <div 
        ref={scrollRef} 
        className="flex h-full max-w-7xl flex-wrap   justify-center md:justify-start  px-3 gap-4  no-scrollbar scroll-smooth w-full bg-white"
      >
        {galleryImages.map((imgUrl, idx) => (
          <motion.div
            key={idx}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setCurrentIndex(idx)}
            className="relative flex-shrink-0 cursor-pointer rounded-2xl overflow-hidden shadow-xl w-[300px] h-[400px] bg-white group border border-slate-100"
          >
            {/* Hover Effect Layer */}
            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-10">
              <ZoomIn size={48} className="text-white" />
            </div>

            <img 
              src={imgUrl} 
              className="w-full h-full object-cover" 
              alt={`Gallery image ${idx + 1}`}
              onError={(e) => {
                e.target.src = "https://placehold.co/400x600?text=Image+Not+Found";
              }}
            />
          </motion.div>
        ))}
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {currentIndex !== null && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[1000] bg-black/95 backdrop-blur-md flex items-center justify-center p-4"
            onClick={handleLightboxClose}
          >
            {/* Close Button */}
            <motion.button 
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              onClick={handleLightboxClose}
              className="fixed top-30 right-15 z-[1100] bg-white text-black p-3 rounded-full hover:bg-red-600 hover:text-white transition-colors duration-300 shadow-xl"
            >
              <X size={24} strokeWidth={3} />
            </motion.button>

            {/* Left Navigation */}
            <button 
              onClick={prevImage}
              className="absolute left-4 md:left-10 p-4 text-white/50 hover:text-white transition-all z-[1050] bg-white/5 hover:bg-white/10 rounded-full"
            >
              <ChevronLeft size={48} />
            </button>

            {/* Image View */}
            <div className="relative max-w-5xl w-full h-[80vh] flex items-center justify-center">
              <motion.img 
                key={currentIndex}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                src={galleryImages[currentIndex]} 
                className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
                onClick={(e) => e.stopPropagation()} 
                alt="Enlarged view"
              />
              
              {/* Counter Text */}
              <div className="absolute -bottom-10 text-white/80 font-mono tracking-widest text-sm bg-black/40 px-4 py-1 rounded-full">
                {currentIndex + 1} / {galleryImages.length}
              </div>
            </div>

            {/* Right Navigation */}
            <button 
              onClick={nextImage}
              className="absolute right-4 md:right-10 p-4 text-white/50 hover:text-white transition-all z-[1050] bg-white/5 hover:bg-white/10 rounded-full"
            >
              <ChevronRight size={48} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

     
    </div>
  );
};

export default ProjectGallery;