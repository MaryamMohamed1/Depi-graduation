import "dotenv/config"
import express from "express"
import cors from "cors"

const app = express()
const PORT = process.env.PORT || 3036

app.use(express.json())
app.use(cors())

app.get("/api/health", (req, res) => {

})

app.post("/api/plan", async (req, res) => {

})

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
})
