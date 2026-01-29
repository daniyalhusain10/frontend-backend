"use client"; // Next.js App router ke liye zaroori hai
import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

// Register GSAP Plugin
gsap.registerPlugin(ScrollTrigger);

export const StatCard = ({
  value,
  title,
  icon,
  description,
  back = "bg-white", // Default color agar prop na aye
  href = "/services",
}) => {
  const cardRef = useRef(null);

  useEffect(() => {
    const element = cardRef.current;

    // Timeline for Scroll Animation
    gsap.fromTo(
      element,
      {
        backgroundColor: "#ff0000", // Start with RED as you asked
        y: 100,                     // Neeche se upar ayega
        opacity: 0,
        scale: 0.9,
        borderRadius:30,
      },
      {
        backgroundColor: "transparent", // Apne original 'back' prop par chala jayega
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: element,
          start: "top 85%", // Jab card 85% screen par aye tab start ho
          end: "top 50%",
          toggleActions: "play none none reverse",
        },
      }
    );
  }, []);

  return (
    <Link 
      href={href} 
      ref={cardRef}
      className="px-3 sm:h-[350px] group relative block sm:max-w-[400px] mb-10"
    >
      {/* CARD */}
      <div
        className={`${back} py-8 sm:h-[350px] p-7 rounded-[30px] relative overflow-hidden transition-transform duration-300 group-hover:scale-[1.02] shadow-xl`}
      >
        {/* GREY OVERLAY ON HOVER */}
        <div className="absolute inset-0 bg-gray-900/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />

        {/* CONTENT */}
        <div className="relative z-20">
          <div className="flex items-center justify-between">
            <p className="text-3xl sm:text-4xl py-4 font-semibold tracking-tighter text-black group-hover:text-white transition-colors">
              {value}
            </p>
            <span className="bg-orange-500 text-3xl p-3 rounded-xl text-white">
              {icon}
            </span>
          </div>

          <p className="mt-3 font-semibold text-black group-hover:text-white transition-colors">
            {title}
          </p>

          <p className="mt-2 text-base text-gray-600 group-hover:text-gray-200 transition-colors line-clamp-3">
            {description}
          </p>
        </div>

        <div className="absolute bottom-10 z-20 flex items-center">
          <p className="group-hover:text-white text-[#E96629] flex items-center font-medium">
            Learn More
            <ArrowRight className="group-hover:translate-x-2 transition-transform ml-4 w-6 h-6" />
          </p>
        </div>

       
      </div>
    </Link>
  );
};