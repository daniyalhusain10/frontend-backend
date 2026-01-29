import express from 'express';
// Aapki existing config file se 'upload' import karein
import upload from '../config/multer.config.js'; 
import { createProject, getAllProjects } from "../contollers/projectController.js"; 

const router = express.Router();

router.post("/add", upload.array('gallery', 15), createProject);

router.get("/all", getAllProjects);

export default router;