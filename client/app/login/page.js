"use client";
import { Mail, Lock, ChevronRight, Loader2, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useLogin } from "@/hooks/useLogin"; // 🎯 Hook Import
import { ConfirmModal } from "@/components/ConfirmModel"; // 🎯 Modal Import
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const LoginPage = () => {
  // Logic ko hook se nikal rahe hain
  const { 
    email, setEmail, 
    setPassword, loading, 
    showConfirm, setShowConfirm, 
    handleLogin, validateAndForgot 
  } = useLogin();

  return (
    <div className="min-h-screen flex items-center justify-center bg-[url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070')] bg-cover bg-center font-sans p-4 relative">
      <ToastContainer theme="colored" />
      
      {/* 🎯 Custom Pop-up Modal */}
      <ConfirmModal 
        isOpen={showConfirm} 
        onClose={() => setShowConfirm(false)} 
        onConfirm={validateAndForgot} 
      />

      <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-[2px]" />

      {/* Back Button */}
      <div className="absolute top-8 left-8 z-20">
        <Link href="/" className="flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-white font-bold text-xs uppercase tracking-widest hover:bg-orange-500 transition-all duration-300 group shadow-xl">
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          Back
        </Link>
      </div>

      <div className="relative w-full max-w-md">
        <div className="bg-white/95 backdrop-blur-xl p-8 md:p-10 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.3)] border border-white/20">
          
          <div className="mb-8 text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse" />
              <span className="text-[10px] font-black text-orange-500 uppercase tracking-[0.3em]">YASTAZ</span>
            </div>
            <h1 className="text-3xl font-black text-slate-800 tracking-tight">Welcome Back</h1>
            <p className="text-slate-500 text-sm font-medium mt-1">Access your dashboard with your credentials</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            {/* Email Input with OnChange */}
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 flex items-center gap-2">
                <Mail size={12} className="text-orange-500" /> Email Address
              </label>
              <input 
                required
                type="email" 
                value={email} // 🎯 Controlled input
                placeholder="admin@yastaz.com"
                className="w-full p-4 bg-slate-50 rounded-2xl text-slate-700 font-bold border-2 border-transparent focus:border-orange-200 outline-none transition-all"
                onChange={(e) => setEmail(e.target.value)} // 🎯 State Update
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 flex items-center gap-2">
                <Lock size={12} className="text-orange-500" /> Password
              </label>
              <input 
                required
                type="password" 
                placeholder="••••••••"
                className="w-full p-4 bg-slate-50 rounded-2xl text-slate-700 font-bold border-2 border-transparent focus:border-orange-200 outline-none transition-all"
                onChange={(e) => setPassword(e.target.value)}
              />
              
              <div className="flex justify-start px-1 mt-1">
                <button 
                  type="button"
                  onClick={() => setShowConfirm(true)} // 🎯 Trigger Modal
                  className="text-[10px] cursor-pointer font-bold text-orange-600 hover:text-orange-700 transition-colors uppercase tracking-widest"
                >
                  Forgot Password?
                </button>
              </div>
            </div>

            <button 
              disabled={loading}
              className="w-full h-16 mt-4 rounded-2xl bg-slate-800 hover:bg-slate-900 text-white font-black text-sm tracking-[0.2em] uppercase transition-all duration-300 flex items-center justify-center gap-3 shadow-xl disabled:opacity-70 group"
            >
              {loading ? <Loader2 className="animate-spin text-orange-500" /> : <> Sign In <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" /> </>}
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-slate-100 text-center">
            <p className="text-xs text-slate-500 font-medium">
              Don't have an account?{" "}
              <Link href="/signup" className="text-orange-600 font-black tracking-tighter hover:text-orange-700 transition-colors underline decoration-2 underline-offset-4">
                Create Account
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;