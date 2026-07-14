import { Wishlist } from "../models/wishlist.model.js";
import { Job } from "../models/job.model.js";

// Toggle save for later: if exists => remove; else => add
export const toggleWishlist = async (req, res) => {
    try {
        const userId = req.id;
        const jobId = req.params.id;

        if (!jobId) {
            return res.status(400).json({
                message: "Job id is required",
                success: false,
            });
        }

        const job = await Job.findById(jobId);
        if (!job) {
            return res.status(404).json({
                message: "Job not found",
                success: false,
            });
        }

        const existing = await Wishlist.findOne({ user: userId, job: jobId });

        if (existing) {
            await Wishlist.deleteOne({ _id: existing._id });
            return res.status(200).json({
                message: "Removed from saved",
                success: true,
                saved: false,
            });
        }

        await Wishlist.create({ user: userId, job: jobId });
        return res.status(201).json({
            message: "Saved for later",
            success: true,
            saved: true,
        });
    } catch (error) {
        // duplicate key safety
        if (error?.code === 11000) {
            return res.status(200).json({
                message: "Already saved",
                success: true,
                saved: true,
            });
        }
        console.log(error);
        return res.status(500).json({
            message: "Something went wrong",
            success: false,
        });
    }
};

export const getSavedJobs = async (req, res) => {
    try {
        const userId = req.id;

        const saved = await Wishlist.find({ user: userId })
            .populate({
                path: "job",
                populate: { path: "company" },
            })
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            saved,
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Something went wrong",
            success: false,
        });
    }
};

