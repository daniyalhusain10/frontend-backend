"use client";
import React from 'react';
import { TextReveal } from './TextTitleAnimation';
import MagneticButton from './MangnetButton';

export const Cta = () => {
  return (
    <section className="relative overflow-hidden bg-[#050505d3] text-white h-[350px] flex flex-col justify-center items-center">
      
      {/* --- Background Shade --- */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 
                        w-[260px] h-[260px] bg-[#FF6900]/10 blur-[80px] rounded-full" />
      </div>

      {/* --- Main Content --- */}
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        
        {/* Floating Badge */}
        <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full 
                        border border-white/5 bg-white/5 mb-6 backdrop-blur-md">
          <span className="relative flex h-1.5 w-1.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF6900] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#FF6900]"></span>
          </span>
          <span className="text-[8px] font-bold tracking-[0.25em] uppercase text-gray-400">
            Limitless Potential
          </span>
        </div>

        {/* Headline */}
        <div >
          <TextReveal 
            classNamet="text-[30px] md:text-[40px] text-white" 
            title={ "Ready to Transform Your Business?"  }
          />
        </div>

        {/* Subtext */}
        <div className="mx-auto ">
          <TextReveal 
            classNamed="" 
            description="Let's turn your vision into measurable success"
          />
        </div>

        {/* --- Optimized Button --- */}
        <div className="flex justify-center">
          <div className="group relative">
            
            {/* Tighter Orange Glow (Inset reduced for smaller border effect) */}
            <div className="absolute -inset-[1px] bg-[#FF6900] rounded-full blur-[2px] opacity-0 group-hover:opacity-40 transition duration-500"></div>
            
            <MagneticButton href="/contact">
              <span className="flex items-center  text-[10px] font-medium 
                               border border-white/10 rounded-full 
                               bg-white/5 group-hover:border-[#FF6900]/50 transition-all duration-300">
                Start A Project 
                
                {/* Scaled Down SVG Icon */}
                <svg
                  width="10"
                  height="10"
                  viewBox="0 0 15 15"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="group-hover:translate-x-0.5 transition-transform"
                >
                  <path
                    d="M8.14645 3.14645C8.34171 2.95118 8.65829 2.95118 8.85355 3.14645L12.8536 7.14645C13.0488 7.34171 13.0488 7.65829 12.8536 7.85355L8.85355 11.8536C8.65829 12.0488 8.34171 12.0488 8.14645 11.8536C7.95118 11.6583 7.95118 11.3417 8.14645 11.1464L11.2929 8H2.5C2.22386 8 2 7.77614 2 7.5C2 7.22386 2.22386 7 2.5 7H11.2929L8.14645 3.85355C7.95118 3.65829 7.95118 3.34171 8.14645 3.14645Z"
                    fill="currentColor"
                  />
                </svg>
              </span>
            </MagneticButton>

          </div>
        </div>

      </div>
    </section>
  );
};