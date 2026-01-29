import axios from "axios";

const axiosInstance = axios.create({
  // Aapka backend URL
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api/properties",
  
  // Timeout agar server slow ho (Optional)
  timeout: 10000, 
  
  headers: {
    "Content-Type": "application/json",
  },
});

// Request Interceptor (Agar baad mein Auth token bhejna ho)
axiosInstance.interceptors.request.use(
  (config) => {
    // Agar local storage mein token ho toh yahan attach kar sakte hain
    // const token = localStorage.getItem("token");
    // if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response Interceptor (Errors ko centrally handle karne ke liye)
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    const message = error.response?.data?.message || "Something went wrong";
    console.error("API Error:", message);
    return Promise.reject(error);
  }
);

export default axiosInstance;