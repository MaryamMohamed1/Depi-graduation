import "dotenv/config"
import express from "express"
import cors from "cors"
import fs from "fs"
import { planTrip } from "./planner.js"

const app = express()
const PORT = process.env.PORT || 3036

app.use(express.json())
app.use(cors())

const places = JSON.parse(fs.readFileSync("./src/data/places.json", "utf-8"))

app.get("/api/health", (req, res) => {
    res.status(200).json({ status: "OK" })
})

app.post("/api/plan", async (req, res) => {
    const prefs = req.body
    
    const plan = await planTrip(places, prefs)
    res.status(200).json({ plan })
})

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
})
