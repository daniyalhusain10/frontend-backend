"use client";
import { useAddBooking } from "@/hooks/useAddBooking";
import { Plus, MapPin, Box, Zap, Camera, UploadCloud, Percent, ChevronRight, Calculator, Trash2, X } from "lucide-react";
const AddProjectPage = () => {
  const { 
  formData, 
  setFormData,
  handleFileChange, 
  handlePricingChange, 
  addPricingRow, 
  removePricingRow,
  removeGalleryImage,
  removeMainImage,
  togglePaymentPlan, 
  handleSubmit, 
  calculateDownpayment,
  setProjectType, // 🎯 Isse check karein
  projectType,    // 🎯 Isse add karein (ye missing tha)
  loading 
} = useAddBooking();

  // Predefined options for payment plans
  const planOptions = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];

  return (
    <div className="min-h-screen  py-12 px-4 font-sans ">
      <div className="max-w-4xl mx-auto">
        
        {/* Header Section */}
        <header className="mb-10 flex justify-between items-center border-b border-orange-100 pb-8">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse" />
              <span className="text-[10px] font-bold text-orange-500 uppercase tracking-widest">YASTAZ</span>
            </div>
            <h1 className="text-4xl font-black text-slate-800 tracking-tight">
              Add Project
            </h1>
          </div>
          <div className="bg-orange-300 p-4 rounded-3xl shadow-xl shadow-orange-200 text-white">
            <Zap size={28} fill="currentColor" />
          </div>
        </header>
        {/* Project Type Selection Section */}
<div className="md:col-span-2 space-y-3 mb-8">
  <label className="text-[11px] uppercase tracking-widest font-bold text-gray-400 block">
    Project Type
  </label>
  <div className="flex flex-wrap gap-3">
    {["Elysium-One", "Elysium-Two", "Elysium-Three"].map((type) => (
      <button
        key={type}
        type="button"
        onClick={() => setProjectType(type)} // 🎯 Click par type save hogi
        className={`px-6 py-3 rounded-xl border-2 font-bold text-sm transition-all duration-200 shadow-sm ${
          projectType === type // 🎯 Agar select hai to orange color
            ? "!bg-orange-500 !border-orange-600 !text-white scale-105 shadow-orange-200"
            : "bg-white border-gray-100 text-gray-600 hover:border-orange-300"
        }`}
      >
        {type}
      </button>
    ))}
  </div>
</div>

        <form onSubmit={handleSubmit} className="space-y-8">
          
          {/* 1. Core Details */}
          <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-orange-50">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-2 flex items-center gap-2">
                  <Box size={14} className="text-orange-500" /> Project Asset
                </label>
                <input 
                  type="text"
                  value={formData.projectTitle} // 🎯 Ye line add karein
                  placeholder="e.g. Elysium Grand"
                  className="w-full p-4 bg-gray-50 rounded-2xl text-slate-700 font-bold border-2 border-transparent focus:border-orange-200 outline-none transition-all"
                  onChange={(e) => setFormData({...formData, projectTitle: e.target.value})}
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-2 flex items-center gap-2">
                  <MapPin size={14} className="text-orange-500" /> Location Node
                </label>
                <input 
                  type="text" 
                  value={formData.location} // 🎯 Ye line add karein
                  placeholder="e.g. Blue Area, Islamabad"
                  className="w-full p-4 bg-gray-50 rounded-2xl text-slate-700 font-bold border-2 border-transparent focus:border-orange-200 outline-none transition-all"
                  onChange={(e) => setFormData({...formData, location: e.target.value})}
                />
              </div>
              
              <div className="md:col-span-2 space-y-2">
                <textarea 
                  placeholder="Enter Project Description..."
                  className="w-full p-4 bg-gray-50 rounded-2xl text-slate-700 font-medium border-2 border-transparent focus:border-orange-200 outline-none transition-all h-32 resize-none"
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                />
              </div>
            </div>
          </div>

        {/* 2. Media Uploads with PREVIEWS & DELETE */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Main Card Image */}
            <div className="bg-slate-600 rounded-[2.5rem] p-6 text-white shadow-xl relative overflow-hidden group">
              <h3 className="font-bold text-sm mb-4 flex items-center gap-2 text-white">
                <Camera size={18} />Card Image
              </h3>
              
              {formData.mainImagePreview ? (
                <div className="relative h-28 w-full">
                  <img src={formData.mainImagePreview} className="h-full w-full object-cover rounded-2xl" alt="preview" />
                  {/* Center Delete Icon */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-2xl">
                    <button 
                      type="button"
                      onClick={() => setFormData({ ...formData, mainImage: null, mainImagePreview: null })}
                      className="p-3 bg-red-500 hover:bg-red-600 text-white rounded-full transition-all transform hover:scale-110 shadow-lg"
                    >
                      <Trash2 size={24} />
                    </button>
                  </div>
                </div>
              ) : (
                <div className="relative h-28 bg-white/5 rounded-2xl border-2 border-dashed border-white/20 flex flex-col items-center justify-center hover:border-orange-500 transition-all cursor-pointer">
                  <input  type="file" name="mainImage" onChange={handleFileChange} className="absolute inset-0 opacity-0 cursor-pointer" />
                  <UploadCloud size={24} className="mb-1" />
                  <span className="text-[10px] font-bold uppercase tracking-widest">Upload Main</span>
                </div>
              )}
            </div>

            {/* Gallery Images with Multi-Preview & Delete */}
            <div className="bg-slate-600 rounded-[2.5rem] p-6 text-white shadow-xl">
              <h3 className="font-bold text-sm mb-4 flex items-center gap-2">
                <Plus size={18} />Gallery
              </h3>
              
              <div className="grid grid-cols-4 gap-2 mb-2">
                {/* Existing Previews */}
                {formData.galleryPreviews.map((src, idx) => (
                  <div key={idx} className="relative h-12 w-full group">
                    <img src={src} className="h-full w-full object-cover rounded-lg" alt="preview" />
                    <button 
                      type="button"
                      onClick={() => {
                        const updatedImages = formData.galleryImages.filter((_, i) => i !== idx);
                        const updatedPreviews = formData.galleryPreviews.filter((_, i) => i !== idx);
                        setFormData({ ...formData, galleryImages: updatedImages, galleryPreviews: updatedPreviews });
                      }}
                      className="absolute -top-1 -right-1 bg-red-500 rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X size={10} />
                    </button>
                  </div>
                ))}

                {/* Upload Button (Small Box) */}
                <div className="relative h-12 bg-white/10 rounded-lg border border-dashed border-white/30 flex items-center justify-center hover:bg-white/20 cursor-pointer">
                  <input type="file" name="galleryImages" multiple onChange={handleFileChange} className="absolute inset-0 opacity-0 cursor-pointer" />
                  <Plus size={16} />
                </div>
              </div>
            </div>
          </div>

          {/* 3. Pricing & Dynamic Payment Plans */}
          <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-orange-50">
            <div className="flex justify-between items-center mb-8">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-orange-100 rounded-xl text-orange-500">
                  <Calculator size={20} />
                </div>
                <h2 className="text-lg font-bold text-slate-800">Inventory Pricing</h2>
              </div>

            </div>

            <div className="space-y-6">
              {formData.pricingOptions.map((row, index) => (
                <div key={index} className="p-6 bg-slate-50 rounded-[2rem] space-y-6 border border-slate-100 transition-all hover:bg-white hover:shadow-xl group">
                  
                  {/* Row 1: Basic Stats */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <input 
                      placeholder="Enter A Description"
                      value={row.bedType} // 🎯 Ye line add karein                      placeholder="Appartment Detail , 2bed , 3bed, " 
                      className="p-4 bg-white rounded-2xl text-xs font-bold text-slate-700 outline-none border border-slate-200 focus:border-orange-400"
                      onChange={(e) => handlePricingChange(index, "bedType", e.target.value)}
                    />
                    <input 
                      type="number"
                      value={row.price} // 🎯 Add this
                      placeholder="Total Price" 
                      className="p-4 bg-white rounded-2xl text-xs font-bold text-slate-700 outline-none border border-slate-200 focus:border-orange-400"
                      onChange={(e) => handlePricingChange(index, "price", e.target.value)}
                    />
                   
                  </div>

                  {/* Row 2: Multi-Select Payment Options */}
                  <div className="p-6 bg-white rounded-[1.5rem] border border-orange-100">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-orange-500 rounded-lg text-white"><Percent size={14} /></div>
                          <div>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">Please Select A Down Payment</p>
                            <p className="text-[10px] text-orange-500 font-bold">User Can Select</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-[10px] font-black text-slate-400 uppercase">Min. Booking</p>
                          <span className="text-xl font-black text-orange-600 tracking-tighter">
                            Rs. {calculateDownpayment(row.price, row.paymentPlans[0] || 0)}
                          </span>
                        </div>
                      </div>

                      {/* Percent Options Array */}
                      <div className="flex flex-wrap gap-2">
                        {planOptions.map((percent) => (
                          <button
                            key={percent}
                            type="button"
                            onClick={() => togglePaymentPlan(index, percent)}
                            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
                              row.paymentPlans.includes(percent)
                                ? "b  border-orange-500 shadow-md shadow-orange-100"
                                : "bg-orange-50/50 text-slate-500 border hover:border-orange-200"
                            }`}
                          >
                            {percent}%
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Submit Button */}
          <button 
            disabled={loading}
            className="w-full h-20 rounded-[2.5rem] bg-slate-800 hover:bg-slate-900 text-white font-black text-xl tracking-widest uppercase transition-all duration-500 flex items-center justify-center gap-4 shadow-2xl shadow-orange-200 disabled:opacity-50"
          >
            {loading ? <div className="w-8 h-8 border-4 border-white border-t-transparent rounded-full animate-spin" /> : <>Publish Project <ChevronRight /></>}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddProjectPage;