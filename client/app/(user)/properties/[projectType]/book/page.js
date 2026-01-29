"use client";
import React from "react";
import Link from "next/link"; 
import { useParams } from "next/navigation"; // 🎯 URL params ke liye
import { useProperty } from "@/hooks/useGetBokingData";
import { ArrowUpRight } from "lucide-react";

const BookingList = () => {
  // 1. URL se projectType nikalna (e.g., elysium-one)
  const { projectType: urlType } = useParams(); 
  const { properties, loading } = useProperty();

  const BASE_URL = "http://localhost:5000"; 

  if (loading) return (
    <div className="h-screen flex items-center justify-center bg-[#F8FAFC]">
      <div className="flex flex-col items-center gap-3">
        <div className="w-10 h-10 border-4 border-orange-500 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-slate-400 font-bold text-xs uppercase tracking-widest">Loading Projects...</p>
      </div>
    </div>
  );

  // 🎯 LOGIC: Saari properties ke bajaye sirf wahi filter karein jo URL se match ho rahi hain
  const filteredProperties = properties?.filter((property) => {
    const dbType = property.projectType?.toLowerCase().trim();
    const targetType = urlType?.toLowerCase().trim();
    return dbType === targetType;
  });

  if (!filteredProperties || filteredProperties.length === 0) {
    return <div className="p-20 text-center font-bold mt-32">Sorry No Projects Available for {urlType}</div>;
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] mt-32 px-6">
      <div className="max-w-7xl mx-auto">
        
        <div className="mb-16">
          <h1 className="text-[50px] font-semibold text-slate-900 tracking-tighter leading-none mb-4 uppercase">
            Projects
          </h1>
        </div>

        {/* 🎯 Grid mein ab sirf filtered properties render hongi */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProperties.map((property, index) => {
            // URL slug logic
            const safeSlug = property.projectType?.toLowerCase().trim() || 
                             property.projectTitle?.toLowerCase().replace(/\s+/g, '-');

            const imagePath = property.mainImage?.replace(/\\/g, "/"); 
            const finalImageUrl = imagePath ? `${BASE_URL}/${imagePath}` : null;

            return (
              <Link 
                key={property._id || index}
                href={`/userBooking/${safeSlug}/${property.pricingOptions?.[0]?._id}`}
                className="group relative bg-white rounded-[2.5rem] overflow-hidden border border-slate-200 shadow-sm hover:shadow-2xl transition-all duration-500 block"
              >
                {/* Image Container */}
                <div className="relative h-72 overflow-hidden bg-slate-200">
                  {finalImageUrl ? (
                    <img 
                      src={finalImageUrl} 
                      alt={property.projectTitle}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      onError={(e) => {
                        e.target.src = "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&q=80";
                      }}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-400 font-bold">No Image</div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60"></div>
                </div>

                <div className="p-8">
                  <h2 className="text-2xl font-bold text-slate-900 uppercase leading-tight group-hover:text-orange-500 transition-colors mb-6">
                    {property.projectTitle}
                  </h2>

                  <div className="pt-6 border-t border-slate-100 flex justify-between items-center">
                    <div>
                      <p className="text-[9px] font-semibold text-slate-400 uppercase mb-1">STARTS FROM</p>
                      <p className="text-xl font-bold tracking-tighter text-slate-900 ">
                        Rs. {Number(property.pricingOptions?.[0]?.price || 0).toLocaleString()}
                      </p>
                    </div>
                    
                    <div className="w-12 h-12 bg-slate-900 rounded-2xl flex items-center justify-center text-white group-hover:bg-orange-500 transition-all duration-300 shadow-xl group-hover:rotate-12">
                      <ArrowUpRight size={20} />
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default BookingList;