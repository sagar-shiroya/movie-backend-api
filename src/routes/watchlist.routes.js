import express from "express";
import { addToWatchList } from "../controller/watchlist.controller.js";

const router = express.Router();

router.post("/", addToWatchList);

export default router;
