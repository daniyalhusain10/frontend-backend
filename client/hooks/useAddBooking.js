"use client";
import { useState } from "react";
import axiosInstance from "@/lib/axios";

export function useAddBooking() {
  const [loading, setLoading] = useState(false);
  const [projectType, setProjectType] = useState("");
  const [formData, setFormData] = useState({
    projectTitle: "",
    description: "",
    location: "",
    mainImage: null,
    mainImagePreview: null,
    galleryImages: [],
    galleryPreviews: [],
    pricingOptions: [{ 
      bedType: "", 
      price: "", 
      size: "", 
      unitImage: null, 
      unitImagePreview: null,
      paymentPlans: [20] 
    }]
  });

  // --- 🎯 Logic: Main Image Delete ---
  const removeMainImage = () => {
    setFormData((prev) => ({
      ...prev,
      mainImage: null,
      mainImagePreview: null,
    }));
  };

  const handleFileChange = (e) => {
    const { name, files } = e.target;
    if (!files || files.length === 0) return;

    if (name === "mainImage") {
      const file = files[0];
      setFormData({ 
        ...formData, 
        mainImage: file,
        mainImagePreview: URL.createObjectURL(file)
      });
    } else {
      const selectedFiles = Array.from(files);
      const newPreviews = selectedFiles.map(file => URL.createObjectURL(file));
      setFormData({ 
        ...formData, 
        galleryImages: [...formData.galleryImages, ...selectedFiles],
        galleryPreviews: [...formData.galleryPreviews, ...newPreviews]
      });
    }
  };

  const removeGalleryImage = (index) => {
    const updatedImages = formData.galleryImages.filter((_, i) => i !== index);
    const updatedPreviews = formData.galleryPreviews.filter((_, i) => i !== index);
    setFormData({ ...formData, galleryImages: updatedImages, galleryPreviews: updatedPreviews });
  };

  const addPricingRow = () => {
    setFormData({
      ...formData,
      pricingOptions: [...formData.pricingOptions, { 
        bedType: "", price: "", size: "", unitImage: null, unitImagePreview: null,
        paymentPlans: [20] 
      }]
    });
  };

  const removePricingRow = (index) => {
    const updatedOptions = formData.pricingOptions.filter((_, i) => i !== index);
    setFormData({ ...formData, pricingOptions: updatedOptions });
  };

  const handlePricingChange = (index, field, value) => {
    // Top-level fields (projectTitle, location etc)
    if (index === null) {
      setFormData(prev => ({ ...prev, [field]: value }));
      return;
    }

    // Pricing row fields
    const updated = [...formData.pricingOptions];
    if (field === "unitImage") {
      const file = value.target.files[0];
      updated[index][field] = file;
      updated[index]["unitImagePreview"] = URL.createObjectURL(file);
    } else {
      updated[index][field] = value;
    }
    setFormData({ ...formData, pricingOptions: updated });
  };

  const togglePaymentPlan = (index, percent) => {
    const updated = [...formData.pricingOptions];
    const currentPlans = updated[index].paymentPlans;
    if (currentPlans.includes(percent)) {
      updated[index].paymentPlans = currentPlans.filter(p => p !== percent);
    } else {
      updated[index].paymentPlans = [...currentPlans, percent].sort((a, b) => a - b);
    }
    setFormData({ ...formData, pricingOptions: updated });
  };

  const calculateDownpayment = (price, percentage) => {
    if (!price) return "0";
    const numPrice = parseFloat(String(price).replace(/[^0-9.]/g, ''));
    if (isNaN(numPrice)) return "0";
    return (numPrice * (percentage / 100)).toLocaleString();
  };
  const initialState = {
  projectTitle: "",
  description: "",
  location: "",
  mainImage: null,
  mainImagePreview: null,
  galleryImages: [],
  galleryPreviews: [],
  pricingOptions: [{ bedType: "", price: "", size: "", unitImage: null, unitImagePreview: null, paymentPlans: [20] }]
};

const resetForm = () => {
  setFormData(initialState);
  setProjectType("");
};

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = new FormData();
      data.append("projectTitle", formData.projectTitle);
      data.append("description", formData.description);
      data.append("location", formData.location);
      data.append("projectType", projectType);
      
      if (formData.mainImage) data.append("mainImage", formData.mainImage);
      formData.galleryImages.forEach((file) => data.append("galleryImages", file));

      const pricingData = formData.pricingOptions.map((item, index) => {
        if (item.unitImage instanceof File) {
          data.append(`unitImage_${index}`, item.unitImage);
        }
        return {
          bedType: item.bedType,
          price: item.price,
          size: item.size,
          paymentPlans: item.paymentPlans,
          hasImage: !!item.unitImage 
        };
      });

      data.append("pricingOptions", JSON.stringify(pricingData));
      await axiosInstance.post("/add", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      resetForm();
      alert("🚀 Project Published Successfully!");
    } catch (err) {
      alert("Error: " + (err.response?.data?.message || err.message));
    } finally {
      setLoading(false);
    }
  };

  return { 
    formData, 
    setFormData,
    handleFileChange, 
    handlePricingChange, 
    addPricingRow, 
    removePricingRow, 
    removeGalleryImage,
    removeMainImage, // 🎯 Return correctly
    togglePaymentPlan, 
    handleSubmit, 
    calculateDownpayment, 
    loading,
    projectType, 
    setProjectType
  };
}