import { prisma } from "../config/db.js";

const addToWatchList = async (req, res) => {
	const { movieId, status, rating, notes } = req.body;

	const movieExists = await prisma.movie.findUnique({
		where: { id: movieId },
	});

	if (!movieExists) {
		return res.status(404).json({ error: "Movie not exists" });
	}

	const watchListExists = await prisma.watchlistItem.findUnique({
		where: {
			userId_movieId: {
				userId: req.user.id,
				movieId: movieId,
			},
		},
	});

	if (watchListExists) {
		return res.status(400).json({ error: "Watchlist already exists" });
	}

	const watchlistItem = await prisma.watchlistItem.create({
		data: {
			userId: req.user.id,
			movieId,
			status: status || "PLANNED",
			rating,
			notes,
		},
	});

	res.status(201).json({
		status: "success",
		data: {
			userId: req.user.id,
			movieId,
			status,
			rating,
			notes,
		},
	});
};

const removeFromWatchList = async (req, res) => {
	const watchListExists = await prisma.watchlistItem.findUnique({
		where: {
			id: req.params.id,
		},
	});

	if (!watchListExists) {
		return res.status(404).json({ error: "Watchlist item not exists!" });
	}

	if (req.user.id !== watchListExists.userId) {
		return res
			.status(404)
			.json({ error: "Not allowed to remove watchlist!" });
	}

	await prisma.watchlistItem.delete({
		where: { id: req.params.id },
	});

	res.status(200).json({
		status: "success",
		message: "Movie removed from watchlist",
	});
};

const updateWatchlistItem = async (req, res) => {
	const { status, rating, notes } = req.body;

	if (!status && !rating && !notes) {
		return res.status(400).json({ error: "Nothing to update" });
	}

	if (!req.params.id) {
		return res.status(400).json({ error: "Provide watchlist Id" });
	}

	const existingWatchList = await prisma.watchlistItem.findUnique({
		where: {
			id: req.params.id,
		},
	});

	if (!existingWatchList) {
		return res.status(404).json({ error: "Watchlist Item not Exists" });
	}

	if (req.user.id !== existingWatchList.userId) {
		return res
			.status(401)
			.json({ error: "Not allowed to update this watchlist item" });
	}

	const updateData = {};
	if (status !== undefined) updateData.status = status;
	if (rating !== undefined) updateData.rating = rating;
	if (notes !== undefined) updateData.notes = notes;

	if (updateData.length !== 0) {
		updateData.updatedAt = new Date();
	}

	const updatedItem = await prisma.watchlistItem.update({
		where: {
			id: req.params.id,
		},
		data: updateData,
	});

	res.status(200).json({
		status: "success",
		data: {
			watchlistItem: updatedItem,
		},
	});
};

export { addToWatchList, removeFromWatchList, updateWatchlistItem };
