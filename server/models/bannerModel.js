import mongoose from 'mongoose';

const bannerSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Property title is required'],
        trim: true,
        maxlength: [100, 'Title cannot exceed 100 characters']
    },
    description: {
        type: String,
        required: [true, 'Description is required'],
        trim: true
    },
    bed: {
        type: String, // "3 Beds + 1 Lounge" jaisa format handle karne ke liye String rakha hai
        required: [true, 'Bed configuration is required']
    },
    startPrice: {
        type: Number,
        required: [true, 'Minimum price is required'],
        min: [0, 'Price cannot be negative']
    },
    endPrice: {
        type: Number,
        required: [true, 'Maximum price is required'],
        min: [0, 'Price cannot be negative']
    },
    mapUrl: {
        type: String,
        trim: true,
        // Optional: Google Maps URL validation yahan add kar sakte hain
    },
    image: {
        type: String, // Yahan image ka file path ya URL save hoga
        required: false,
    },
    projectType:{
        type:String,
        required: true
    }
}, {
    timestamps: true // Isse 'createdAt' aur 'updatedAt' fields auto-generate ho jayengi
});

const Banner = mongoose.model('Banner', bannerSchema);

export default Banner;