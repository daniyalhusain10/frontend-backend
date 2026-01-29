"use client";
import { createContext, useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";

export const ShopContext = createContext();

const ShopContextProvider = (props) => {
    const backendUrl = "http://localhost:5000"; 

    // 1. Purana Logic (Banners) - Isko nahi chhera
    const [banners, setBanners] = useState([]);
    const [loading, setLoading] = useState(false);

    // 2. Naya Logic (Projects) - New State for your new object
    const [projects, setProjects] = useState([]);
    const [projectsLoading, setProjectsLoading] = useState(false);

    // --- Purana Function ---
    const getBanners = async () => {
        setLoading(true);
        try {
            const response = await axios.get(`${backendUrl}/api/banners/get`);
            if (response.data && response.data.success) {
                setBanners(response.data.data);
            }
        } catch (error) {
        } finally {
            setLoading(false);
        }
    };

    const getProjects = async () => {
        setProjectsLoading(true);
       try {
  const response = await fetch(`${backendUrl}/api/once-projects/all`);
  const result = await response.json(); // Fetch mein json() parse karna parta hai

  console.log(result, "this is clean response");

  // Agar backend { success: true, data: [...] } bhej raha hai
  if (result.success && result.data) {
    setProjects(result.data); 
  } 
  // Agar backend direct array [...] bhej raha hai
  else if (Array.isArray(result)) {
    setProjects(result);
  }
            } catch (error) {
            console.error("Fetching projects failed:", error);
            }
    };

    // Dono ko load karein
    useEffect(() => {
        getBanners();
        getProjects();
    }, []);

    const value = {
        // Purana data
        banners,
        loading,
        getBanners,
        
        // Naya data
        projects,
        projectsLoading,
        getProjects,

        backendUrl,
    };

    return (
        <ShopContext.Provider value={value}>
            {props.children}
        </ShopContext.Provider>
    );
};

export default ShopContextProvider;