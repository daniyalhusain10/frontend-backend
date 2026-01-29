import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import axiosInstance from "@/lib/axios";

export const useLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const router = useRouter();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axiosInstance.post("/login", { email, password });
      toast.success("Login Successful!");
      localStorage.setItem("token", res.data.token);
      router.push(res.data.role === "admin" ? "/admin/dashboard" : "/user/home");
    } catch (err) {
      toast.error(err.response?.data?.message || "Login Failed");
    } finally {
      setLoading(false);
    }
  };

  const validateAndForgot = () => {
    setShowConfirm(false);
    // 🎯 Email Check Logic
    if (!email.toLowerCase().endsWith("@gmail.com")) {
      return toast.error("Please Enter A Correct Email Address");
    }
    
    // Agar sahi hai to navigate
    toast.info("Processing Reset Request...");
    router.push(`/confirm-password?email=${email}`);
  };

  return {
    email, setEmail, password, setPassword, loading,
    showConfirm, setShowConfirm, handleLogin, validateAndForgot
  };
};