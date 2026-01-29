"use client";
import React, { useRef } from 'react';
import gsap from 'gsap';
import { TextReveal } from './TextTitleAnimation';

export const ScrollRevealSection1 = () => {
  const containerRef = useRef(null);
  const imageRef = useRef(null);

  // Image Tilt Logic (Sirf image ke liye)
  const handleMouseMove = (e) => {
    const { clientX, clientY, currentTarget } = e;
    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    const x = (clientX - left) / width - 0.5;
    const y = (clientY - top) / height - 0.5;

    gsap.to(imageRef.current, {
      rotationY: x * 20, 
      rotationX: -y * 20, 
      transformPerspective: 1000,
      ease: "power2.out",
      duration: 0.5
    });
  };

  const handleMouseLeave = () => {
    gsap.to(imageRef.current, {
      rotationY: 0,
      rotationX: 0,
      ease: "power2.out",
      duration: 0.5
    });
  };

  return (
    <div ref={containerRef} className='relative w-full overflow-hidden bg-white py-24'>
      
      {/* Soft Decorative Background Blur */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[500px] h-[500px] bg-[#FF6900]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className='max-w-7xl mx-auto px-6 relative z-10'>
        <div className='flex flex-col-reverse lg:flex-row-reverse items-center gap-16 lg:gap-24'>
          
          {/* CONTENT SIDE */}
          <div className='w-full lg:w-1/2 flex flex-col'>
            <div className="mb-12">
              <TextReveal title={"Mission / Vision"} classNamet='text-left' />
            </div>

            <div className='space-y-8 w-full'>
  {/* Mission Card */}
  <div className="group relative p-[1px] rounded-[30px] shadow-sm overflow-hidden transition-all duration-500 hover:shadow-[0_0_30px_rgba(255,105,0,0.2)]">
    
    {/* Background Gradient Animated Border Effect */}
    <div className="absolute inset-0  opacity-30 group-hover:opacity-100 transition-opacity duration-500" />
    
    <div className="relative z-10 p-8 h-full flex flex-col items-start text-left  rounded-[29px]">
      {/* Icon/Indicator */}
      <div className="w-12 h-12 rounded-xl border border-slate-400  flex items-center justify-center text-2xl mb-6 group-hover:scale-110 group-hover:border-[#FF6900] transition-all duration-500 shadow-xl">
         <span className="text-[#FF6900]">01</span>
      </div>

      <h3 className="text-2xl font-bold  mb-4 tracking-tight transition-colors group-hover:text-[#FF6900]">
        Our Mission
      </h3>

      <p className="text-gray-400 text-[16px] leading-relaxed font-light">
        At YASTAZ, our mission is to ignite growth through creativity and strategy — delivering excellence in advertising, sales, and marketing while offering expert guidance in project and financial consultancy. We aim to empower brands and businesses to rise with purpose, innovation, and measurable success.
      </p>

      {/* Pulsing Corner Decoration */}
      <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        <div className="w-2 h-2 bg-[#FF6900] rounded-full animate-pulse shadow-[0_0_10px_#FF6900]" />
      </div>
    </div>
  </div>

  {/* Vision Card */}
  <div className="group relative p-[1px] rounded-[30px] overflow-hidden transition-all shadow-sm duration-500 hover:shadow-[0_0_30px_rgba(255,105,0,0.2)]">
    
    {/* Background Gradient Animated Border Effect */}
    <div className="absolute inset-0  opacity-30 group-hover:opacity-100 s transition-opacity duration-500" />
    
    <div className="relative z-10 p-8 h-full flex flex-col items-start text-left   rounded-[29px]">
      {/* Icon/Indicator */}
      <div className="w-12 h-12 border rounded-xl border-slate-400 flex items-center justify-center text-2xl mb-6 group-hover:scale-110 group-hover:border-[#FF6900] transition-all duration-500 shadow-xl">
         <span className="text-[#FF6900]">02</span>
      </div>

      <h3 className="text-2xl font-bold  mb-4 tracking-tight transition-colors group-hover:text-[#FF6900]">
        Our Vision
      </h3>

      <p className="text-gray-400 text-[16px] leading-relaxed font-light">
        Our vision is to become a trusted partner that transforms ideas into impact and ambition into achievement. We strive to be the agency that businesses turn to when they want to make a real difference in their market.
      </p>

      {/* Pulsing Corner Decoration */}
      <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        <div className="w-2 h-2 bg-[#FF6900] rounded-full animate-pulse shadow-[0_0_10px_#FF6900]" />
      </div>
    </div>
  </div>
</div>
          </div>

          {/* IMAGE SIDE WITH TILT EFFECT */}
          <div 
            className='w-full lg:w-1/2 flex justify-center items-center perspective-1000'
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            <div ref={imageRef} className="relative z-10 p-3 bg-white rounded-[2.5rem] shadow-2xl border border-gray-100">
              <img 
                className='w-full max-w-[450px] h-auto rounded-[2rem] object-cover select-none' 
                src='/assets/ab-5.png' 
                alt="Yastaz Mission and Vision"
              />
              
              <div className="absolute -bottom-4 -right-4 bg-slate-900 text-white px-6 py-3 rounded-xl shadow-xl">
                <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#FF6900]">Innovation</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};