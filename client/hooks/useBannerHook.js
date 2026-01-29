'use client';
import { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

const useBannerHook = () => {
    const [loading, setLoading] = useState(false);
    const [projectType, setProjectType] = useState(""); // Project Type State
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        bed: '',
        startPrice: '',
        endPrice: '',
        mapUrl: '',
        image: null,
        imagePreview: null
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setFormData((prev) => ({
                ...prev,
                image: file,
                imagePreview: URL.createObjectURL(file)
            }));
        }
    };

    const removeImage = () => {
        setFormData((prev) => ({
            ...prev,
            image: null,
            imagePreview: null
        }));
    };

    const handleSubmit = async (e) => {
    if (e) e.preventDefault();
console.log("Checking projectType before send:", projectType);
    // 1. Frontend Validation
    if (!projectType) {
        return toast.error("Please select a Project Type!");
    }
    if (!formData.image) {
        return toast.warning("Please upload a banner image!");
    }

    setLoading(true);

    try {
        const data = new FormData();
        
        // 🎯 Pehle fields add karein, phir image (Best practice for Multer)
        data.append('projectType', projectType); 
        data.append('title', formData.title);
        data.append('description', formData.description);
        data.append('bed', formData.bed);
        data.append('startPrice', formData.startPrice);
        data.append('endPrice', formData.endPrice);
        data.append('mapUrl', formData.mapUrl);
        
        if (formData.image) {
            data.append('image', formData.image);
        }

        const response = await axios.post('http://localhost:5000/api/banners/add', data, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });

        toast.success("Banner added successfully!");
        
        // Reset Logic
        removeImage();
        setProjectType(""); 
        setFormData({
            title: '', description: '', bed: '', 
            startPrice: '', endPrice: '', mapUrl: '',
            image: null, imagePreview: null,
        });

    } catch (error) {
        const errorMsg = error.response?.data?.error || "Failed to add banner.";
        toast.error(errorMsg);
    } finally {
        setLoading(false);
    }
};

    return { 
        formData, 
        loading, 
        handleChange, 
        handleImageChange, 
        removeImage, 
        handleSubmit,
        projectType,      // Return kiya
        setProjectType,   // Return kiya
    };
};

export default useBannerHook;