"use client";
import { useRef, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";

export default function MagneticButton({ 
  children, 
  href = "#", 
  variant = "primary", // primary ya outline
  className = "" 
}) {
  const btnRef = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  // Colors Logic
  const isPrimary = variant === "primary";
  const bgColor = isPrimary ? "bg-white" : "bg-transparent";
  const textColor = isPrimary ? "text-black" : "text-white";
  const borderColor = isPrimary ? "border-transparent" : "border-white/30";

  const handleMouse = (e) => {
    const { clientX, clientY } = e;
    const { height, width, left, top } = btnRef.current.getBoundingClientRect();
    const x = (clientX - (left + width / 2)) * 0.4;
    const y = (clientY - (top + height / 2)) * 0.4;
    setPosition({ x, y });
  };

  const resetPosition = () => setPosition({ x: 0, y: 0 });

  return (
    <Link href={href} className={`inline-block ${className}`}>
      <div className="relative group p-6">
        <motion.div
          ref={btnRef}
          onMouseMove={handleMouse}
          onMouseLeave={resetPosition}
          animate={{ x: position.x, y: position.y }}
          transition={{ type: "spring", stiffness: 300, damping: 10, mass: 0.5 }}
          className={`relative flex items-center justify-center font-extrabold py-5 px-12 rounded-full overflow-hidden shadow-xl transition-colors duration-300 border ${bgColor} ${textColor} ${borderColor} hover:text-white cursor-pointer`}
        >
          {/* Fill Animation Layer */}
          <div className="absolute inset-0 bg-black translate-y-[100%] group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)]" />

          {/* Button Text */}
          <span className="relative z-10 tracking-[0.15em] text-sm uppercase">
            {children}
          </span>
        </motion.div>

        {/* Magnetic Ring (Styling element) */}
        <motion.div
          animate={{ x: position.x * 0.5, y: position.y * 0.5 }}
          transition={{ type: "spring", stiffness: 100, damping: 15 }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full border border-[#FFB400]/20 rounded-full scale-125 opacity-0 group-hover:opacity-100 pointer-events-none"
        />
      </div>
    </Link>
  );
}