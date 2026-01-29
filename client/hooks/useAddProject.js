"use client"
import { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

export const useAddProject = () => {
    const [title, setTitle] = useState("");
    const [categories, setCategories] = useState([""]);
    const [loading, setLoading] = useState(false);
    const [projectType, setProjectType] = useState("");

    // --- 🖼️ Image/Gallery State ---
    const [secondaryImages, setSecondaryImages] = useState([]); // Sirf gallery ke liye

    // --- Pricing State ---
    const [pricingPlans, setPricingPlans] = useState([
        { id: Date.now(), type: '', size: '', totalPrice: '', booking: '', monthly: '', halfYearly: '', possession: '' }
    ]);

    // --- Sections State ---
    const [sections, setSections] = useState([
        { id: Date.now(), title: '', miniDesc: '', content: '' }
    ]);

    // --- 📸 Image Handling Logic ---
    const handleSecondaryImages = (files) => {
        const fileArray = Array.from(files);
        setSecondaryImages(prev => [...prev, ...fileArray]);
    };

    const removeImage = (type, index) => {
        if (type === 'secondary') {
            setSecondaryImages(prev => prev.filter((_, i) => i !== index));
        }
    };

    // ... (Existing Logic)
    const addCategory = () => setCategories([...categories, ""]);
    const updateCategory = (index, value) => {
        const newCats = [...categories];
        newCats[index] = value;
        setCategories(newCats);
    };
    const removeCategory = (index) => setCategories(categories.filter((_, i) => i !== index));

    const addPriceRow = () => setPricingPlans([...pricingPlans, { id: Date.now(), type: '', size: '', totalPrice: '', booking: '', monthly: '', halfYearly: '', possession: '' }]);
    const updatePriceRow = (id, field, value) => setPricingPlans(prev => prev.map(row => row.id === id ? { ...row, [field]: value } : row));
    const removePriceRow = (id) => setPricingPlans(prev => prev.filter(row => row.id !== id));

    const addSection = () => setSections([{ id: Date.now(), title: '', miniDesc: '', content: '' }, ...sections]);
    const updateSection = (id, field, value) => setSections(prev => prev.map(sec => sec.id === id ? { ...sec, [field]: value } : sec));
    const removeSection = (id) => setSections(prev => prev.filter(sec => sec.id !== id));

    // --- Final Handle Submit ---
    const handleSubmit = async (e) => {
        if (e) e.preventDefault();
        
        if (!title) return toast.warning("Please add a Project Title!");
        if (!projectType) {
                toast.warning("Please select a Project Type!");
                return;
            }
        setLoading(true);

        // Form Data create karna padega kyunki images File objects hain
        const formData = new FormData();
        formData.append("projectTitle", title);
        formData.append("projectCategories", JSON.stringify(categories.filter(c => c.trim() !== "")));
        
        const cleanPricing = pricingPlans.map(({ id, ...rest }) => rest);
        const cleanSections = sections.map(({ id, ...rest }) => rest);
        
        formData.append("pricingTable", JSON.stringify(cleanPricing));
        formData.append("contentSections", JSON.stringify(cleanSections));
        formData.append("projectType", projectType);

        // Append Gallery Images
        secondaryImages.forEach((file) => {
            formData.append("gallery", file);
        });

        try {
            // Note: Header "Content-Type": "multipart/form-data" axios khud handle kar lega
            const response = await axios.post('http://localhost:5000/api/once-projects/add', formData);
            
            if (response.data.success) {
                toast.success("🚀 Project Published Successfully!");
                // Clear Form
                setTitle("");
                setCategories([""]);
                setSecondaryImages([]);
                setProjectType(""); 
                setPricingPlans([{ id: Date.now(), type: '', size: '', totalPrice: '', booking: '', monthly: '', halfYearly: '', possession: '' }]);
                setSections([{ id: Date.now(), title: '', miniDesc: '', content: '' }]);
            }
        } catch (error) {
            console.error("Submission Error:", error.response?.data);
            toast.error(error.response?.data?.error || "Failed to publish project");
        } finally {
            setLoading(false);
        }
    };

    return {
        title, setTitle, categories, addCategory, updateCategory, removeCategory,
        sections, addSection, updateSection, removeSection,
        pricingPlans, addPriceRow, updatePriceRow, removePriceRow,
        secondaryImages, handleSecondaryImages, removeImage, // Image props
        loading, handleSubmit,
        projectType, setProjectType
    };
};