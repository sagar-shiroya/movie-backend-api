import express from "express";
import movieRouter from "./routes/movie.routes.js"
import { config } from "dotenv";
import {connectDB, disconnectDB} from "./config/db.js"

const app = express();

config();
connectDB();

app.use("/movies", movieRouter);

const PORT = 5001;
const server = app.listen(PORT, ()=>{
    console.log(`Server running on ${PORT}`)
});

process.on("unhandledRejection", (err) =>{
    console.error("Unhandled Rejection: ", err);
    server.close(async ()=>{
        await disconnectDB();
        process.exit(1)
    });
});
process.on("uncaughtException", async (err) =>{
    console.error("Uncaught Exception: ", err);
    await disconnectDB();
    process.exit(1)
});
process.on("SIGTERM", async () =>{
    console.error("SIGTERM Received, shutting down gracefully ");
    server.close(async ()=>{
        await disconnectDB();
        process.exit(0)
    });
});

