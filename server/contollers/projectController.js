import Project from "../models/ProjectModel.js";

export const createProject = async (req, res) => {
    try {
        // 1. Data Extract karein
        let projectData = req.body;

        // 2. Images (Gallery) Handling
        // Multer se aane wali files 'req.files' mein hoti hain
        if (req.files && req.files.length > 0) {
            // Hum images ke names ya paths array mein store karenge
            const galleryPaths = req.files.map(file => file.filename); 
            
            // Media object ko initialize karein agar nahi hai
            projectData.media = {
                gallery: galleryPaths,
                featuredImage:"", 
                sitePlans: []
            };
        }

        // 3. Safety Net: JSON Parsing
        // FormData mein arrays string ban jate hain, unhein wapas object banana zaroori hai
        const fieldsToParse = ['pricingTable', 'contentSections', 'projectCategories'];
        
        fieldsToParse.forEach(field => {
            if (typeof projectData[field] === 'string') {
                try {
                    projectData[field] = JSON.parse(projectData[field]);
                } catch (e) {
                    console.error(`❌ Error parsing ${field}:`, e.message);
                }
            }
        });

        // 4. Mongoose Model Validation & Save
        const newProject = new Project(projectData);
        const savedProject = await newProject.save();
        
        console.log("✅ Project Saved Successfully:", savedProject._id);

        res.status(201).json({
            success: true,
            message: "🚀 Project Published Successfully!",
            data: savedProject
        });

    } catch (error) {
        console.error("❌ Controller Error:", error.message);
        res.status(500).json({
            success: false,
            message: "Server Error: Data validation or upload failed",
            error: error.message
        });
    }
};

export const getAllProjects = async (req, res) => {
    try {
        const projects = await Project.find().sort({ createdAt: -1 });
        res.status(200).json({ 
            success: true, 
            count: projects.length,
            data: projects 
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};