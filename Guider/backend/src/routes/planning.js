import { Router } from "express";
import fs from "fs"
import { planTrip } from "../planner.js"

const places = JSON.parse(fs.readFileSync("./src/data/places.json", "utf-8"))
const router = Router();

router.post("/plan", async (req, res) => {
    const prefs = req.body;

    const plan = await planTrip(places, prefs);
    res.status(200).json({ plan });
});

export default router;