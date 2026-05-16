import { z } from "zod";

const addToWatchlistSchema = z.object({
	movieId: z.string().uuid(),
	rating: z.coerce
		.number()
		.int("Rating should be number between 1 to 10")
		.min(1, "Rating should be number between 1 to 10")
		.max(10, "Rating should be number between 1 to 10")
		.optional(),
	status: z
		.enum(["PLANNED", "WATCHING", "COMPLETED", "DROPPED"], {
			error: () => ({
				message:
					"Status must be from: PLANNED, WATCHING, COMPLETED, DROPPED ",
			}),
		})
		.optional(),
	notes: z.string().optional(),
});

const updateWatchlistSchema = z.object({
	rating: z.coerce
		.number()
		.int("Rating should be number between 1 to 10")
		.min(1, "Rating should be number between 1 to 10")
		.max(10, "Rating should be number between 1 to 10")
		.optional(),
	status: z
		.enum(["PLANNED", "WATCHING", "COMPLETED", "DROPPED"], {
			error: () => ({
				message:
					"Status must be from: PLANNED, WATCHING, COMPLETED, DROPPED ",
			}),
		})
		.optional(),
	notes: z.string().optional(),
});

export { addToWatchlistSchema, updateWatchlistSchema };
