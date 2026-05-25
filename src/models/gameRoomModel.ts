import HandModel, { REGULAR_HANDS } from "./handModel.js";
import type Player from "./playerModel.js";

class GameRoomModel {
	public readonly id: number;
	public players: Player[];
	public winnerId: number | undefined;
	// TODO: Add public gameStatus property

	public gameHands: HandModel[];

	constructor(id: number, player1: Player) {
		this.id = id;
		this.players = [player1];
		this.winnerId = undefined;

		this.gameHands = [
			new HandModel(REGULAR_HANDS.ROCK, [REGULAR_HANDS.PAPER]),
			new HandModel(REGULAR_HANDS.PAPER, [REGULAR_HANDS.SCISSORS]),
			new HandModel(REGULAR_HANDS.SCISSORS, [REGULAR_HANDS.ROCK]),
		];
	}
}

export default GameRoomModel;
