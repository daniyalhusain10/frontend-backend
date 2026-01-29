"use client";
import axios from "axios"; // standard axios
import { useState, useEffect } from "react";

export function useProperty() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        setLoading(true);
        // 🔥 Yahan pura URL dein ya axiosInstance use karein
        const response = await axios.get("http://localhost:5000/api/properties/all");
        
        
        console.log("Full Response Check:", response.data);
        setProperties(response.data.data || []);
      } catch (err) {
        console.error("❌ API Error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, []);

  return { properties, loading };
}