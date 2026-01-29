"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Home, ShieldCheck, CreditCard, CheckCircle2, ChevronRight, Lock } from 'lucide-react';
import { useBookingForm } from '@/hooks/usebookingForm';

export default function FlatPurchaseBooking() {
  const propertyPrice = 8500000;
  const downPayment = 60000;
  
  const { formData, handleChange, handleBooking } = useBookingForm(propertyPrice);

  return (
    <div className="min-h-screen mt-13 bg-[#F8FAFC] pb-32 pt-4 font-sans text-slate-900">
      
      {/* 1. Slim Header */}
      <nav className="max-w-6xl mx-auto px-4 mb-8">
        <div className="bg-white/80 backdrop-blur-md border border-slate-200/60 shadow-sm rounded-2xl py-3 px-6 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#FF6900] rounded-xl flex items-center justify-center text-white shadow-md shadow-orange-100">
              <Home size={20} strokeWidth={2.5} />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight text-slate-800 leading-tight">Elysium <span className="text-[#FF6900]">Residency</span></h1>
              <div className="flex items-center gap-1 text-slate-400 text-[10px] font-bold uppercase">
                <MapPin size={10} className="text-[#FF6900]" /> near defence, Karachi
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-green-50 px-3 py-1.5 rounded-lg border border-green-100">
            <Lock size={12} className="text-green-600" />
            <span className="text-green-700 font-bold text-[9px] uppercase tracking-widest">Encrypted</span>
          </div>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* 2. Form Sections */}
          <div className="lg:col-span-8 space-y-6">
            <motion.div 
              initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}
              className="bg-white shadow-sm rounded-[2rem] border border-slate-100 p-6 md:p-8"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 bg-orange-50 rounded-full flex items-center justify-center text-[#FF6900] text-xs font-bold">01</div>
                <h2 className="text-xl font-bold tracking-tight text-slate-800">Personal Details</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {[
                  { label: "First Name", name: "firstName", placeholder: "Abdullah" },
                  { label: "Last Name", name: "lastName", placeholder: "Khan" },
                  { label: "Email Address", name: "email", placeholder: "name@email.com", type: "email" },
                  { label: "Phone Number", name: "phone", placeholder: "03xx xxxxxxx" }
                ].map((field) => (
                  <div key={field.name}>
                    <label className="text-[10px] font-bold text-slate-400 uppercase ml-1 mb-1.5 block tracking-wider">{field.label}</label>
                    <input 
                      name={field.name}
                      type={field.type || "text"}
                      value={formData[field.name]}
                      onChange={handleChange}
                      placeholder={field.placeholder}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-100 focus:bg-white focus:border-orange-200 focus:ring-4 focus:ring-orange-500/5 transition-all outline-none font-medium text-sm text-slate-700"
                    />
                  </div>
                ))}
              </div>

              <div className="mt-5">
                <label className="text-[10px] font-bold text-slate-400 uppercase ml-1 mb-1.5 block tracking-wider">Permanent Address</label>
                <textarea 
                  name="currentAddress"
                  value={formData.currentAddress}
                  onChange={handleChange}
                  rows="2"
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-100 focus:bg-white outline-none transition-all font-medium text-sm resize-none"
                  placeholder="Complete address..."
                />
              </div>
            </motion.div>

            {/* 3. Card Section - More Compact */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
              className="bg-white shadow-sm rounded-[2rem] border border-slate-100 p-6 md:p-8"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-orange-50 rounded-full flex items-center justify-center text-[#FF6900] text-xs font-bold">02</div>
                  <h2 className="text-xl font-bold tracking-tight text-slate-800">Debit / Credit Card</h2>
                </div>
                <div className="flex items-center gap-1.5 bg-green-500/10 px-3 py-1 rounded-full border border-green-100">
                  <CheckCircle2 size={12} className="text-green-600" />
                  <span className="text-[9px] font-black text-green-700 uppercase tracking-tighter">Active</span>
                </div>
              </div>

              <div className="space-y-5">
                <div className="relative">
                  <label className="text-[10px] font-bold text-slate-400 uppercase ml-1 mb-1.5 block tracking-wider">Card Number</label>
                  <div className="relative">
                    <input type="text" placeholder="0000 0000 0000 0000" className="w-full px-4 py-3.5 rounded-xl bg-slate-50 border border-slate-100 outline-none font-mono text-base tracking-widest focus:bg-white transition-all" />
                    <CreditCard className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase ml-1 mb-1.5 block tracking-wider">Expiry</label>
                    <input type="text" placeholder="MM / YY" className="w-full px-4 py-3.5 rounded-xl bg-slate-50 border border-slate-100 outline-none font-semibold text-sm focus:bg-white transition-all" />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase ml-1 mb-1.5 block tracking-wider">CVC</label>
                    <input type="password" placeholder="•••" className="w-full px-4 py-3.5 rounded-xl bg-slate-50 border border-slate-100 outline-none font-bold text-sm focus:bg-white transition-all" />
                  </div>
                </div>
              </div>

              <div className="mt-6 flex items-center gap-2 text-[10px] text-slate-400 font-medium bg-slate-50 p-3 rounded-xl">
                <ShieldCheck className="text-green-500" size={14} />
                Payments secured via industry-standard SSL encryption.
              </div>
            </motion.div>
          </div>

          {/* 4. Sidebar Summary - Slimmer */}
          <div className="lg:col-span-4">
            <div className="sticky top-24 space-y-4">
              <div className="bg-white p-2 rounded-[1.5rem] shadow-sm border border-slate-100">
                <div className="relative h-40 rounded-[1.2rem] overflow-hidden">
                  <img src="/assets/em3.jpeg" className="w-full h-full object-cover" alt="Property" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <div className="absolute bottom-4 left-4 text-white">
                    <p className="text-[8px] font-black uppercase tracking-widest text-orange-400">Selected</p>
                    <h3 className="text-base font-bold">Elysium</h3>
                  </div>
                </div>
                
                <div className="p-4 space-y-3">
                  <div className="flex justify-between items-center text-xs font-bold text-slate-500">
                    <span>Deposit</span>
                    <span className="text-slate-900">PKR {downPayment.toLocaleString()}</span>
                  </div>
                  <div className="pt-3 border-t border-slate-50">
                    <p className="text-[9px] text-slate-400 font-bold uppercase mb-0.5">Total Value</p>
                    <p className="text-xl font-bold text-slate-900 tracking-tight text-[#FF6900]">PKR {propertyPrice.toLocaleString()}</p>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100 flex items-center gap-3">
                <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center text-white">
                  <CheckCircle2 size={16} />
                </div>
                <p className="text-[10px] font-bold text-emerald-800 leading-tight uppercase tracking-tight">Verified Property <br/>Trusted Seller</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 5. Fixed Action Bar - Slimmer & Trusted Green */}
      <motion.div 
        initial={{ y: 50 }} animate={{ y: 0 }}
        className="fixed bottom-6 left-0 right-0 z-[100] px-4"
      >
        <div className="max-w-4xl mx-auto bg-slate-900/95 backdrop-blur-xl rounded-2xl border border-white/10 p-3 md:p-4 shadow-2xl">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-6 pl-2">
                <div>
                  <span className="text-[9px] font-bold text-slate-400 uppercase block tracking-wider mb-0.5">Amount to Pay</span>
                  <span className="text-xl font-bold text-white leading-none">PKR {downPayment.toLocaleString()}</span>
                </div>
                <div className="h-8 w-px bg-white/10 hidden sm:block" />
                <div className="hidden sm:block">
                  <span className="text-[9px] font-bold text-green-500 uppercase block tracking-wider mb-0.5">Security</span>
                  <span className="text-[10px] font-bold text-slate-300 uppercase">end to end encrypted</span>
                </div>
            </div>
            
            <button 
              onClick={handleBooking}
              className="group bg-[#10b981] hover:bg-[#059669] text-white font-bold h-12 px-8 rounded-xl shadow-lg shadow-emerald-500/20 transition-all active:scale-95 flex items-center gap-2 text-xs uppercase tracking-widest"
            >
              Complete Purchase
              <ChevronRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}