'use client';
import { useContext } from 'react';
import { ShopContext } from '@/context/ShopContext';
import Link from 'next/link';
import { ArrowUpRight, MapPin } from 'lucide-react'; 
import { PiBedLight } from "react-icons/pi";

export const BannerList = () => {
  const { banners, backendUrl, loading } = useContext(ShopContext);

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center bg-[#F8FAFC]">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-orange-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-slate-400 font-bold text-xs uppercase tracking-widest">Loading Showcase...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] mt-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <p className="text-[50px] font-semibold text-slate-900 tracking-tighter leading-none">
            Our Projects 
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {banners.length > 0 ? (
            banners.map((item, index) => {
              const imagePath = item.image?.replace(/\\/g, '/');
              const finalImageUrl = `${backendUrl}/${imagePath}`;
              
              // 🎯 URL Friendly Project Type (elysium-one)
              const slug = item.projectType?.toLowerCase().trim() || encodeURIComponent(item.title);

              return (
                <Link 
                  key={item._id || index}
                  href={`/properties/${slug}`} // 🎯 Title ki jagah projectType push ho raha hai
                  className="group relative bg-white rounded-[2.5rem] overflow-hidden border border-slate-200 shadow-sm hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.15)] transition-all duration-500 block"
                >
                  <div className="relative h-72 overflow-hidden bg-slate-200">
                    <img 
                      src={finalImageUrl} 
                      alt={item.title} 
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-70"></div>
                    <div className="absolute bottom-6 left-6 flex items-center gap-2">
                       <MapPin size={14} className="text-orange-400" />
                       <span className="text-white/80 text-[10px] font-bold uppercase tracking-widest">View Property</span>
                    </div>
                  </div>

                  <div className="p-8">
                    <h2 className="text-2xl font-bold text-slate-900 uppercase leading-tight group-hover:text-orange-500 transition-colors mb-4 line-clamp-1">
                      {item.title}
                    </h2>
                    <p className="uppercase text-slate-500 text-sm leading-relaxed line-clamp-2 mb-4 font-medium">
                      {item.description}
                    </p>
                    <div className="flex gap-3 items-center mb-4">
                      <PiBedLight size={25} className="text-slate-700" />
                      <span className="text-xs uppercase tracking-widest font-semibold">{item.bed}</span>
                    </div>

                    <div className="border-t border-slate-100 flex justify-between items-center pt-4">
                      <div>
                        <p className="text-[9px] text-slate-400 uppercase mb-1">Starts From</p>
                        <p className="text-2xl font-bold tracking-tighter text-slate-900">
                          Rs {Number(item.startPrice || 0).toLocaleString()}
                        </p>
                      </div>
                      <div className="w-14 h-14 bg-slate-900 rounded-2xl flex items-center justify-center text-white group-hover:bg-orange-500 transition-all duration-500 shadow-xl group-hover:rotate-[12deg]">
                        <ArrowUpRight size={24} />
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })
          ) : (
            <div className="text-center col-span-full py-20">No Projects Found</div>
          )}
        </div>
      </div>
    </div>
  );
};