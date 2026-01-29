"use client";
import React from 'react';
import useBannerHook from '@/hooks/useBannerHook';
import { Camera, Trash2 } from 'lucide-react';


const BannerComponent = () => {
  const { formData, loading, setProjectType, projectType, handleChange, handleImageChange, removeImage, handleSubmit } = useBannerHook();

  return (
    <div className="min-h-screen flex items-center justify-center font-sans p-4">
      <div className="max-w-7xl w-full bg-white rounded-[2rem] shadow-2xl border border-gray-100 p-10">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-10 pb-6 border-b border-gray-100">
          <div className="text-center md:text-left">
            <h2 className="text-4xl font-extrabold text-gray-800 tracking-tight">Banner Details</h2>
            <p className="text-gray-400 mt-2 font-medium">Enhance your property's visual appeal</p>
          </div>

          {/* Image Upload Section */}
          <div className="relative group">
            {formData.imagePreview ? (
              <div className="relative w-48 h-48 rounded-3xl overflow-hidden shadow-lg border-4 border-white transition-all duration-500">
                <img src={formData.imagePreview} alt="Preview" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <button onClick={removeImage} type="button" className="bg-black text-white p-4 rounded-2xl shadow-2xl hover:bg-red-600 transition-all">
                    <Trash2 size={28} strokeWidth={2.5} />
                  </button>
                </div>
              </div>
            ) : (
              <label className="cursor-pointer block">
                <div className="w-48 h-48 bg-gray-50 border-2 border-dashed border-gray-300 rounded-3xl flex flex-col items-center justify-center gap-2 hover:bg-orange-50 hover:border-orange-300 transition-all duration-300 group">
                  <div className="p-4 bg-white rounded-xl shadow-sm group-hover:scale-110 transition-transform duration-300">
                    <Camera className="text-orange-600" size={28} />
                  </div>
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Upload Cover</span>
                  <input type="file" accept="image/*" className="hidden" onChange={handleImageChange} />
                </div>
              </label>
            )}
          </div>
        </div>

        {/* Form Section */}
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          <div className="space-y-5">
            <div className="group">
              <label className="block text-xs font-bold text-gray-500 mb-1 uppercase tracking-wider">Property Title</label>
              <input type="text" name="title" value={formData.title} onChange={handleChange} placeholder="Luxury Penthouse" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-orange-400 focus:border-orange-500 outline-none transition-all text-gray-700" />
            </div>

            <div className="group">
              <label className="block text-xs font-bold text-gray-500 mb-1 uppercase tracking-wider">Bed Configuration</label>
              <input type="text" name="bed" value={formData.bed} onChange={handleChange} placeholder="3 Beds + 1 Lounge" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-orange-400 focus:border-orange-500 outline-none transition-all text-gray-700" />
            </div>
          </div>

          <div className="space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <div className="group">
                <label className="block text-xs font-bold text-gray-500 mb-1 uppercase tracking-wider">Min Price</label>
                <input type="number" name="startPrice" value={formData.startPrice} onChange={handleChange} placeholder="0" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-orange-400 focus:border-orange-500 outline-none text-gray-700" />
              </div>
              <div className="group">
                <label className="block text-xs font-bold text-gray-500 mb-1 uppercase tracking-wider">Max Price</label>
                <input type="number" name="endPrice" value={formData.endPrice} onChange={handleChange} placeholder="0" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-orange-400 focus:border-orange-500 outline-none text-gray-700" />
              </div>
            </div>
            <div className="group">
              <label className="block text-xs font-bold text-gray-500 mb-1 uppercase tracking-wider">Map URL</label>
              <input type="url" name="mapUrl" value={formData.mapUrl} onChange={handleChange} placeholder="Google Maps URL" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-orange-400 focus:border-orange-500 outline-none text-gray-700" />
            </div>
          </div>

          {/* 🎯 Project Type (Better Placement) */}
          <div className="md:col-span-2 space-y-3">
            <label className="text-[11px] uppercase tracking-widest font-bold text-gray-400 block">Project Type</label>
            <div className="flex flex-wrap gap-3">
              {["Elysium-One", "Elysium-Two", "Elysium-Three"].map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setProjectType(type)}
                  className={`px-6 py-3 rounded-xl border-2 font-bold text-sm transition-all duration-200 shadow-sm ${
                    projectType === type
                      ? "!bg-orange-500 !border-orange-600 !text-white scale-105 shadow-orange-200"
                      : "bg-white border-gray-100 text-gray-600 hover:border-orange-300"
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
            <input type="hidden" value={projectType || ""} required />
          </div>

          <div className="md:col-span-2 group">
            <label className="block text-xs font-bold text-gray-500 mb-1 uppercase tracking-wider">Short Description</label>
            <textarea name="description" rows="4" value={formData.description} onChange={handleChange} placeholder="Describe the property highlights..." className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-orange-400 focus:border-orange-500 outline-none text-gray-700 resize-none transition-all"></textarea>
          </div>

          <button type="submit" disabled={loading} className={`md:col-span-2 w-full mt-4 font-extrabold py-4 rounded-2xl shadow-lg transition-all active:scale-95 uppercase tracking-wider ${loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-black text-white'}`}>
            {loading ? 'Publishing...' : 'Publish Banner'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default BannerComponent;