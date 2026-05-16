import express from "express";
import movieRouter from "./routes/movie.routes.js";
import authRouter from "./routes/auth.routes.js";
import watchlistRouter from "./routes/watchlist.routes.js";
import { config } from "dotenv";
import { connectDB, disconnectDB } from "./config/db.js";

config();
connectDB();

const app = express();

// Body Parsing Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/movie", movieRouter);
app.use("/auth", authRouter);
app.use("/watchlist", watchlistRouter);

const PORT = 5001;
const server = app.listen(PORT, () => {
	console.log(`Server running on ${PORT}`);
});

process.on("unhandledRejection", (err) => {
	console.error("Unhandled Rejection: ", err);
	server.close(async () => {
		await disconnectDB();
		process.exit(1);
	});
});
process.on("uncaughtException", async (err) => {
	console.error("Uncaught Exception: ", err);
	await disconnectDB();
	process.exit(1);
});
process.on("SIGTERM", async () => {
	console.error("SIGTERM Received, shutting down gracefully ");
	server.close(async () => {
		await disconnectDB();
		process.exit(0);
	});
});
