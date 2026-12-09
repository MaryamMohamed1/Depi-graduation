import { Router } from "express";
import fs from "fs"
import { planTrip } from "../planning/planner.js"
import rateLimit from "express-rate-limit";

const places = JSON.parse(fs.readFileSync("./src/data/places.json", "utf-8"))
const router = Router();

const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 3,
    message: "Too many requests from this IP, please try again later."
});

router.post("/plan", limiter, async (req, res) => {
    const prefs = req.body;

    const plan = await planTrip(places, prefs);
    res.status(200).json({ plan });
});

export default router;