"use client";
import { useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { ShieldCheck, Lock, Loader2 } from "lucide-react";
import { toast } from "react-toastify";

const VerifyAndResetPage = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const email = searchParams.get("email"); // URL se user ki identity mil gayi

  const [otp, setOtp] = useState(""); // Code input
  const [newPassword, setNewPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleFinalSubmit = async (e) => {
    e.preventDefault();
    if (otp.length < 6) return toast.error("Please enter the 6-digit code");

    setLoading(true);
    
    // Backend Logic: Hum Email, OTP aur Naya Password bhej rahe hain
    // Backend check karega: "Kya ye OTP is Email ke liye valid hai?"
    try {
      // await axios.post('/api/reset-password', { email, otp, newPassword });
      toast.success("Password changed successfully!");
      router.push("/login"); // Kaam khatam, wapas login par bhej do
    } catch (err) {
      toast.error("Invalid Code or Session Expired");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900 p-6">
      <div className="bg-white max-w-md w-full rounded-[2.5rem] p-10 shadow-2xl">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <ShieldCheck size={30} />
          </div>
          <h2 className="text-2xl font-black text-slate-800">Check Your Email</h2>
          <p className="text-slate-500 text-sm mt-2">
            We've sent a 6-digit code to <br/>
            <span className="font-bold text-slate-700">{email}</span>
          </p>
        </div>

        <form onSubmit={handleFinalSubmit} className="space-y-6">
          {/* OTP Input */}
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
              Enter 6-Digit Code
            </label>
            <input 
              required
              type="text" 
              placeholder="000000"
              maxLength={6}
              className="w-full p-4 bg-slate-50 rounded-2xl text-center text-2xl tracking-[0.5em] font-black text-orange-600 border-2 border-transparent focus:border-orange-500 outline-none transition-all"
              onChange={(e) => setOtp(e.target.value)}
            />
          </div>

          {/* New Password Input */}
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 flex items-center gap-2">
              <Lock size={12} className="text-orange-500" /> Set New Password
            </label>
            <input 
              required
              type="password" 
              placeholder="••••••••"
              className="w-full p-4 bg-slate-50 rounded-2xl text-slate-700 font-bold border-2 border-transparent focus:border-orange-200 outline-none transition-all"
              onChange={(e) => setNewPassword(e.target.value)}
            />
          </div>

          <button 
            disabled={loading}
            className="w-full h-16 bg-slate-800 text-white rounded-2xl font-black uppercase tracking-widest hover:bg-slate-900 transition-all flex items-center justify-center gap-3 shadow-lg"
          >
            {loading ? <Loader2 className="animate-spin" /> : "Verify & Update"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default VerifyAndResetPage;