import mongoose from "mongoose";

const PropertySchema = new mongoose.Schema({
  projectTitle: {
    type: String,
    required: true,
    trim: true
  },
  mainImage: {
    type: String,
    required: false,
  },
  galleryImages: {
    type: [String],
    default: [],
    required: false,
  },
  description: { 
    type: String, 
    required: true 
  }, 
  pricingOptions: [
    {
      bedType: { type: String, required: true },
      unitImage: { type: String, default: "" },
      price: { type: String, required: true },
      size: { type: String },
      // 🔥 Array for multiple percentages like [10, 20, 50]
      paymentPlans: { 
        type: [Number], 
        default: [20] 
      }
    }
  ],
  location: {
    type: String,
    required: true
  },
  projectType: { type: String, required: true }, // 👈 Ye hona lazmi hai
  createdAt: {
    type: Date,
    default: Date.now
  }
}, { 
  strict: true // Taake extra fields (like slug) save na hon
});

const Property = mongoose.models.Property || mongoose.model("Property", PropertySchema);
export default Property;