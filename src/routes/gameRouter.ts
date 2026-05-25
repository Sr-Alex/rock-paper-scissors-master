import type { Server } from "socket.io";

import type GameRoomModel from "../models/gameRoomModel.js";
import GameRoomController from "../controllers/gameRoomController.js";

export enum GAME_EVENTS {
	requestJoin = "request_join",
	requestFailed = "request_failed",

	sendPlayerHand = "send_player_hand",

	requestUpdateRoom = "request_update_room",
	requestAllRooms = "request_rooms",

	responseAllRooms = "got_all_rooms",
	responseUpdateRoom = "got_updated_room",

	playerConnected = "player_connected",
	playerDisconnected = "player_disconnected",
	playerHasJoined = "player_has_joined",

	playerWon = "player_won",
	playersDraw = "players_draw",
}

const gameRouter = (
	ioServer: Server,
	maxRooms: number,
	rooms: Set<GameRoomModel>,
) => {
	const gameNamespace = ioServer.of("/game");

	gameNamespace.on("connect", (socket) => {
		const gameRoomController = new GameRoomController(
			socket,
			maxRooms,
			rooms,
		);

		gameRoomController.GetAllRooms();

		socket.on("request_join", (data) =>
			gameRoomController.JoinPlayer(data),
		);

		socket.on(GAME_EVENTS.requestUpdateRoom, () =>
			gameRoomController.UpdateRoom(),
		);

		socket.on(GAME_EVENTS.requestAllRooms, () =>
			gameRoomController.GetAllRooms(),
		);

		socket.on(GAME_EVENTS.sendPlayerHand, (data) =>
			gameRoomController.ReceivePlayerHand(data),
		);

		socket.on("disconnect", () => gameRoomController.DisconnectPlayer());
	});
};

export default gameRouter;
