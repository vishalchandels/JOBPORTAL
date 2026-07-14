import express from "express";
import isAuthenticated from "../middlewares/isAuthenticated.js";
import {
    getSavedJobs,
    toggleWishlist,
} from "../controllers/wishlist.controller.js";

const router = express.Router();

router.route("/toggle/:id").post(isAuthenticated, toggleWishlist);
router.route("/get").get(isAuthenticated, getSavedJobs);

export default router;

