"use client";
import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "./button";

const bgImages = ["/assets/ab6.png", "/assets/ab5.png", "/assets/ab7.png"];

const AutoScrollText = () => {
  const containerRef = useRef(null);
  const headingRef = useRef(null);
  const subTextRef = useRef(null);
  // Humne badgeRef ko list se nikaal diya hai kyunki niche badge element nahi hai

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % bgImages.length);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // ⚠️ Check: Ensure refs are not null before running GSAP
    if (!headingRef.current || !subTextRef.current) return;

    let ctx = gsap.context(() => {
      gsap.fromTo(
        [headingRef.current, subTextRef.current], // Sirf wahi refs jo niche exist karte hain
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.15,
          ease: "power3.out",
          delay: 0.3
        }
      );
    }, containerRef);
    
    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative min-h-[70vh] flex items-center justify-center bg-black mt-24 px-6 overflow-hidden"
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1, ease: "easeInOut" }}
        >
          <img src={bgImages[index]} alt="bg" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-black/30" />
        </motion.div>
      </AnimatePresence>

      <div className="relative z-10 flex flex-col items-center text-center gap-5 max-w-2xl p-8 md:p-12 rounded-[2.5rem] bg-white/95 backdrop-blur-md shadow-2xl">
        <h1
          ref={headingRef}
          className="text-[50px] font-bold uppercase text-slate-900 leading-tight tracking-tighter"
        >
          Creative Marketing Hub
        </h1>

        <div
          ref={subTextRef}
          className="text-slate-700 font-semibold text-sm md:text-lg leading-relaxed"
        >
          Transforming <span className="text-orange-500">bold ideas</span> into digital
          reality with strategic precision.
        </div>

        <div className="flex gap-4 mt-4">
          <Button text="See Projects" href="/properties" />
          <Button text="Contact" href="/contact" />
        </div>
      </div>
    </div>
  );
};

export default AutoScrollText;