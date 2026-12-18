import jwt from "jsonwebtoken";
import RefreshToken from "../models/refreshToken.js";
import User from "../models/user.js";
import { getRandomToken, hash } from "./helpers.js";

export const REFRESH_COOKIE = "refresh_token";
const REFRESH_TOKEN_DAYS = 30;

export function cookieOptions() {
  const isProduction = process.env.NODE_ENV === "production";
  return {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? "none" : "lax",
    path: "/api/auth",
    maxAge: REFRESH_TOKEN_DAYS * 24 * 60 * 60 * 1000,
  };
}

export async function createSession(user, res) {
  const rawToken = getRandomToken();
  await RefreshToken.create({
    user: user._id,
    tokenHash: hash(rawToken),
    expiresAt: new Date(Date.now() + REFRESH_TOKEN_DAYS * 24 * 60 * 60 * 1000),
  });
  res.cookie(REFRESH_COOKIE, rawToken, cookieOptions());
}

export function createAccessToken(user) {
  return jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "15m" });
}

export function publicUser(user) {
  return {
    id: user._id,
    username: user.username,
    email: user.email,
    role: user.role,
    isVerified: user.isVerified,
  };
}

export async function rotateSession(rawToken, res) {
  if (!rawToken) return null;

  const stored = await RefreshToken.findOne({
    tokenHash: hash(rawToken),
    expiresAt: { $gt: new Date() },
  });
  if (!stored) return null;

  const user = await User.findById(stored.user);
  if (!user) return null;

  await stored.deleteOne();
  await createSession(user, res);
  return user;
}

export async function revokeSession(rawToken) {
  if (rawToken) {
    await RefreshToken.deleteOne({ tokenHash: hash(rawToken) });
  }
}

export function clearSessionCookie(res) {
  res.clearCookie(REFRESH_COOKIE, cookieOptions());
}
