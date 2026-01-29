import express from 'express';
import { addBanner, getBanner } from '../contollers/bannerController.js';
import upload from '../config/multer.config.js';

const router = express.Router();

// POST: /api/banners/add
router.post('/add', upload.single('image'), addBanner);
router.get('/get',  getBanner);

export default router;