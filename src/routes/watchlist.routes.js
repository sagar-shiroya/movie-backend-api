import express from "express";
import {
	addToWatchList,
	removeFromWatchList,
	updateWatchlistItem,
} from "../controller/watchlist.controller.js";
import { authMiddleware } from "../middleware/auth.middleware.js";
import { validateRequest } from "../middleware/validate-request.middleware.js";
import {
	addToWatchlistSchema,
	updateWatchlistSchema,
} from "../validators/watchlistValidators.js";

const router = express.Router();

// All routes after this will be affected by below middleware
router.use(authMiddleware);

router.post("/", validateRequest(addToWatchlistSchema), addToWatchList);

router.delete("/:id", removeFromWatchList);

router.put("/:id", validateRequest(updateWatchlistSchema), updateWatchlistItem);

export default router;
