import { Router } from "express";
import { requireUser } from "../auth/requireUser.js";
import User from "../models/user.js";
import BookingRequest from "../models/bookingRequest.js";
import Contribution from "../models/contribution.js";

const router = Router();

router.use(requireUser);

// Wishlist section

router.get("/wishlist", (req, res) => {
    res.json({ wishlist: req.user.wishlist });
});

router.put("/wishlist/:destinationId", async (req, res) => {
    const user = await User.findByIdAndUpdate(
        req.user._id,
        { $addToSet: { wishlist: req.params.destinationId } },
        { returnDocument: "after" }
    );
    res.json({ wishlist: user.wishlist });
});

router.delete("/wishlist/:destinationId", async (req, res) => {
    const user = await User.findByIdAndUpdate(
        req.user._id,
        { $pull: { wishlist: req.params.destinationId } },
        { returnDocument: "after" }
    );
    res.json({ wishlist: user.wishlist });
});

// Booking requests section

function bookingToJson(b) {
    return {
        id: b.reference,
        type: b.type,
        title: b.title,
        location: b.location,
        date: b.date,
        endDate: b.endDate,
        travelers: b.travelers,
        notes: b.notes,
        status: b.status,
        createdAt: b.createdAt.toISOString().slice(0, 10),
    };
}

router.get("/booking-requests", async (req, res) => {
    const requests = await BookingRequest.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json({ requests: requests.map(bookingToJson) });
});

router.post("/booking-requests", async (req, res) => {
    const { title, location, date, endDate, travelers, notes, contact } = req.body;
    const request = await BookingRequest.create({
        user: req.user._id,
        reference: `GDR-AI-${Date.now()}`,
        title, location, date, endDate, travelers, notes, contact,
        // status is left out, so it is always Pending
    });
    res.status(201).json({ request: bookingToJson(request) });
});

// Hidden Gem contributions

function contributionToJson(c) {
    return {
        id: c._id,
        name: c.name,
        city: c.city,
        category: c.category,
        desc: c.desc,
        tip: c.tip,
        bestTime: c.bestTime,
        image: c.image,
        status: c.status,
        submittedAt: c.createdAt,
    };
}

router.get("/contributions", async (req, res) => {
    const contributions = await Contribution.find({ user: req.user._id });
    res.json({ contributions: contributions.map(contributionToJson) });
});

router.post("/contributions", async (req, res) => {
    const { name, city, category, desc, tip, bestTime, image } = req.body;
    const contribution = await Contribution.create({
        user: req.user._id,
        name, city, category, desc, tip, bestTime, image,
    });
    res.status(201).json({ contribution: contributionToJson(contribution) });
});

export default router;
