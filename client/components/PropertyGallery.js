"use client"
import React, { useState, useEffect } from 'react';
import { 
  Star, Users, BedDouble, Bath, ChevronDown, MapPin, 
  ShieldCheck, Zap, ArrowRight, X, ChevronRight, ChevronLeft 
} from 'lucide-react';
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from 'framer-motion';

const PropertyPage = ({ allProperties, uid }) => {
  const router = useRouter();
  const [currentIndex, setCurrentIndex] = useState(null);
  const [currentGallery, setCurrentGallery] = useState([]);
  const [propertyData, setPropertyData] = useState(null);
  
  const baseUrl = "http://localhost:5000/";

  useEffect(() => {
    if (allProperties && uid) {
      const matchedProperty = allProperties.find(p => 
        String(p._id).substring(0, 20) === String(uid).substring(0, 20)
      );

      if (matchedProperty) {
        setPropertyData(matchedProperty);
        if (matchedProperty.galleryImages) {
          const cleanedPaths = matchedProperty.galleryImages.map(img => 
            `${baseUrl}${img.replace(/\\/g, '/')}`
          );
          setCurrentGallery(cleanedPaths);
        }
      }
    }
  }, [uid, allProperties]);

  useEffect(() => {
    if (currentIndex !== null) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [currentIndex]);

  const nextImage = (e) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev + 1) % currentGallery.length);
  };

  const prevImage = (e) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev - 1 + currentGallery.length) % currentGallery.length);
  };

  // Fallback images if no property data
  const propertyImages = currentGallery.length > 0 ? currentGallery : [
    "/assets/ab5.png",
    "/assets/ab7.png",
    "/assets/ab7.png",
    "/assets/ab6.png"
  ];

  if (!propertyData && !allProperties) {
    return (
      <div className="max-w-7xl mx-auto p-6 font-sans bg-slate-50/30  text-slate-900 relative">
        <div className="text-center py-20">
          <p className="text-lg text-slate-500">Loading property details...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mt-32 mx-auto p-6 font-sans bg-slate-50/30  text-slate-900 relative">
      
      <AnimatePresence>
        {currentIndex !== null && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setCurrentIndex(null)}
          >
            <motion.button 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.1 }}
              onClick={(e) => {
                e.stopPropagation();
                setCurrentIndex(null);
              }}
              className="absolute top-30 right-8 z-[110] bg-red-600 hover:bg-red-700 text-white p-3 rounded-full shadow-2xl transition-all duration-300"
            >
              <X size={32} strokeWidth={3} />
            </motion.button>

            <button onClick={prevImage} className="absolute left-4 md:left-10 p-4 text-white/50 hover:text-white transition-all z-50">
              <ChevronLeft size={48} />
            </button>

            <div className="relative max-w-5xl w-full h-[80vh] flex items-center justify-center">
              <motion.img 
                key={currentIndex}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                src={propertyImages[currentIndex]} 
                className="max-w-full max-h-full object-contain shadow-2xl"
                onClick={(e) => e.stopPropagation()} 
              />
              <div className="absolute bottom-[-40px] text-white/70 font-bold tracking-widest uppercase text-sm">
                Image {currentIndex + 1} / {propertyImages.length}
              </div>
            </div>

            <button onClick={nextImage} className="absolute right-4 md:right-10 p-4 text-white/50 hover:text-white transition-all z-50">
              <ChevronRight size={48} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-8">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1 text-slate-400 text-xs font-bold">
              <ShieldCheck size={14} className="text-green-500" /> Identity Verified
            </span>
          </div>
          <h1 className="text-5xl uppercase font-black tracking-tight text-slate-900 leading-none">
            {propertyData?.projectTitle || ""}
          </h1>
        </div>
      </div>

      {/* Image Gallery Grid */}
      <div className="grid grid-cols-12 gap-4 mb-12">
        <div 
          className="col-span-12 md:col-span-8 h-[500px] overflow-hidden shadow-xl cursor-pointer group rounded-2xl" 
          onClick={() => setCurrentIndex(0)}
        >
          <img 
            src={propertyImages[0]} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" 
            alt="Main" 
          />
        </div>
        
        <div className="col-span-12 md:col-span-4 flex flex-col gap-4 h-[500px]">
          <div 
            className="flex-1 overflow-hidden shadow-lg cursor-pointer rounded-2xl" 
            onClick={() => setCurrentIndex(1 % propertyImages.length)}
          >
            <img 
              src={propertyImages[1] || propertyImages[0]} 
              className="w-full h-full object-cover" 
              alt="Sub 1" 
            />
          </div>
          <div className="flex gap-4 h-[300px]">
            <div 
              className="flex-1 overflow-hidden shadow-lg cursor-pointer rounded-2xl" 
              onClick={() => setCurrentIndex(2 % propertyImages.length)}
            >
              <img 
                src={propertyImages[2] || propertyImages[0]} 
                className="w-full h-full object-cover" 
                alt="Sub 2" 
              />
            </div>
            <div 
              className="flex-1 overflow-hidden shadow-lg relative group cursor-pointer rounded-2xl" 
              onClick={() => setCurrentIndex(3 % propertyImages.length)}
            >
              <img 
                src={propertyImages[3] || propertyImages[0]} 
                className="w-full h-full object-cover" 
                alt="Sub 3" 
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all">
                <span className="text-white font-black text-sm uppercase tracking-widest">
                  +{Math.max(0, propertyImages.length - 4)} More
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

     
    </div>
  );
};

export default PropertyPage;