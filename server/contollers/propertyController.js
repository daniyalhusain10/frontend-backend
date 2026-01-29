import Property from "../models/propertyModel.js";

export const createProperty = async (req, res) => {
  try {
    const files = req.files || {}; 
    const mainImage = files['mainImage'] ? files['mainImage'][0].path : "";
    const galleryImages = files['galleryImages'] ? files['galleryImages'].map(f => f.path) : [];

    // Body se data nikalen
    const { projectTitle, projectType, description, location, pricingOptions } = req.body;

    // Pricing options ko parse karein agar wo string mein hain
    let parsedPricing = pricingOptions;
    if (typeof pricingOptions === 'string') {
      parsedPricing = JSON.parse(pricingOptions);
    }

    const newProperty = new Property({
      projectTitle,
      projectType, // 🎯 Ensure ye backend model ke field name se match kare
      description,
      location,
      pricingOptions: parsedPricing,
      mainImage,
      galleryImages
    });

    const savedData = await newProperty.save();
    
    res.status(201).json({
      success: true,
      data: savedData
    });

  } catch (error) {
    console.error("Creation Error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};
export const getAllProperties = async (req, res) => {
  try {
    // 🎯 FIX: Selection hata di taake pricingOptions aur description bhi milay
    const properties = await Property.find({}) 
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: properties.length,
      data: properties,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Data fetch karne mein masla hua",
      error: error.message,
    });
  }
};
