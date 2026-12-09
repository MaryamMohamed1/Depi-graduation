import { getRandomToken, sendEmail, hash } from "./helpers.js";
import User from "../models/user.js";
import bcrypt from "bcryptjs";

const registerUser = async (req, res) => {
  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    return res
      .status(400)
      .json({ message: "Username, email, and password are required." });
  }

  const alreadyExists = await User.findOne({ $or: [{ email: email.toLowerCase() }, { username }]});
  if (alreadyExists) {
    return res
      .status(400)
      .json({ message: "User with this email or username already exists." });
  }

  const verifyToken = getRandomToken();

  await User.create({
    username,
    email: email.toLowerCase(),
    password: await bcrypt.hash(password, 10),
    isVerified: false,
    verifyTokenHash: hash(verifyToken),
    verifyTokenExpires: new Date(Date.now() + 24 * 60 * 60 * 1000), // 24 hours
  });

  await sendEmail(
    email,
    "Verify your email",
    `<p>Click <a href="${process.env.FRONTEND_VERIFY_URL}?token=${verifyToken}">here</a> to verify your email.</p>`
  );

  return res.status(201).json({
    message:
      "User registered successfully. Please check your email to verify your account.",
  });
};

export default registerUser;
