import { prisma } from "../config/db.js";

const addToWatchList = async (req, res) => {
	const { movieId, status, rating, notes, userId } = req.body;

	const movieExists = await prisma.movie.findUnique({
		where: { id: movieId },
	});

	if (!movieExists) {
		return res.status(404).json({ error: "Movie not exists" });
	}

	const watchListExists = await prisma.watchlistItem.findUnique({
		where: {
			userId_movieId: {
				userId: userId,
				movieId: movieId,
			},
		},
	});

	if (watchListExists) {
		return res.status(400).json({ error: "Watchlist already exists" });
	}

	const watchlistItem = await prisma.watchlistItem.create({
		data: {
			userId,
			movieId,
			status: status || "PLANNED",
			rating,
			notes,
		},
	});

	res.status(201).json({
		status: "success",
		data: {
			userId,
			movieId,
			status,
			rating,
			notes,
		},
	});
};

export { addToWatchList };
