"use client"
import React from 'react';

export const PricingTable = ({ 
    pricingPlans = [], 
    addPriceRow, 
    updatePriceRow, 
    removePriceRow 
}) => {
    return (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden mt-8">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                <h3 className="font-bold text-gray-800 text-lg">Pricing & Payment Plans</h3>
                <button 
                    type="button" 
                    onClick={addPriceRow} 
                    className="bg-orange-500 text-white px-5 py-2.5 rounded-xl font-bold hover:bg-orange-600 transition-all shadow-md active:scale-95"
                >
                    + Add Row
                </button>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[1000px]">
                    <thead className="bg-gray-50 text-[10px] uppercase font-bold text-gray-500 tracking-wider">
                        <tr>
                            <th className="px-4 py-4 border-b">Apartment Type</th>
                            <th className="px-4 py-4 border-b">Size (sq. ft.)</th>
                            <th className="px-4 py-4 border-b">Total Price (PKR)</th>
                            <th className="px-4 py-4 border-b">Booking</th>
                            <th className="px-4 py-4 border-b">Monthly ×39</th>
                            <th className="px-4 py-4 border-b">Half-Yearly ×7</th>
                            <th className="px-4 py-4 border-b">Possession</th>
                            <th className="px-4 py-4 border-b text-center">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {pricingPlans?.map((row) => (
                            <tr key={row.id} className="hover:bg-orange-50/20 transition-colors">
                                <td className="px-2 py-3">
                                    <input 
                                        type="text" 
                                        value={row.type} 
                                        onChange={(e) => updatePriceRow(row.id, 'type', e.target.value)} 
                                        className="w-full border border-gray-200 rounded-lg px-2 py-2 text-sm outline-none focus:border-orange-500" 
                                        placeholder="e.g. 2 Bed / Shop" 
                                    />
                                </td>
                                <td className="px-2 py-3">
                                    <input 
                                        type="text" 
                                        value={row.size} 
                                        onChange={(e) => updatePriceRow(row.id, 'size', e.target.value)} 
                                        className="w-full border border-gray-200 rounded-lg px-2 py-2 text-sm outline-none focus:border-orange-500" 
                                        placeholder="1200" 
                                    />
                                </td>
                                <td className="px-2 py-3">
                                    <input 
                                        type="text" 
                                        value={row.totalPrice} 
                                        onChange={(e) => updatePriceRow(row.id, 'totalPrice', e.target.value)} 
                                        className="w-full border border-gray-200 rounded-lg px-2 py-2 text-sm outline-none focus:border-orange-500" 
                                        placeholder="12,500,000"
                                    />
                                </td>
                                <td className="px-2 py-3">
                                    <input 
                                        type="text" 
                                        value={row.booking} 
                                        onChange={(e) => updatePriceRow(row.id, 'booking', e.target.value)} 
                                        className="w-full border border-gray-200 rounded-lg px-2 py-2 text-sm outline-none focus:border-orange-500" 
                                        placeholder="1,500,000"
                                    />
                                </td>
                                <td className="px-2 py-3">
                                    <input 
                                        type="text" 
                                        value={row.monthly} 
                                        onChange={(e) => updatePriceRow(row.id, 'monthly', e.target.value)} 
                                        className="w-full border border-gray-200 rounded-lg px-2 py-2 text-sm outline-none focus:border-orange-500" 
                                        placeholder="75,000"
                                    />
                                </td>
                                <td className="px-2 py-3">
                                    <input 
                                        type="text" 
                                        value={row.halfYearly} 
                                        onChange={(e) => updatePriceRow(row.id, 'halfYearly', e.target.value)} 
                                        className="w-full border border-gray-200 rounded-lg px-2 py-2 text-sm outline-none focus:border-orange-500" 
                                        placeholder="350,000"
                                    />
                                </td>
                                <td className="px-2 py-3">
                                    <input 
                                        type="text" 
                                        value={row.possession} 
                                        onChange={(e) => updatePriceRow(row.id, 'possession', e.target.value)} 
                                        className="w-full border border-gray-200 rounded-lg px-2 py-2 text-sm outline-none focus:border-orange-500" 
                                        placeholder="1,200,000"
                                    />
                                </td>
                                <td className="px-2 py-3 text-center">
                                    <button 
                                        type="button" 
                                        onClick={() => removePriceRow(row.id)} 
                                        className="text-gray-300 hover:text-red-500 transition-all p-2 hover:bg-red-50 rounded-full"
                                        title="Delete Row"
                                    >
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                        </svg>
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {pricingPlans?.length === 0 && (
                    <div className="p-12 text-center">
                        <div className="text-gray-300 mb-2 flex justify-center">
                             <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                        </div>
                        <p className="text-gray-400 italic text-sm">No pricing plans added yet. Click "+ Add Row" to start.</p>
                    </div>
                )}
            </div>
        </div>
    );
};