import express from "express";

const router = express.Router();

router.get("/hello", (req, res) => {
	return res.json({ message: "hello from movie routes!" });
});

export default router;
