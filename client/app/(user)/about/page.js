"use client";
import React, { useEffect, useRef } from 'react'
import { ScrollRevealSection } from '@/components/textreveal'
import { ScrollRevealSection1 } from "@/components/Vision"
import { CheckCircle2, Users, BarChart3, Rocket } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Cta } from '@/components/cta';
import { Footer } from '@/components/footer';
import { TextReveal } from '@/components/TextTitleAnimation';

gsap.registerPlugin(ScrollTrigger);

const Page = () => {
  const whyChooseRef = useRef(null);
  const associatesRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      // 1. Why Choose Us Animation (Staggered Fade Up)
      gsap.from(".feature-card", {
        opacity: 0,
        y: 50,
        stagger: 0.2,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: whyChooseRef.current,
          start: "top 70%",
          end:"bottom 50%",
          scrub:1,
        }
      });
     
      gsap.from(".section-header", {
        opacity: 0,
        y: -20,
        duration: 0.6,
        scrollTrigger: {
          trigger: ".section-header",
          start: "top 96%",
          end:"bottom 50%",
          scrub:1,
        }
      });
    });

    return () => ctx.revert();
  }, []);

 const features = [
  {
    title: "Integrated Solutions",
    description:
      "We take a 360° approach, aligning sales, marketing, and events for unified success. Our holistic methodology ensures all aspects of your business work together seamlessly.",
    icon: <CheckCircle2 size={22} strokeWidth={1.5} />,
  },
  {
    title: "Proprietor-Led Focus",
    description:
      "As a proprietorship, every client receives dedicated, personalized attention. You're not just a number - you're a valued partner in our shared success.",
    icon: <Users size={22} strokeWidth={1.5} />,
  },
  {
    title: "Results-Oriented",
    description:
      "Our strategies are data-driven and performance-based, ensuring measurable ROI. We don't just promise results - we deliver them and prove it with data.",
    icon: <BarChart3 size={22} strokeWidth={1.5} />,
  },
  {
    title: "Versatile Expertise",
    description:
      "Our diverse industry experience allows us to adapt, innovate, and deliver exceptional results across various sectors and business challenges.",
    icon: <Rocket size={22} strokeWidth={1.5} />,
  },
];
const associates = [
    { name: "TEAM4OVER", tagline: "" },
    { name: "CONSULT-TECH", tagline: "" },
    { name: "Xenova", tagline: "Innovate. Inspire. Elevate." }
  ];


  return (
    <div className="">
    <TextReveal  title={"About Yastaz"} classNamet='  text-[#FF8940]   mt-32 ' description={"Your trusted partner in business growth and transformation"}/>    

      <div className='h-full w-full flex-col lg:flex-row flex lg:items-center lg:justify-center'>
        <ScrollRevealSection 
          title="About Us"
          mainParagraph="We specialize in creating and executing impactful strategies across Sales & Marketing, bold Advertising campaigns, seamless Event Management, and expert Consultancy. Our goal is simple - to turn your business vision into measurable success."
          description="We specialize in creating and executing impactful strategies across Sales & Marketing, bold Advertising campaigns, seamless Event Management, and expert Consultancy. Our goal is simple - to turn your business vision into measurable success."
          description1="With years of experience and a dedication to excellence, we have helped numerous businesses across various industries achieve their goals through innovative thinking and strategic execution."
          images={["/assets/ab3.png", "/assets/ab4.png"]} 
        />
      </div>

      <ScrollRevealSection1 />

<section
  ref={whyChooseRef}
  className="w-full py-24 px-6 bg-[#fafafa]"
>
  <div className="max-w-6xl mx-auto">
<TextReveal  title={"Why Choose Us"}classNamet='py-10' />
    {/* Feature Cards */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-y-10 gap-x-12">
      {features.map((item, index) => (
        <div
          key={index}
          className="group bg-white border border-gray-200/60 rounded-2xl p-8
                     hover:border-[#FF6900]/40 hover:shadow-lg transition-all duration-300"
        >
          <div className="flex gap-6 items-start">
            
            {/* Icon */}
            <div
              className="flex items-center justify-center p-5 rounded-full
                         bg-[#FF6900]/10 text-[#FF6900] group-hover:bg-[#FF6900]/20 transition"
            >
              {item.icon}
            </div>

            {/* Text */}
            <div>
              <h3 className="text-xl md:text-2xl font-semibold text-gray-900 mb-2">
                {item.title}
              </h3>
              <p className="text-gray-700 text-base md:text-lg leading-relaxed max-w-lg">
                {item.description}
              </p>
            </div>

          </div>
        </div>
      ))}
    </div>
  </div>
</section>


    <section className="w-full py-24 px-6 bg-white relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(#FF6900_0.5px,transparent_0.5px)] [background-size:24px_24px] opacity-[0.15] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header Section */}
        <div className="section-header flex flex-col items-center mb-16 text-center">
        <TextReveal  title={"Our Associates"} description={"Working together with industry leaders"}/>
        
        </div>

        {/* Associates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {associates.map((item, index) => (
            <div 
              key={index} 
              className="group relative bg-white p-12 flex flex-col items-center justify-center 
                         rounded-[2.5rem] border border-gray-100 shadow-[0_15px_50px_-20px_rgba(0,0,0,0.05)] 
                         transition-all duration-500 hover:-translate-y-3 hover:shadow-[0_30px_60px_-20px_rgba(255,105,0,0.15)] 
                         cursor-default overflow-hidden"
            >
              {/* Top Accent Line */}
              <div className="absolute top-0 left-0 w-full h-2 bg-gray-100 group-hover:bg-[#FF6900] transition-colors duration-500" />
              
              {/* Brand Name */}
              <h3 className="text-2xl md:text-3xl font-bold text-slate-800 tracking-tighter group-hover:text-[#FF6900] transition-colors duration-300 text-center uppercase">
                {item.name}
              </h3>
              
              {/* Tagline */}
              <div className="mt-4 flex flex-col items-center">
                <div className="h-[1px] w-8 bg-gray-200 group-hover:w-16 group-hover:bg-[#FF6900] transition-all duration-500 mb-4"></div>
                <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-gray-400 group-hover:text-slate-600 transition-colors text-center">
                  {item.tagline || ""}
                </p>
              </div>

              {/* Subtle Decorative Circle */}
              <div className="absolute -bottom-6 -right-6 w-20 h-20 bg-[#FF6900]/5 rounded-full group-hover:scale-150 transition-transform duration-700" />
            </div>
          ))}
        </div>

      
      </div>
    </section>

      {/* Animated Our Associates Section */}
    
      <Cta />
      <Footer />
    </div>
  )
}

export default Page;