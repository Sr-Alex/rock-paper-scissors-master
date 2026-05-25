import type { GameResultDTO, GameRoomDTO } from "../DTOs/gameRoomDTOs.js";
import type { PlayerDTO, PlayerHandDTO } from "../DTOs/playerDTOs.js";

import GameRoomModel from "../models/gameRoomModel.js";
import Player from "../models/playerModel.js";

class GameRoomServices {
	public MAX_GAME_ROOMS: number;
	public rooms: Set<GameRoomModel>;

	constructor(maxGameRooms: number, rooms: Set<GameRoomModel>) {
		this.MAX_GAME_ROOMS = maxGameRooms;
		this.rooms = rooms;
	}

	public GetAvailableRooms(): GameRoomModel[] {
		return this.rooms
			.values()
			.toArray()
			.filter((r) => r.players.length < 2);
	}

	public GetRoomById(roomId: number): GameRoomModel {
		const room = this.rooms
			.values()
			.toArray()
			.find((r) => r.id == roomId);

		if (!room) throw new Error("GameRoom not found.");
		return room;
	}

	public GetGameRooms(): GameRoomDTO[] {
		const roomsDTO: GameRoomDTO[] = this.rooms
			.values()
			.toArray()
			.map((room: GameRoomModel) =>
				GameRoomServices.GenerateGameRomDTO(room),
			);

		return roomsDTO;
	}

	public GetPlayerRoom(playerId: string): GameRoomModel {
		const room = this.rooms
			.values()
			.toArray()
			.find((room) => room.players.some((p) => p.id == playerId));

		if (!room) throw new Error("The player has not entered in any room.");
		return room;
	}

	public AddPlayer(player: Player): GameRoomModel {
		const availableRooms: GameRoomModel[] = this.GetAvailableRooms();

		if (!availableRooms.length) {
			if (player.name.toUpperCase() == "PLAYER") {
				player.name += " 1";
			}

			return this.CreateRoom(player);
		}

		const room: GameRoomModel | undefined = availableRooms.at(0);
		if (!room) throw new Error("Failed to find available room.");

		if (player.name.toUpperCase() == "PLAYER") player.name += " 2";
		room.players.push(player);

		return room;
	}

	public DeletePlayer(playerId: string): boolean {
		const room = this.GetPlayerRoom(playerId);

		if (room.players.length < 2) return this.DeleteRoom(room);
		room.players = room.players.filter((p) => p.id != playerId);
		return true;
	}

	public AddPlayerHand(playerId: string, handName: string): GameRoomModel {
		const room = this.GetPlayerRoom(playerId);
		const playerHand = room.gameHands.find(
			(h) => h.name == handName.toUpperCase(),
		);
		if (!playerHand) throw new Error("Invalid player hand.");

		const roomPlayer = room.players.find((p) => p.id == playerId);
		if (!roomPlayer) throw new Error("Player not found.");

		roomPlayer.SetHand(playerHand);

		return room;
	}

	public CalculateWinnerHand(room: GameRoomModel): GameResultDTO {
		const players = room.players;

		const winner = players.find((player) =>
			players.some((p) => p.hand!.defeatedBy.includes(player.hand!.name)),
		);

		if (winner) {
			winner.score += 1;
		}

		const resultRoom = structuredClone(room);

		this.ClearHands(room);

		if (!winner) return GameRoomServices.GenerateGameResultDTO(resultRoom);

		return GameRoomServices.GenerateGameResultDTO(resultRoom, winner.id);
	}

	private ClearHands(room: GameRoomModel) {
		room.players.forEach((p) => p.SetHand(undefined));
	}

	public static GenerateGameRomDTO(room: GameRoomModel): GameRoomDTO {
		return {
			players: room.players.map((p): PlayerDTO => {
				return {
					nickName: p.name,
					score: p.score,
				};
			}),
		};
	}

	public static GenerateGameResultDTO(
		room: GameRoomModel,
		winnerId: string = "",
	): GameResultDTO {
		return {
			playersHands: room.players.map((p): PlayerHandDTO => {
				return {
					nickName: p.name,
					hand: p.hand?.name || "",
					score: p.score,
				};
			}),
			winnerId: winnerId,
		};
	}

	private CreateRoom(player: Player): GameRoomModel {
		const roomsCount = this.rooms.values().toArray().length;
		if (roomsCount >= this.MAX_GAME_ROOMS)
			throw new Error("All rooms are filled");

		const room = new GameRoomModel(roomsCount + 1, player);
		this.rooms.add(room);

		return room;
	}

	private DeleteRoom(room: GameRoomModel): boolean {
		return this.rooms.delete(room);
	}
}

export default GameRoomServices;
