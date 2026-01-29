"use client";
import React from "react";
import { useParams, useRouter } from "next/navigation";
import ProjectGallery from "./ProjectGallery";
import PartnerTicker from "./PartnerTicker";
import Link from "next/link";

const ProjectDetailsSection = ({ project,loading }) => {
const handleClick = () => {
  router.push(`/properties/${params.projectType}/book`);

  };

  if (loading) {
    return (
      <div className="w-full py-32 flex flex-col items-center justify-center bg-white">
        <div className="w-12 h-12 border-4 border-orange-500 border-t-transparent rounded-full animate-spin"></div>
        <p className="mt-4 text-zinc-400 font-bold text-xs tracking-widest uppercase">Loading Details...</p>
      </div>
    );
  }

  if (!project) return null;
  const router = useRouter();
  const params = useParams();


  return (
    <div className="h-full">
      <PartnerTicker />
      <div>
        <ProjectGallery project={project} />
      </div>

      {/* Main Container */}
      <div className="w-full bg-white text-zinc-900 py-12 md:py-16 px-4 md:px-6">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-10">
          
          {/* LEFT SIDE: Saara Data */}
          <div className="lg:w-3/4 max-w-5xl space-y-10">
            <div className="">
              <span className="text-orange-600 text-[10px] font-bold uppercase tracking-[0.2em]">
                Exclusive Project
              </span>
              <h1 className="text-2xl md:text-3xl font-bold mt-2 uppercase tracking-tight">
                {project.projectTitle || "Project Details"}
              </h1>
            </div>

            {/* Content Sections */}
            <div className="space-y-10">
              {project.contentSections?.map((section, index) => (
                <div key={index} className="space-y-3 w-full">
                  {/* Fixed alignment here: Items start (Left alignment) */}
                  <div className="flex flex-col items-start text-left gap-1">
                    <h3 className="text-sm font-bold uppercase text-zinc-800">
                      {section.title}
                    </h3>
                    <p className="text-zinc-400 py-2 text-[14px] leading-relaxed max-w-2xl">
                      {section.miniDesc}
                    </p>
                  </div>

                  <ul className="space-y-3">
                    {section.content
                      ?.split(/<br\s*\/?>|\n/gi)
                      .filter((l) => l.trim())
                      .map((line, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-sm text-zinc-600 leading-relaxed">
                          <span className="flex-shrink-0 w-2 h-2 rounded-full bg-orange-500 mt-1.5"></span>
                          <span
                            className="flex-1"
                            dangerouslySetInnerHTML={{ __html: line.trim() }}
                          />
                        </li>
                      ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Pricing Table */}
            <div>
              <p className="text-sm font-bold uppercase text-zinc-800">
                PAYMENT SCHEDULE
              </p>
            </div>
            <div className="overflow-x-auto border border-zinc-100 rounded-xl">
              <table className="w-full text-left min-w-[600px]">
                <thead>
                  <tr className="bg-zinc-50 text-orange-500 uppercase text-sm">
                    <th className="p-4 font-bold">Type</th>
                    <th className="p-4 font-bold">Size</th>
                    <th className="p-4 font-bold">Total Price</th>
                    <th className="p-4 font-bold">Booking</th>
                    <th className="p-4 font-bold">Monthly</th>
                    <th className="p-4 font-bold">Half Yearly</th>
                    <th className="p-4 font-bold">Possession</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100">
                  {project.pricingTable?.map((row, index) => (
                    <tr key={index} className="hover:bg-zinc-50/50 text-black transition-colors">
                      <td className="p-4 font-bold">{row.type}</td>
                      <td className="p-4">{row.size}</td>
                      <td className="p-4 font-bold">{row.totalPrice}</td>
                      <td className="p-4">{row.booking}</td>
                      <td className="p-4">{row.monthly}</td>
                      <td className="p-4">{row.halfYearly}</td>
                      <td className="p-4 text-green-800 font-bold">{row.possession}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-zinc-50 p-6 rounded-xl">
              <p className="font-medium text-zinc-700">💸 Enjoy 10% Discount on Full Payment</p>
              <button
                onClick={handleClick}
                className="bg-orange-500 hover:bg-orange-600 transition-colors text-white text-xl px-10 py-4 rounded-lg active:scale-95 shadow-lg shadow-orange-200"
              >
                Book Now
              </button>
            </div>
          </div>

          {/* RIGHT SIDE: Sidebar */}
          <div className="lg:w-1/4 w-full">
            <div className="p-6 bg-zinc-50 rounded-2xl lg:sticky lg:top-24 border border-zinc-100">
              <div className="mb-6">
                <p className="text-xl font-bold leading-none text-zinc-800">
                  Project Category
                </p>
              </div>

             {/* RIGHT SIDE: Sidebar (Refined & Robust Design) */}
<div className=" w-full">
  <div className="p-1 bg-zinc-100/50 rounded-[2rem] lg:sticky lg:top-24 border border-zinc-200/60 shadow-2xl shadow-zinc-200/50 backdrop-blur-sm">
    <div className="bg-white p-6 rounded-[1.8rem] shadow-inner">
      <div className="mb-8 border-l-4 border-orange-500 pl-4">
        <p className="text-xs font-black tracking-[0.2em] text-orange-500 uppercase mb-1">
          Explore
        </p>
        <h2 className="text-xl font-bold text-zinc-800 tracking-tight">
          Project Categories
        </h2>
      </div>

      {/* Category List */}
      <div className="flex flex-col gap-3">
        {project.projectCategories?.map((cat, index) => (
          <button
            key={index}
            className="group relative flex items-center justify-between w-full px-5 py-4 bg-zinc-50 border border-zinc-100 rounded-2xl transition-all duration-300 hover:bg-orange-500 hover:border-orange-400 hover:shadow-lg hover:shadow-orange-200 active:scale-[0.98]"
          >
            <div className="flex items-center gap-3">
              {/* Animated Dot */}
              <span className="h-2 w-2 rounded-full bg-orange-500 group-hover:bg-white transition-colors duration-300"></span>
              <span className="text-sm font-bold uppercase tracking-wide text-zinc-700 group-hover:text-white transition-colors duration-300">
                {cat}
              </span>
            </div>
            
            {/* Arrow Icon */}
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              className="h-5 w-5 text-zinc-400 group-hover:text-white group-hover:translate-x-1 transition-all duration-300" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="with 9 5l7 7-7 7" />
            </svg>
          </button>
        ))}
      </div>

      {/* Optional: Sidebar Footer Help Card */}
      <div className="mt-8 p-4 bg-orange-50 rounded-2xl border border-orange-100">
        <p className="text-[11px] text-orange-700 font-medium leading-relaxed">
          Need more info about these categories? 
          <Link href={"/contact"}>
          <span className="block font-bold underline cursor-pointer">Contact our agents.</span>
          </Link>
        </p>
      </div>
    </div>
  </div>
</div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ProjectDetailsSection;