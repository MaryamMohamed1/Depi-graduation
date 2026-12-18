import { Router } from "express";
import rateLimit from "express-rate-limit";
import registerUser from "../auth/register.js";
import verifyEmail from "../auth/verifyEmail.js";
import { forgotPassword, resetPassword } from "../auth/forgotPassword.js";
import bcrypt from "bcryptjs";
import User from "../models/user.js";
import { clearSessionCookie, createAccessToken, createSession, publicUser, REFRESH_COOKIE, revokeSession, rotateSession } from "../auth/session.js";
import { requireUser } from "../auth/requireUser.js";

const router = Router();

const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    message: "Too many requests from this IP, please try again later."
});

router.post("/register", async (req, res) => await registerUser(req, res));
router.post("/verify-email", async (req, res) => await verifyEmail(req, res));
router.post("/forgot-password", async (req, res) => await forgotPassword(req, res));
router.post("/reset-password", async (req, res) => await resetPassword(req, res));

router.post("/login", async (req, res) => {
    const email = String(req.body.email || "").trim().toLowerCase();
    const password = String(req.body.password || "");
    const user = await User.findOne({ email });

    if (!user || !(await bcrypt.compare(password, user.password))) {
        return res.status(401).json({ message: "Invalid email or password." });
    }
    if (!user.isVerified) {
        return res.status(403).json({ message: "Please verify your email before logging in." });
    }

    await createSession(user, res);
    return res.status(200).json({ user: publicUser(user), accessToken: createAccessToken(user) });
});

router.post("/refresh-token", async (req, res) => {
    const user = await rotateSession(req.cookies[REFRESH_COOKIE], res);
    if (!user) {
        clearSessionCookie(res);
        return res.status(401).json({ message: "Invalid or expired session." });
    }
    return res.status(200).json({ user: publicUser(user), accessToken: createAccessToken(user) });
});

router.post("/logout", async (req, res) => {
    await revokeSession(req.cookies[REFRESH_COOKIE]);
    clearSessionCookie(res);
    return res.status(204).send();
});

router.get("/me", requireUser, (req, res) => {
    res.status(200).json({ user: publicUser(req.user) });
});

export default router;
