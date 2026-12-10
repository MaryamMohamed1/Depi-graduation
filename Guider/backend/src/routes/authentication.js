import { Router } from "express";
import rateLimit from "express-rate-limit";
import registerUser from "../auth/register.js";
import verifyEmail from "../auth/verifyEmail.js";
import { forgotPassword, resetPassword } from "../auth/forgotPassword.js";

const router = Router();

const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    message: "Too many requests from this IP, please try again later."
});

router.post("/register", limiter, async (req, res) => await registerUser(req, res));
router.post("/verify-email", limiter, async (req, res) => await verifyEmail(req, res));
router.post("/forgot-password", limiter, async (req, res) => await forgotPassword(req, res));
router.post("/reset-password", limiter, async (req, res) => await resetPassword(req, res));

router.post("/login", limiter, (req, res) => {
    // TODO: Handle login logic here
});

router.post("/refresh-token", limiter, (req, res) => {
    // TODO: Handle refresh token logic
});

router.post("/logout", limiter, (req, res) => {
    // TODO: Handle logout logic
});


export default router;