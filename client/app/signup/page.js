"use client";
import { Mail, Lock, ChevronRight, Loader2, UserCircle, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useSignup } from "@/hooks/useSignup"; // 🎯 Hook Import kiya
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const SignupPage = () => {
  // Logic hook se data nikalna
  const { formData, setFormData, loading, handleSignup } = useSignup();

  return (
    <div className="min-h-screen flex items-center justify-center bg-[url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070')] bg-cover bg-center font-sans p-4 relative">
      <ToastContainer theme="colored" />
      
      <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-[2px]" />

      {/* Back Icon Button */}
      <div className="absolute top-8 left-8 z-20">
        <Link 
          href="/login" 
          className="flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-white font-bold text-xs uppercase tracking-widest hover:bg-orange-500 hover:border-orange-600 transition-all duration-300 group shadow-xl"
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          Back
        </Link>
      </div>

      <div className="relative w-full max-w-lg">
        <div className="bg-white/95 backdrop-blur-xl p-8 md:p-10 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.3)] border border-white/20">
          
          {/* Header */}
          <div className="mb-8 text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse" />
              <span className="text-[10px] font-black text-orange-500 uppercase tracking-[0.3em]">Join the Network</span>
            </div>
            <h1 className="text-3xl font-black text-slate-800 tracking-tight">Create Account</h1>
            <p className="text-slate-500 text-sm font-medium mt-1">Fill in the details to register your profile.</p>
          </div>

          <form onSubmit={handleSignup} className="space-y-4">
            {/* Grid for Names */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">First Name</label>
                <input 
                  required
                  type="text" 
                  placeholder="John"
                  value={formData.firstName}
                  className="w-full p-4 bg-slate-50 rounded-2xl text-slate-700 font-bold border-2 border-transparent focus:border-orange-200 outline-none transition-all"
                  onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Last Name</label>
                <input 
                  required
                  type="text" 
                  placeholder="Doe"
                  value={formData.lastName}
                  className="w-full p-4 bg-slate-50 rounded-2xl text-slate-700 font-bold border-2 border-transparent focus:border-orange-200 outline-none transition-all"
                  onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                />
              </div>
            </div>

            {/* Username */}
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 flex items-center gap-2">
                <UserCircle size={12} className="text-orange-500" /> Username
              </label>
              <input 
                required
                type="text" 
                placeholder="johndoe_99"
                value={formData.username}
                className="w-full p-4 bg-slate-50 rounded-2xl text-slate-700 font-bold border-2 border-transparent focus:border-orange-200 outline-none transition-all"
                onChange={(e) => setFormData({...formData, username: e.target.value})}
              />
            </div>

            {/* Email */}
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 flex items-center gap-2">
                <Mail size={12} className="text-orange-500" /> Email Address
              </label>
              <input 
                required
                type="email" 
                placeholder="john@example.com"
                value={formData.email}
                className="w-full p-4 bg-slate-50 rounded-2xl text-slate-700 font-bold border-2 border-transparent focus:border-orange-200 outline-none transition-all"
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
            </div>

            {/* Password */}
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 flex items-center gap-2">
                <Lock size={12} className="text-orange-500" /> Password
              </label>
              <input 
                required
                type="password" 
                placeholder="••••••••"
                value={formData.password}
                className="w-full p-4 bg-slate-50 rounded-2xl text-slate-700 font-bold border-2 border-transparent focus:border-orange-200 outline-none transition-all"
                onChange={(e) => setFormData({...formData, password: e.target.value})}
              />
            </div>

            <button 
              disabled={loading}
              className="w-full h-16 mt-4 rounded-2xl bg-slate-800 hover:bg-slate-900 text-white font-black text-sm tracking-[0.2em] uppercase transition-all duration-300 flex items-center justify-center gap-3 shadow-xl disabled:opacity-70 group"
            >
              {loading ? (
                <Loader2 className="animate-spin text-orange-500" />
              ) : (
                <> Create Account <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" /> </>
              )}
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-slate-100 text-center">
            <p className="text-xs text-slate-500 font-medium">
              Already have an account?{" "}
              <Link href="/login" className="text-orange-600 font-black uppercase tracking-tighter hover:text-orange-700 transition-colors underline decoration-2 underline-offset-4">
                Sign In
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;