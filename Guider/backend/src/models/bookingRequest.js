import mongoose from "mongoose";

// A booking request made from an AI plan. The status starts as Pending and is
// changed by hand in the database to Accepted or Rejected.
const bookingRequestSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    reference: String,
    type: { type: String, default: "trip" },
    title: String,
    location: String,
    date: String,
    endDate: String,
    travelers: Number,
    notes: String,
    contact: { name: String, email: String, phone: String },
    status: { type: String, enum: ["Pending", "Accepted", "Rejected"], default: "Pending" },
}, { timestamps: true });

const BookingRequest = mongoose.model("BookingRequest", bookingRequestSchema);

export default BookingRequest;
