import Banner from '../models/bannerModel.js';

export const addBanner = async (req, res) => {
    try {
        const { title, description,projectType, bed, startPrice, endPrice, mapUrl } = req.body;
        
        // Agar file upload hui hai toh uska path lo
        const imagePath = req.file ? req.file.path : null;

        const newBanner = new Banner({
            title,
            description,
            bed,
            startPrice,
            endPrice,
            mapUrl,
            projectType,
            image: imagePath // Database mein path save ho jayega
        });

        await newBanner.save();
        res.status(201).json({ success: true, message: "Banner created!" });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};
export const getBanner = async (req, res) => {
    try {
        // Database se saare banners fetch karein (latest first)
        const Banners = await Banner.find({}).sort({ createdAt: -1 });

        res.json({ 
            success: true, 
            data: Banners
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({ 
            success: false, 
            message: "Internal Server Error",
            error: error.message 
        });
    }
};