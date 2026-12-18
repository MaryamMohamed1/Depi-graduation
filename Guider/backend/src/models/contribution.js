import mongoose from "mongoose";

// A Hidden Gem a user shared. The status starts as Pending Review and is
// changed by hand in the database to Published or Rejected.
const contributionSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    name: String,
    city: String,
    category: String,
    desc: String,
    tip: String,
    bestTime: String,
    image: String,
    status: { type: String, enum: ["Pending Review", "Published", "Rejected"], default: "Pending Review" },
}, { timestamps: true });

const Contribution = mongoose.model("Contribution", contributionSchema);

export default Contribution;
