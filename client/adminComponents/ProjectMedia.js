"use client"
import React from 'react';

const ProjectMedia = ({ 
    secondaryImages = [], 
    handleSecondaryImages, 
    removeImage, 
    handleSubmit,
    loading 
}) => {

    const getPreview = (file) => {
        if (!file || !(file instanceof File)) return null;
        return URL.createObjectURL(file);
    };

    return (
        <div className="lg:col-span-4 space-y-6">
            
            {/* Project Gallery */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
                <h3 className="font-bold text-gray-800 mb-4 flex items-center">
                    <span className="w-1.5 h-5 bg-orange-500 rounded-full mr-2"></span> Project Gallery
                </h3>
                
                <div className="grid grid-cols-3 gap-3 mb-4">
                    {secondaryImages.map((img, idx) => (
                        <div key={idx} className="relative h-24 group border rounded-xl overflow-hidden shadow-sm">
                            <img 
                                src={getPreview(img)} 
                                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" 
                                alt={`Gallery ${idx}`} 
                            />
                            
                            {/* 🎯 Center Remove Icon with Overlay */}
                            <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                                <button 
                                    type="button"
                                    onClick={() => removeImage('secondary', idx)} 
                                    className="bg-red-500 text-white rounded-full p-2 shadow-xl hover:bg-red-600 transform hover:scale-110 transition-all active:scale-90"
                                    title="Remove Image"
                                >
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path d="M6 18L18 6M6 6l12 12" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                                    </svg>
                                </button>
                            </div>
                        </div>
                    ))}
                    
                    {/* Upload Trigger */}
                    <label className="h-24 border-2 border-dashed border-gray-200 rounded-xl flex flex-col items-center justify-center cursor-pointer hover:bg-gray-50 hover:border-orange-300 transition-all group">
                        <input 
                            type="file" 
                            multiple 
                            accept="image/*" 
                            onChange={(e) => handleSecondaryImages(e.target.files)} 
                            className="hidden" 
                        />
                        <span className="text-gray-400 text-2xl font-light group-hover:text-orange-500 transition-colors">+</span>
                        <span className="text-[10px] text-gray-400 font-bold uppercase group-hover:text-orange-500">Add</span>
                    </label>
                </div>
                <p className="text-[10px] text-gray-400 font-medium italic text-center">
                    * Hover on image to see remove option
                </p>
            </div>

            {/* --- Final Submit Button Section --- */}
            <div className="pt-4">
                <button
                    onClick={handleSubmit}
                    disabled={loading}
                    className={`w-full py-4 rounded-xl font-black text-sm uppercase tracking-widest text-white transition-all shadow-lg flex items-center justify-center gap-3 ${
                        loading 
                        ? "bg-gray-400 cursor-not-allowed" 
                        : "bg-slate-900 hover:bg-black active:scale-[0.98]"
                    }`}
                >
                    {loading ? (
                        <>
                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                            <span>Publishing...</span>
                        </>
                    ) : (
                        <span>Publish Project</span>
                    )}
                </button>
            </div>
            



        </div>
    );
};

export default ProjectMedia;