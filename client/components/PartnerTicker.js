'use client';
import React from 'react';
import { motion } from 'framer-motion';

const partners = [
  { 
    role: "POWERED BY", 
    name: "MRF GROUP", 
    img: "https://img.icons8.com/ios-filled/100/f97316/organization.png" 
  },
  { 
    role: "DEVELOPED BY", 
    name: "NEFCO BUILDER & DEVELOPERS", 
    img: "https://img.icons8.com/ios-filled/100/f97316/crane.png" 
  },
  { 
    role: "MARKETING BY", 
    name: "YASTAZ", 
    img: "https://img.icons8.com/ios-filled/100/f97316/bullish.png" 
  },
];

// 4x duplication ensure karta hai ki bade screens par bhi gap na aaye
const duplicatedPartners = [...partners, ...partners, ...partners, ...partners];

const PartnerTicker = () => {
  return (
    /* max-w-7xl aur mx-auto add kiya gaya hai */
    <div className="w-full max-w-7xl mx-auto bg-white py-16 mt-10 overflow-hidden relative border-none">
      
      {/* Side Gradients - Smooth Fading */}
      <div className="absolute inset-y-0 left-0 w-32 md:w-60 bg-gradient-to-r from-white via-white/80 to-transparent z-20 pointer-events-none"></div>
      <div className="absolute inset-y-0 right-0 w-32 md:w-60 bg-gradient-to-l from-white via-white/80 to-transparent z-20 pointer-events-none"></div>

      <div className="flex w-max overflow-hidden"> 
        <motion.div
          className="flex whitespace-nowrap"
          initial={{ x: 0 }}
          animate={{ x: "-50%" }}
          transition={{
            ease: "linear",
            duration: 25, 
            repeat: Infinity,
          }}
        >
          {duplicatedPartners.map((item, index) => (
            <div 
              key={index} 
              className="inline-flex flex-col items-center justify-center min-w-[350px] md:min-w-[450px] px-4 group"
            >
              {/* 1. Logo Section */}
              <div className="h-12 w-full flex items-center justify-center mb-6">
                <img 
                  src={item.img} 
                  alt={item.name} 
                  className="h-full object-contain opacity-90 transition-transform duration-500 group-hover:scale-110" 
                  loading="lazy"
                />
              </div>

              {/* 2. Text Content */}
              <div className="text-center">
                <span className="block text-[10px] font-black text-orange-500 tracking-[0.5em] mb-2 uppercase">
                  {item.role}
                </span>

                <h3 className="text-xl md:text-2xl font-black text-slate-900 tracking-tight uppercase leading-none mb-5">
                  {item.name}
                </h3>
              </div>

              {/* 3. Orange Bottom Line */}
              <div className="w-16 h-[2.5px] bg-orange-500 transition-all duration-500 ease-in-out group-hover:w-24"></div>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default PartnerTicker;