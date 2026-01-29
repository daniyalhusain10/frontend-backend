import express from "express"
import dotenv from "dotenv"
import connectDB from "./config/db.js"
import projectRoutes from "./routes/ProjectRoutes.js"
import bannerRoutes from './routes/bannerRoutes.js'
import cors from 'cors'
import propertyRoutes from "./routes/propertyRoutes.js"; // Path check kar lein
dotenv.config()

const app = express()
app.use(cors()); // Ye line hona lazmi hai
app.use(express.json());
app.use(express.json())
app.use('/uploads', express.static('uploads'));
// test route
app.use('/api/once-projects', projectRoutes);
app.use('/api/banners', bannerRoutes);
app.use("/api/properties", propertyRoutes);
// connect DB
connectDB()

const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
