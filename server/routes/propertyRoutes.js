import express from "express";
import { 
  createProperty, 
  getAllProperties, 

} from "../contollers/propertyController.js";
import upload from "../config/multer.config.js";

const router = express.Router();

router.post("/add", 
  upload.fields([
    { name: 'mainImage', maxCount: 1 }, 
    { name: 'galleryImages', maxCount: 10 }
  ]), 
  createProperty
);

router.get("/all", getAllProperties);


export default router;