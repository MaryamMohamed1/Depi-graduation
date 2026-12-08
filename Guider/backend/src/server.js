import "dotenv/config"
import express from "express"
import cors from "cors"
import helmet from "helmet"
import cookieParser from "cookie-parser"
import planRoutes from "./routes/planning.js"
import authRoutes from "./routes/authentication.js"

const app = express()
const PORT = process.env.PORT || 3036

app.use(helmet())
app.use(cors())
app.use(express.json())
app.use(cookieParser())

app.get("/api/health", (req, res) => {
    res.status(200).json({ status: "OK" })
})

app.use("/api/planning", planRoutes);
app.use("/api/auth", authRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
})
