import User from "../models/user.js";
import { getRandomToken, hash, sendEmail } from "./helpers.js";
import bcrypt from "bcryptjs";

export async function forgotPassword(req, res) {
    const { email } = req.body;
    
    const user = await User.findOne({
        email: email.toLowerCase()
    });

    if (user) {
        let resetToken = getRandomToken();
        user.resetTokenHash = hash(resetToken);
        user.resetTokenExpires = new Date(Date.now() + 60 * 60 * 1000);

        await user.save();

        await sendEmail(
            email,
            "Reset your password",
            `<p>Click <a href="${process.env.FRONTEND_RESET_URL}?token=${resetToken}">here</a> to reset your password. This link will expire in 1 hour.</p>`
        );

        return res.status(200).json({
            message: "If an account with that email exists, a password reset link has been sent."
        })
    }
}

export async function resetPassword(req, res) {
    const { token, newPassword } = req.body;

    const user = await User.findOne({
        resetTokenHash: hash(token),
        resetTokenExpires: { $gt: new Date() }
    });

    if (user) {
        user.password = await bcrypt.hash(newPassword, 10);
        user.resetTokenHash = undefined;
        user.resetTokenExpires = undefined;

        await user.save();

        return res.status(200).json({
            message: "Your password has been reset. You can now log in with your new password."
        });
    }

    return res.status(400).json({
        message: "Invalid or expired reset token."
    });
}