"use client"
import React, { useRef, useEffect } from 'react';
import { PricingTable } from './PricingTable';

const SectionItem = ({ section, updateSection, removeSection }) => {
    // ... (Pehle wala code same rahega)
    const editorRef = useRef(null);
    useEffect(() => {
        if (editorRef.current && editorRef.current.innerHTML !== section.content) {
            editorRef.current.innerHTML = section.content || "";
        }
    }, []); 

    const handlePaste = (e) => {
        e.preventDefault();
        const text = e.clipboardData.getData('text/plain');
        const html = text.replace(/\n/g, '<br>');
        document.execCommand('insertHTML', false, html);
    };

    const handleFormatting = (command, value = null) => {
        if (!editorRef.current) return;
        editorRef.current.focus();
        document.execCommand(command, false, value);
        updateSection(section.id, 'content', editorRef.current.innerHTML);
    };

    return (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 transition-all hover:border-orange-300 mb-6">
            <div className="flex justify-between items-start mb-4">
                <div className="flex-1 mr-4">
                    <label className="text-[10px] uppercase font-bold text-orange-500 tracking-widest mb-1 block">Section Title</label>
                    <input 
                        type="text" 
                        value={section.title}
                        onChange={(e) => updateSection(section.id, 'title', e.target.value)}
                        placeholder="Features & Amenities" 
                        className="w-full bg-transparent text-xl font-bold text-gray-900 outline-none border-b-2 border-transparent focus:border-orange-500 pb-1"
                    />
                </div>
                <button type="button" onClick={() => removeSection(section.id)} className="p-2 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-full transition-all">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                </button>
            </div>
            <div className="mb-6">
                <label className="text-[10px] uppercase font-bold text-gray-400 tracking-widest mb-1 block">Mini Description</label>
                <textarea 
                    rows="2"
                    value={section.miniDesc || ""}
                    onChange={(e) => updateSection(section.id, 'miniDesc', e.target.value)}
                    placeholder="Briefly explain this section..."
                    className="w-full bg-transparent text-gray-600 text-sm outline-none border-l-2 border-gray-100 pl-3 focus:border-orange-300 py-1 resize-none"
                />
            </div>
            <div className="flex items-center justify-between mb-3 border-t pt-4">
                <label className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">Content Area</label>
                <div className="flex bg-gray-100 p-1 rounded-lg border border-gray-200">
                    <button type="button" onMouseDown={(e) => { e.preventDefault(); handleFormatting('bold'); }} className="px-4 py-1 hover:bg-white rounded-md font-black text-gray-700 text-sm transition-all">B</button>
                </div>
            </div>
            <div ref={editorRef} contentEditable onInput={(e) => updateSection(section.id, 'content', e.currentTarget.innerHTML)} onPaste={handlePaste} suppressContentEditableWarning={true} className="w-full min-h-[150px] p-5 bg-gray-50 border border-gray-100 rounded-xl outline-none prose prose-slate max-w-none focus:bg-white transition-all text-gray-800" />
        </div>
    );
};

const ProjectDetails = ({ 
    projectType, setProjectType,   
    title, setTitle, 
    categories, addCategory, updateCategory, removeCategory,
    sections, addSection, updateSection, removeSection, 
    pricingPlans, addPriceRow, updatePriceRow, removePriceRow 
}) => {

    return (
        <div className="lg:col-span-8 mt-12 md:mt-0 space-y-8">
            <div className="space-y-3 mt-4">
    <label className="text-[11px] uppercase tracking-widest font-bold text-gray-400 block">
        Project Type
    </label>

    <div className="flex flex-wrap gap-3">
        {["Elysium-One", "Elysium-Two", "Elysium-Three"].map((type) => (
            <button
                key={type}
                type="button"
                onClick={() => setProjectType(type)}
                className={`px-6 py-3 rounded-xl border-2 font-bold text-sm transition-all duration-200 shadow-sm ${
                    projectType === type // 👈 Direct comparison yahan karein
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
            {/* MAIN PROJECT TITLE INPUT */}
            <div className="bg-white p-8 rounded-3xl border-2 border-orange-50 shadow-sm">
                <label className="text-[10px] uppercase font-bold text-orange-600 tracking-[0.2em] mb-3 block">Same As Banner Title</label>
                <input 
                    type="text" value={title} onChange={(e) => setTitle(e.target.value)}
                    placeholder="Blue World City - Overseas Block" 
                    className="w-full bg-transparent text-3xl font-bold text-gray-900 outline-none border-b-2 border-transparent focus:border-orange-500 pb-2 transition-all"
                />
            </div>

            {/* --- NAYA SECTION: ADD CATEGORY --- */}
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                <div className="flex justify-between items-center mb-4">
                    <label className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">Project Categories</label>
                    <button 
                        type="button" onClick={addCategory}
                        className="bg-orange-500 text-white px-6 py-2.5 rounded-xl font-bold hover:bg-orange-600 transition-all shadow-md active:scale-95"
                    >
                        + Add Category
                    </button>
                </div>
                
                <div className="flex flex-wrap gap-3">
                    {categories.map((cat, index) => (
                        <div key={index} className="flex items-center bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 group focus-within:border-orange-300 transition-all">
                            <input 
                                type="text" value={cat} 
                                onChange={(e) => updateCategory(index, e.target.value)}
                                placeholder="Flat, Appartment"
                                className="bg-transparent text-sm font-semibold text-gray-700 outline-none w-38"
                            />
                            {categories.length > 1 && (
                                <button 
                                    type="button" onClick={() => removeCategory(index)}
                                    className="ml-2 text-gray-300 hover:text-red-500 transition-colors"
                                >
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                                </button>
                            )}
                        </div>
                    ))}
                </div>
                <p className="text-[10px] text-gray-400 mt-3 italic">Example: Residential, Commercial, Luxury, Ready to Move</p>
            </div>

            {/* DETAILED SECTIONS */}
            <div className="flex justify-between items-center bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                <h3 className="font-bold text-gray-800 text-xl">Detailed Sections</h3>
                <button type="button" onClick={addSection} className="bg-orange-500 text-white px-6 py-2.5 rounded-xl font-bold hover:bg-orange-600 transition-all shadow-md active:scale-95">+ Add New Section</button>
            </div>


            <div className="space-y-6">
                {sections.map((section) => (
                    <SectionItem key={section.id} section={section} updateSection={updateSection} removeSection={removeSection} />
                ))}
            </div>

            <PricingTable pricingPlans={pricingPlans} addPriceRow={addPriceRow} updatePriceRow={updatePriceRow} removePriceRow={removePriceRow} />
        </div>
    );
};

export default ProjectDetails;