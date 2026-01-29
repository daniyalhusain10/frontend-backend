"use client";
import React, { useEffect, useRef } from 'react'
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, Target, Eye, Zap, BarChart3, Users, Rocket, ShieldCheck } from 'lucide-react';
import { Footer } from '@/components/footer';
import { Cta } from '@/components/cta';
import { TextReveal } from '@/components/TextTitleAnimation';
gsap.registerPlugin(ScrollTrigger);

const Page = () => {
  // Unique refs for each section
  const ref1 = useRef(null);
  const ref2 = useRef(null);
  const ref3 = useRef(null);
  const ref4 = useRef(null);
 
  const features = ["Market Research & Analysis", "Lead Generation & Nurturing", "Digital Marketing Strategies", "Sales Funnel Optimization", "CRM", "Brand Positioning", "SEO", "Social Media Management"];
  const adFeatures = ["Creative Campaign Development", "Digital Advertising", "Print & Traditional Media", "Brochure & Flyer Design", "Billboard Advertising", "Video Production", "Brand Identity", "Promotional Materials"];
  const conFeatures = ["Financial Planning & Analysis", "Project Management", "Business Strategy", "Risk Assessment", "Operational Efficiency", "Investment Advisory", "Market Entry Strategies", "Performance Optimization"];
  const eventFeatures = ["Corporate Events", "Product Launches", "Exhibitions", "Seminars", "Award Ceremonies", "Brand Activations", "Venue Management", "Technical Support"];
const mainRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      // Reveal animations for cards
      gsap.from(".reveal-card", {
        y: 60,
        opacity: 0,
        stagger: 0.2,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".reveal-card",
          start: "top 85%",
        }
      });

      // Floating animation for Process steps
      gsap.to(".process-step", {
        y: -10,
        repeat: -1,
        yoyo: true,
        duration: 2,
        stagger: 0.3,
        ease: "sine.inOut"
      });
    }, mainRef);
    return () => ctx.revert();
  }, [])
  
  useEffect(() => {
    let ctx = gsap.context(() => {
      // Section 1 & 3 (Image Right)
      [ref1, ref3].forEach((ref) => {
        if (ref.current) {
          gsap.from(ref.current.querySelectorAll(".anim-text"), { opacity: 0, x: -50, stagger: 0.2, scrollTrigger: { trigger: ref.current, start: "top 80%" } });
          gsap.from(ref.current.querySelectorAll(".anim-chip"), { opacity: 0, scale: 0.8, stagger: 0.1, scrollTrigger: { trigger: ref.current, start: "top 85%" } });
          gsap.from(ref.current.querySelector(".anim-img"), { opacity: 0, x: 50, duration: 1, scrollTrigger: { trigger: ref.current, start: "top 75%" } });
        }
      });

      // Section 2 & 4 (Image Left)
      [ref2, ref4].forEach((ref) => {
        if (ref.current) {
          gsap.from(ref.current.querySelectorAll(".anim-text"), { opacity: 0, x: 50, stagger: 0.2, scrollTrigger: { trigger: ref.current, start: "top 80%" } });
          gsap.from(ref.current.querySelectorAll(".anim-chip"), { opacity: 0, scale: 0.8, stagger: 0.1, scrollTrigger: { trigger: ref.current, start: "top 85%" } });
          gsap.from(ref.current.querySelector(".anim-img"), { opacity: 0, x: -50, duration: 1, scrollTrigger: { trigger: ref.current, start: "top 75%" } });
        }
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <div className=" bg-white">
    <TextReveal  title={"Our Expertise"} classNamet='  text-[#FF8940]   mt-32 ' description={"Your trusted partner in business growth and transformation"}/>    

      {/* 01 Sales & Marketing */}
      <section ref={ref1} className="w-full py-20  px-6">
        <div className="max-w-5xl mx-auto flex flex-col lg:flex-row items-center gap-16">
          <div className="w-full lg:w-3/5 space-y-6">
            <div className="anim-text"><span className="text-6xl font-bold text-orange-100">01</span><p className="text-5xl tracking-tighter font-bold">Sales and Marketing</p></div>
            <p className="anim-text text-gray-500">We craft effective strategies to grow your market share and boost revenue.</p>
            <div className="flex flex-wrap gap-3">
              {features.map((f, i) => (
                <div key={i} className="anim-chip flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-full border border-gray-200">
                  <div className="bg-[#E96629] p-0.5 rounded-full"><Check size={12} className="text-white" /></div>
                  <span className="text-sm font-bold text-gray-700">{f}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="w-full lg:w-2/5 anim-img"><img src="/assets/ab5.png" className="rounded-[2.5rem] shadow-2xl border-8 border-white" /></div>
        </div>
      </section>

      {/* 02 Advertising */}
      <section ref={ref2} className="w-full py-20 px-6 bg-gray-50/50">
        <div className="max-w-6xl mx-auto flex flex-col-reverse lg:flex-row items-center gap-16">
          <div className="w-full lg:w-2/5 anim-img"><img src="/assets/ab6.png" className="rounded-[2.5rem] shadow-2xl border-8 border-white" /></div>
          <div className="w-full lg:w-3/5 space-y-6">
            <div className="anim-text"><span className="text-6xl font-bold text-blue-100">02</span><p className="text-5xl tracking-tighter font-bold">Advertising</p></div>
            <p className="anim-text text-gray-500">Creating noise that matters. Memorable ads across digital and traditional media.</p>
            <div className="flex flex-wrap gap-3">
              {adFeatures.map((f, i) => (
                <div key={i} className="anim-chip flex items-center gap-2 px-4 py-2 bg-white rounded-full border border-gray-200 shadow-sm">
                  <div className="bg-[#E96629] p-0.5 rounded-full"><Check size={12} className="text-white" /></div>
                  <span className="text-sm font-bold text-gray-700">{f}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 03 Consultancy */}
      <section ref={ref3} className="w-full py-20 px-6">
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-16">
          <div className="w-full lg:w-3/5 space-y-6">
            <div className="anim-text"><span className="text-6xl font-bold text-orange-100">03</span><p className="text-5xl tracking-tighter font-bold">Financial/Project <p>Consultancy</p></p></div>
            <p className="anim-text text-gray-500">Expert guidance for confident business decisions and measurable growth.</p>
            <div className="flex flex-wrap gap-3">
              {conFeatures.map((f, i) => (
                <div key={i} className="anim-chip flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-full border border-gray-200">
                  <div className="bg-[#E96629] p-0.5 rounded-full"><Check size={12} className="text-white" /></div>
                  <span className="text-sm font-bold text-gray-700">{f}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="w-full lg:w-2/5 anim-img"><img src="/assets/ab7.png" className="rounded-[2.5rem] shadow-2xl border-8 border-white" /></div>
        </div>
      </section>

     
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-8">
          <div className="reveal-card bg-white p-10 rounded-[2.5rem] shadow-sm border border-slate-100 flex flex-col justify-between group hover:shadow-xl transition-all duration-500">
            <div>
              <div className="w-14 h-14 bg-orange-100 rounded-2xl flex items-center justify-center mb-6 text-[#E96629]">
                <Target size={32} />
              </div>
              <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
              <p className="text-slate-500 leading-relaxed text-lg">
                At YASTAZ, we ignite growth through creativity and strategy — delivering excellence in advertising, sales, and marketing while offering expert guidance in project and financial consultancy.
              </p>
            </div>
            <div className="mt-8 pt-8 border-t border-slate-50 text-[#E96629] font-bold group-hover:translate-x-2 transition-transform">
              Empowering Brands →
            </div>
          </div>

          <div className="reveal-card bg-[#1a1a1a] p-10 rounded-[2.5rem] shadow-xl text-white flex flex-col justify-between group hover:bg-black transition-all duration-500">
            <div>
              <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center mb-6 text-orange-400">
                <Eye size={32} />
              </div>
              <h2 className="text-3xl font-bold mb-4">Our Vision</h2>
              <p className="text-slate-300 leading-relaxed text-lg">
                To become a trusted partner that transforms ideas into impact and ambition into achievement. We strive to be the agency businesses turn to for real market difference.
              </p>
            </div>
            <div className="mt-8 pt-8 border-t border-white/10 text-orange-400 font-bold group-hover:translate-x-2 transition-transform">
              Transforming Ideas →
            </div>
          </div>
        </div>
      </section>

    

      {/* --- OUR PROCESS: STEP FLOW --- */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-20">
         <TextReveal  title={"Our Process"} description={"How we turn your vision into success"}/>
        </div>

        <div className=" flex md:justify-center flex-wrap gap-4">
          {["Discovery", "Strategy", "Execution", "Optimization"].map((step, idx) => (
            <div key={idx} className=" max-w-[250px] relative bg-gray-100 p-8 rounded-[2rem] border-2 border-slate-50 text-center group hover:border-[#E96629] transition-colors">
              <div className="absolute top-2 left-1/2 -translate-x-1/2 w-10 h-10 bg-[#E96629] text-white rounded-full flex items-center justify-center font-black shadow-lg">
                {idx + 1}
              </div>
              <h4 className="text-xl font-bold mt-7 mb-2">{step}</h4>
              <p className="text-xs text-slate-700 leading-relaxed">
                {idx === 0 && "We start by understanding your business, goals, challenges, and target audience through comprehensive research and consultation."}
                {idx === 1 && "Based on our findings, we develop a customized strategy that aligns with your objectives and maximizes your ROI."}
                {idx === 2 && "Our team brings the strategy to life with creative excellence, technical expertise, and meticulous attention to detail."}
                {idx === 3 && "We continuously monitor performance, gather insights, and refine our approach to ensure sustained success and growth."}
              </p>
            </div>
          ))}
        </div>
      </section>
      <Cta />
      <Footer />

    
    </div>
  )
}

export default Page;