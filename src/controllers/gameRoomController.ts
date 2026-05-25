import type { Socket } from "socket.io";

import { GAME_EVENTS } from "../routes/gameRouter.js";

import GameRoomModel from "../models/gameRoomModel.js";
import Player from "../models/playerModel.js";

import GameRoomServices from "../services/gameRoomServices.js";

import type { GameRoomDTO } from "../DTOs/gameRoomDTOs.js";

class GameRoomController {
	private readonly _socket: Socket;
	private readonly _gameRoomServices: GameRoomServices;

	constructor(
		socket: Socket,
		maxGameRooms: number,
		rooms: Set<GameRoomModel>,
	) {
		this._socket = socket;
		this._gameRoomServices = new GameRoomServices(maxGameRooms, rooms);
	}

	public JoinPlayer(playerNickName: string): void {
		try {
			this.handleNewPlayer(playerNickName);
		} catch (error: any) {
			this.sendFailedRequest(new Error(error));
			return;
		}
	}

	public UpdateRoom(): void {
		try {
			const room = this._gameRoomServices.GetPlayerRoom(this._socket.id);
			this._socket.emit(
				GAME_EVENTS.responseUpdateRoom,
				GameRoomServices.GenerateGameRomDTO(room),
			);
		} catch (error) {
			this.sendFailedRequest(new Error("Unable to find GameRoom!"));
		}
	}

	public GetAllRooms(): void {
		const allGameRooms: GameRoomDTO[] =
			this._gameRoomServices.GetGameRooms();

		this._socket.emit(GAME_EVENTS.responseAllRooms, allGameRooms);
	}

	public ReceivePlayerHand(hand: string): void {
		try {
			const room = this._gameRoomServices.AddPlayerHand(
				this._socket.id,
				hand,
			);

			let roomDTO = GameRoomServices.GenerateGameRomDTO(room);

			if (
				room.players.length == 2 &&
				!room.players.some((p) => p.hand == undefined)
			) {
				return this.handleCalculateWinner(room);
			}

			this.sendForPlayersRoom(GAME_EVENTS.responseUpdateRoom, roomDTO);
		} catch (error: any) {
			this.sendFailedRequest(new Error(error));
		}
	}

	public DisconnectPlayer(): void {
		const playerId = this._socket.id;
		const socketRooms = this._socket.rooms.values().toArray();

		try {
			this._gameRoomServices.DeletePlayer(playerId);
			this._socket.to(socketRooms).emit(GAME_EVENTS.playerDisconnected);
		} catch (error) {
			console.error(error);
		}
	}

	private handleNewPlayer(nickName: string = "PLAYER"): void {
		const player = new Player(
			this._socket.id,
			nickName.trim().toUpperCase(),
		);

		const room: GameRoomModel = this._gameRoomServices.AddPlayer(player);
		const roomId = room.id.toString();

		const playerRoomDTO: GameRoomDTO =
			GameRoomServices.GenerateGameRomDTO(room);

		this.sendPlayerJoinedEvent(roomId, playerRoomDTO);
	}

	private handleCalculateWinner(room: GameRoomModel): void {
		const gameResult = this._gameRoomServices.CalculateWinnerHand(room);

		if (gameResult?.winnerId) {
			this.sendForPlayersRoom(GAME_EVENTS.playerWon, gameResult);
			return;
		}

		this.sendForPlayersRoom(GAME_EVENTS.playersDraw, gameResult);
		return;
	}

	private sendForPlayersRoom(event: string, data: Object) {
		const socketRooms = this._socket.rooms.values().toArray();

		this._socket.emit(event, data);
		this._socket.to(socketRooms).emit(event, data);
	}

	private sendFailedRequest(err: Error): void {
		this._socket.emit(GAME_EVENTS.requestFailed, err);
		console.error(err);
	}

	private sendPlayerJoinedEvent(roomId: string, gameRoom: GameRoomDTO): void {
		this._socket.join(roomId);
		this._socket.emit(GAME_EVENTS.playerConnected, gameRoom);
		this._socket.to(roomId).emit(GAME_EVENTS.playerHasJoined);
	}
}

export default GameRoomController;
