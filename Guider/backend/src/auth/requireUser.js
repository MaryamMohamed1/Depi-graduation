import jwt from "jsonwebtoken";
import User from "../models/user.js";

export async function requireUser(req, res, next) {
    const token = (req.headers.authorization || "").replace("Bearer ", "");

    try {
        const { id } = jwt.verify(token, process.env.JWT_SECRET);
        req.user = await User.findById(id);
    } catch {
        req.user = null;
    }

    if (!req.user) {
        return res.status(401).json({ message: "Please log in to continue." });
    }
    next();
}
