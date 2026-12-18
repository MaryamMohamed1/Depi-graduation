import "dotenv/config"
import express from "express"
import mongoose from "mongoose"
import cors from "cors"
import helmet from "helmet"
import cookieParser from "cookie-parser"
import planRoutes from "./routes/planning.js"
import authRoutes from "./routes/authentication.js"
import meRoutes from "./routes/me.js"

const app = express()

app.set("trust proxy", 1)

app.use(helmet())
app.use(cors({
  origin: process.env.CLIENT_URL,
  credentials: true
}))
app.use(express.urlencoded({ extended: false }))
app.use(express.json())
app.use(cookieParser())

app.get("/api/health", (req, res) => {
    res.status(200).json({ status: "OK" })
})

app.use("/api/planning", planRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/me", meRoutes);

try {
  await mongoose.connect(process.env.CONNECTION_STRING);
} catch (error) {
  console.error("Error connecting to MongoDB:", error);
  process.exit(1);
}

const PORT = process.env.PORT || 3036
const HOST = process.env.HOST || "0.0.0.0"
app.listen(PORT, HOST, () => {
  console.log(`Server is running on ${HOST}:${PORT}`)
})
