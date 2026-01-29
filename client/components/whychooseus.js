"use client";
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TextReveal } from './TextTitleAnimation';

gsap.registerPlugin(ScrollTrigger);

export const Whychooseus = () => {
  const containerRef = useRef(null);

  const cardsData = [
    { 
      icon: "🎯", 
      title: "Integrated Solutions", 
      description: "We take a 360° approach, aligning sales, marketing, and events for unified success.",
      color: "from-blue-500/20"
    },
    { 
      icon: "👤", 
      title: "Proprietor-Led Focus", 
      description: "As a proprietorship, every client receives dedicated, personalized attention.",
      color: "from-purple-500/20"
    },
    { 
      icon: "📊", 
      title: "Results-Oriented", 
      description: "Our strategies are data-driven and performance-based, ensuring measurable ROI.",
      color: "from-emerald-500/20"
    },
    { 
      icon: "⚡", 
      title: "Versatile Expertise", 
      description: "Our diverse industry experience allows us to adapt, innovate, and deliver results.",
      color: "from-orange-500/20"
    }
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".choice-card", 
        { y: 100, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.1,
          stagger: 0.15,
          ease: "expo.out",
          scrollTrigger: {
            trigger: ".grid-trigger",
            start: "top 80%",
            once:true
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative py-32  text-white overflow-hidden"
    >
      {/* Background Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header Section */}
        <div className="flex flex-col items-center  text-center">
          <TextReveal 
            classNamet="text-black" 
            title="Why Choose Us?"
            description={"Core Strengths"}
          />

          <div className="w-24  bg-gradient-to-r  mt-6"></div>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-trigger grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cardsData.map((card, index) => (
            <div
              key={index}
              className={`choice-card group relative p-[1px] rounded-[30px] overflow-hidden  transition-all duration-500`}
            >
              {/* Card Background Gradient on Hover */}
              <div className={`absolute inset-0  transition-opacity duration-500`} />
              
              <div className="relative z-10 p-8 h-full flex flex-col items-start text-left bg-[#050505d3] backdrop-blur-xl rounded-[23px]">
                {/* Icon Circle */}
                <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-4xl mb-8 group-hover:scale-110 group-hover:border-[#FF6900] transition-all duration-500 shadow-xl">
                  {card.icon}
                </div>

                <h3 className="text-xl font-bold text-white mb-4 tracking-tight transition-colors">
                  {card.title}
                </h3>

                <p className="text-gray-400 text-sm leading-relaxed font-light">
                  {card.description}
                </p>

                {/* Corner Decoration */}
                <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                   <div className="w-2 h-2 bg-[#FF6900] rounded-full animate-pulse" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};