"use client";
import React, { useState, useMemo, useEffect } from "react";
import { useParams } from "next/navigation";
import { useProperty } from "@/hooks/useGetBokingData";
import { MapPin, ChevronRight, Lock, ShieldCheck, Wallet, Banknote, BedDouble, Bath, Users } from "lucide-react";
import dynamic from "next/dynamic"; // 🎯 Speed ke liye logic

// 🎯 Gallery ko dynamic load kiya taake content pehle nazar aaye
const PropertyGallery = dynamic(() => import("@/components/PropertyGallery"), { 
  ssr: false,
  loading: () => <div className="h-[400px] bg-slate-100 animate-pulse rounded-[3rem] m-4" /> 
});

const FlatPurchaseBooking = () => {
  const params = useParams();
  const { properties, loading: apiLoading } = useProperty();
  const [selectedPercents, setSelectedPercents] = useState({});
  const [isReady, setIsReady] = useState(false); // 🎯 Content animation logic

  const property = useMemo(() => {
    if (!properties) return null;
    const urlId = params.id || params.title;
    return properties.find(p => 
      String(p._id) === String(urlId) || 
      p.slug === urlId ||
      String(p._id).substring(0, 20) === String(urlId).substring(0, 20)
    );
  }, [properties, params]);

  useEffect(() => {
    if (property) {
      if (property.pricingOptions) {
        const defaults = {};
        property.pricingOptions.forEach(u => {
          if (u.paymentPlans?.length > 0) {
            defaults[u._id] = u.paymentPlans[0];
          }
        });
        setSelectedPercents(defaults);
      }
      // Data milne ke baad content show karne ka signal
      setIsReady(true);
    }
  }, [property]);

  // 🎯 Styling same rakhi hai, bas loading logic update ki hai
  if (apiLoading || !isReady) return (
    <div className="h-screen flex items-center justify-center bg-white">
      <div className="flex flex-col items-center gap-4">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-orange-500"></div>
        <p className="text-slate-400 font-bold text-xs uppercase tracking-widest">Preparing Booking Data...</p>
      </div>
    </div>
  );

  if (!property) return <div className="h-screen flex items-center justify-center font-bold text-slate-400">Project Not Found</div>;

  return (
    <div className={`bg-[#F8FAFC] pb-10 font-sans text-slate-900 overflow-x-hidden transition-opacity duration-500 ${isReady ? 'opacity-100' : 'opacity-0'}`}>
      
      <div className="relative z-50">
        <PropertyGallery allProperties={properties} uid={property._id} />
      </div>

      <div className="relative z-0 max-w-7xl mx-auto px-4 ">
        <div className="mb-10">
          <h1 className="text-4xl font-black text-slate-900 uppercase tracking-tighter">
            Confirm <span className="text-orange-500">Booking</span>
          </h1>
          <div className="flex items-center gap-2 text-slate-500 mt-2 font-bold uppercase tracking-wider text-[10px]">
            <MapPin size={14} className="text-orange-500" />
            {property.projectTitle} • {property.location}
          </div>
        </div>

        <div className="space-y-24">
          {property.pricingOptions?.map((unit) => {
            const currentPercent = selectedPercents[unit._id] || 0;
            const totalAmount = Number(unit.price);
            const bookingAmount = Math.floor((totalAmount * currentPercent) / 100);
            const remainingAmount = totalAmount - bookingAmount;

            return (
              <div key={unit._id} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start border-b border-slate-200 pb-20 last:border-0">
                
                {/* Left Column */}
                <div className="lg:col-span-8 space-y-8">
                  <div className="grid grid-cols-3 gap-4">
                    <div className="bg-white p-5 rounded-[2rem] shadow-sm border border-slate-100 text-center">
                      <BedDouble className="text-orange-500 mx-auto mb-2" size={22} />
                      <p className="text-[9px] font-black uppercase text-slate-400">Bedrooms</p>
                      <p className="text-md font-black text-slate-800">{property?.bedrooms || '3'}</p>
                    </div>
                    <div className="bg-white p-5 rounded-[2rem] shadow-sm border border-slate-100 text-center">
                      <Bath className="text-orange-500 mx-auto mb-2" size={22} />
                      <p className="text-[9px] font-black uppercase text-slate-400">Bathrooms</p>
                      <p className="text-md font-black text-slate-800">{property?.bathrooms || '3'}</p>
                    </div>
                   
                    
                  </div>

                  <div className="flex bg-white rounded-3xl py-10 shadow-sm items-center gap-3">
                    <span className=" text-black px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
                       {unit.bedType}
                    </span>
                  </div>

                  <div className="bg-white rounded-[2rem] p-8 border border-slate-200/60 shadow-sm relative">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-12 h-12 bg-orange-500 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-orange-200">
                        <Wallet size={24} />
                      </div>
                      <div>
                        <h2 className="text-lg font-bold text-slate-800">Payment Plan</h2>
                        <p className="text-xs text-slate-400 font-bold uppercase tracking-tight">Choose down payment</p>
                      </div>
                    </div>

                    <div className="relative">
                      <select 
                        value={currentPercent} 
                        onChange={(e) => setSelectedPercents(prev => ({...prev, [unit._id]: Number(e.target.value)}))}
                        className="w-full h-16 px-6 bg-slate-50 border-2 border-slate-100 rounded-2xl font-black text-xl text-slate-800 focus:outline-none focus:border-orange-500 transition-all appearance-none cursor-pointer"
                      >
                        {unit.paymentPlans?.map((percent) => (
                          <option key={percent} value={percent}>
                            {percent}% Down Payment
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="bg-blue-600 rounded-3xl p-6 text-white flex items-center justify-between shadow-xl shadow-blue-200">
                    <div className="flex items-center gap-4">
                      <ShieldCheck size={32} className="text-blue-200" />
                      <div>
                        <p className="text-xs font-black uppercase tracking-widest text-blue-100 opacity-80">Security Guaranteed</p>
                        <p className="font-bold ">SSL Encrypted Transaction</p>
                      </div>
                    </div>
                    <Lock size={20} className="opacity-40" />
                  </div>
                </div>

                {/* Right Column */}
                <div className="lg:col-span-4 relative">
                  <div className="lg:sticky lg:top-10 z-10">
                    <div className="bg-orange-50 rounded-[3rem] p-8 border-2 border-orange-100 shadow-xl overflow-hidden">
                      <div className="space-y-8">
                        <div>
                          <div className="inline-flex items-center gap-2 bg-orange-500 text-white px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest mb-4">
                            <Banknote size={12} /> Unit Summary
                          </div>
                          <h3 className="text-2xl font-semibold text-slate-900 leading-tighter ">{unit.bedType}</h3>
                        </div>

                        <div className="space-y-4">
                          <div className="flex justify-between items-center text-sm">
                            <span className="text-slate-500 font-bold uppercase text-[10px]">Price</span>
                            <span className="font-bold text-slate-700 font-mono italic text-[12px]">PKR {totalAmount.toLocaleString()}</span>
                          </div>

                          <div className="flex justify-between items-center text-sm">
                            <span className="text-slate-500 font-bold uppercase text-[10px]">Down Payment ({currentPercent}%)</span>
                            <span className="font-black text-orange-600">PKR {bookingAmount.toLocaleString()}</span>
                          </div>
                          
                          <div className="mt-6 p-5 bg-white rounded-3xl border border-orange-200 shadow-inner">
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Remaining Balance</p>
                            <p className="text-xl font-black text-red-400">PKR {remainingAmount.toLocaleString()}</p>
                          </div>

                          <div className="pt-6 border-t border-orange-200">
                            <p className="text-[10px] font-black text-orange-500 uppercase tracking-widest mb-1">Due Today</p>
                            <div className="text-3xl font-black text-slate-900 tracking-tighter">
                              PKR {bookingAmount.toLocaleString()}
                            </div>
                          </div>
                        </div>

                        <button className="group w-full bg-slate-900 text-white h-16 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-black transition-all shadow-lg flex items-center justify-center gap-3 active:scale-95">
                          Book Now
                          <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default FlatPurchaseBooking;