import mongoose from 'mongoose';

const ProjectSchema = new mongoose.Schema({
  projectTitle: { type: String, required: true },
  projectCategories: [String],
  projectType: {type: String, required:true },
  // Inhein simple Array of Objects rakhein
  contentSections: { type: Array, default: [] },
  pricingTable: { type: Array, default: [] },

      media: {
        featuredImage: { type: String, default: "" },
        gallery: [{ type: String }], // Isse Mongoose ko pata hota hai ke ye strings ka array hai
        sitePlans: [{ type: String }]
    },
  publishedAt: { type: Date, default: Date.now }
}, { 
  timestamps: true,
  strict: false // Taake agar thora bohot format ka farq ho toh crash na kare
});

export default mongoose.models.Project || mongoose.model('Project', ProjectSchema);