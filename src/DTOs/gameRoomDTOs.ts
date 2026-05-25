import type { PlayerDTO, PlayerHandDTO } from "./playerDTOs.js";

export type GameRoomDTO = {
	players: PlayerDTO[];
};

export type GameResultDTO = {
	playersHands: PlayerHandDTO[];
	winnerId: string;
};
