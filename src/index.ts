import { createServer } from "node:http";
import express, { type Request, type Response } from "express";
import { Server, Socket } from "socket.io";

import LogMiddleware from "./middlewares/logMiddleware.js";

import GameRoomModel from "./models/gameRoomModel.js";

import gameRouter from "./routes/gameRouter.js";

const port = process.env.PORT || 3000;

export const MAX_GAME_ROOMS = 16;
export const rooms = new Set<GameRoomModel>();

const app = express();
const server = createServer(app);
const ioServer: Server = new Server(server);

gameRouter(ioServer, MAX_GAME_ROOMS, rooms);

// app.use("/", LogMiddleware);
app.use(express.static("public"));

app.get("/rooms", (_: Request, res: Response) => {
	res.json(rooms.values().toArray());
});

ioServer.on("connection", (socket: Socket) => {
	console.log("a user connected");
	socket.on("disconnect", () => {
		console.log("user disconnected");
	});
});

server.listen(port, () => {
	console.log(`Server is running on http://localhost:${port}`);
});
