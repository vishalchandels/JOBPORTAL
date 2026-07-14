import mongoose from "mongoose";

const wishlistSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        job: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Job",
            required: true,
        },
    },
    { timestamps: true }
);

// prevent duplicates
wishlistSchema.index({ user: 1, job: 1 }, { unique: true });

export const Wishlist = mongoose.model("Wishlist", wishlistSchema);

