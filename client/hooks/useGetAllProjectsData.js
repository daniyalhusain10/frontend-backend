"use client";
import { useContext, useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { ShopContext } from "@/context/ShopContext";

export const useGetAllProjectsData = () => {
  const { projectType: urlSlug } = useParams();
  const { projects, loading } = useContext(ShopContext);
  const [projectData, setProjectData] = useState(null);

  useEffect(() => {
    if (!loading && urlSlug && projects?.length > 0) {
      // URL wale slug ko lowercase aur trim karein
      const targetSlug = decodeURIComponent(urlSlug).trim().toLowerCase();

      const found = projects.find((item) => {
        // DB wale projectType ko bhi lowercase aur trim karein
        const dbType = String(item.projectType || "").trim().toLowerCase();
        
        // Ab dono "elysium-one" === "elysium-one" ho jayenge
        return dbType === targetSlug;
      });

      setProjectData(found || null);
    }
  }, [projects, loading, urlSlug]);

  return { projectData, projects, loading };
};